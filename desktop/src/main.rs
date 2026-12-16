#[cfg(target_os = "macos")]
mod titlebar;
use looper::{
    Dashboard,
    config::{ScopeUpdate, SettingsSnapshot},
};
use serde_json::Value;
use std::{
    env, fs,
    path::{Path, PathBuf},
    sync::{Mutex, MutexGuard, OnceLock},
};
use tauri::{AppHandle, Manager};
use tauri_plugin_dialog::DialogExt;

struct Project {
    initial: Option<PathBuf>,
    recent_file: Option<PathBuf>,
    dashboards: OnceLock<Mutex<Vec<Dashboard>>>,
}

impl Project {
    fn ready(&self) -> Result<MutexGuard<'_, Vec<Dashboard>>, &'static str> {
        self.dashboards
            .get_or_init(|| {
                let saved = self
                    .recent_file
                    .as_ref()
                    .and_then(|file| fs::read(file).ok())
                    .map(|bytes| saved_paths(&bytes))
                    .unwrap_or_default();
                Mutex::new(open_dashboards(self.initial.iter().cloned().chain(saved)))
            })
            .lock()
            .map_err(|_| "Project unavailable")
    }
}

fn open_dashboards(paths: impl IntoIterator<Item = PathBuf>) -> Vec<Dashboard> {
    let mut projects = Vec::<Dashboard>::new();
    for path in paths {
        if let Ok(entry) = Dashboard::open(&path)
            && !projects.iter().any(|other| other.root() == entry.root())
        {
            projects.push(entry);
        }
    }
    projects
}

fn saved_paths(bytes: &[u8]) -> Vec<PathBuf> {
    serde_json::from_slice(bytes)
        .or_else(|_| serde_json::from_slice::<PathBuf>(bytes).map(|path| vec![path]))
        .unwrap_or_default()
}

fn select(app: &AppHandle, dashboard: Dashboard) -> Result<(), String> {
    let file = recent(app)?;
    fs::create_dir_all(file.parent().unwrap()).map_err(|error| error.to_string())?;
    let state = app.state::<Project>();
    let mut project = state.ready()?;
    let paths = std::iter::once(dashboard.root())
        .chain(
            project
                .iter()
                .map(Dashboard::root)
                .filter(|path| *path != dashboard.root()),
        )
        .collect::<Vec<_>>();
    let temporary = file.with_extension("tmp");
    fs::write(
        &temporary,
        serde_json::to_vec(&paths).map_err(|error| error.to_string())?,
    )
    .and_then(|_| fs::rename(temporary, file))
    .map_err(|error| error.to_string())?;
    project.retain(|entry| entry.root() != dashboard.root());
    project.insert(0, dashboard);
    Ok(())
}

#[tauri::command]
async fn select_repository(app: AppHandle, path: PathBuf) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        let dashboard = app
            .state::<Project>()
            .ready()?
            .iter()
            .find(|entry| entry.root() == path)
            .cloned()
            .ok_or("Unknown repository")?;
        if !path.is_dir() {
            return Err("Repository unavailable".into());
        }
        select(&app, dashboard)
    })
    .await
    .map_err(|error| error.to_string())?
}

#[tauri::command]
async fn repositories(app: AppHandle) -> Result<Vec<Value>, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let entries = app.state::<Project>().ready()?.clone();
        entries
            .iter()
            .enumerate()
            .map(|(index, entry)| {
                let mut item = entry.summary().map_err(|error| error.to_string())?;
                item["selected"] = Value::Bool(index == 0);
                Ok(item)
            })
            .collect()
    })
    .await
    .map_err(|error| error.to_string())?
}

fn recent(app: &AppHandle) -> Result<PathBuf, String> {
    app.path()
        .app_local_data_dir()
        .map(|dir| dir.join("repository.json"))
        .map_err(|error| error.to_string())
}

#[tauri::command]
async fn choose_repository(app: AppHandle) -> Result<bool, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let Some(folder) = app
            .dialog()
            .file()
            .set_title("Open Git repository")
            .blocking_pick_folder()
        else {
            return Ok(false);
        };
        let path = folder.into_path().map_err(|error| error.to_string())?;
        let dashboard = Dashboard::open(&path).map_err(|error| error.to_string())?;
        select(&app, dashboard)?;
        Ok(true)
    })
    .await
    .map_err(|error| error.to_string())?
}

#[tauri::command]
async fn dashboard(app: AppHandle, args: Option<Vec<String>>) -> Result<Value, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let selected = app.state::<Project>().ready()?.first().cloned();
        let Some(selected) = selected else {
            return Ok(Value::Null);
        };
        match args {
            Some(args) => selected.execute(args),
            None => selected.snapshot(),
        }
        .map_err(|error| format!("{error:#}"))
    })
    .await
    .map_err(|error| error.to_string())?
}

#[tauri::command]
async fn models(provider: String) -> Vec<Value> {
    looper::discover_models(&provider).await
}

fn resolve_settings_target(
    selected: Option<&Path>,
    expected: Option<&Path>,
    require_exact: bool,
) -> Result<Option<PathBuf>, String> {
    match expected {
        Some(path) => {
            if selected != Some(path) {
                return Err("Selected repository changed".into());
            }
            Ok(Some(path.to_path_buf()))
        }
        None => {
            if require_exact && selected.is_some() {
                return Err("Selected repository changed".into());
            }
            Ok(selected.map(Path::to_path_buf))
        }
    }
}

fn load_settings_for(project: &Project, repo: Option<PathBuf>) -> Result<SettingsSnapshot, String> {
    let selected = project
        .ready()?
        .first()
        .map(|entry| entry.root().to_path_buf());
    let target = resolve_settings_target(selected.as_deref(), repo.as_deref(), false)?;
    looper::config::load_settings(target.as_deref()).map_err(|error| format!("{error:#}"))
}

fn update_settings_for(
    project: &Project,
    repo: Option<PathBuf>,
    update: ScopeUpdate,
) -> Result<SettingsSnapshot, String> {
    let dashboards = project.ready()?;
    let selected = dashboards.first().map(|entry| entry.root().to_path_buf());
    let target = resolve_settings_target(selected.as_deref(), repo.as_deref(), true)?;
    looper::config::update_settings(target.as_deref(), update).map_err(|error| format!("{error:#}"))
}

#[tauri::command]
async fn load_settings(app: AppHandle, repo: Option<PathBuf>) -> Result<SettingsSnapshot, String> {
    tauri::async_runtime::spawn_blocking(move || {
        load_settings_for(app.state::<Project>().inner(), repo)
    })
    .await
    .map_err(|error| error.to_string())?
}

#[tauri::command]
async fn update_settings(
    app: AppHandle,
    repo: Option<PathBuf>,
    update: ScopeUpdate,
) -> Result<SettingsSnapshot, String> {
    tauri::async_runtime::spawn_blocking(move || {
        update_settings_for(app.state::<Project>().inner(), repo, update)
    })
    .await
    .map_err(|error| error.to_string())?
}

#[cfg(target_os = "macos")]
fn desktop_paths(home: &Path, path: &std::ffi::OsStr) -> Vec<PathBuf> {
    let mut paths = env::split_paths(path)
        .filter(|path| !path.as_os_str().is_empty())
        .collect::<Vec<_>>();
    let shims = home.join(".local/share/mise/shims");
    if shims.is_dir() && !paths.contains(&shims) {
        // Finder can put legacy /usr/local/bin tools before the system paths.
        let index = paths
            .iter()
            .position(|dir| {
                dir == Path::new("/usr/local/bin")
                    || dir == Path::new("/usr/bin")
                    || dir == Path::new("/opt/homebrew/bin")
            })
            .unwrap_or(paths.len());
        paths.insert(index, shims);
    }
    paths.extend([
        home.join(".local/bin"),
        home.join(".opencode/bin"),
        home.join(".bun/bin"),
        home.join(".cargo/bin"),
        "/opt/homebrew/bin".into(),
        "/usr/local/bin".into(),
    ]);
    paths
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut args = env::args_os().skip(1);
    let initial = match args.next() {
        Some(flag) if flag == "--project" => {
            Some(PathBuf::from(args.next().ok_or("Missing project path")?))
        }
        Some(flag) if !flag.to_string_lossy().starts_with("-psn_") => {
            return Ok(looper::run_cli()?);
        }
        _ => None,
    };
    #[cfg(target_os = "macos")]
    if let Some(home) = env::home_dir() {
        let path = env::var_os("PATH").unwrap_or_default();
        let paths = desktop_paths(&home, &path);
        // Finder omits user CLI directories. No runtime threads exist yet.
        unsafe {
            env::set_var("PATH", env::join_paths(paths)?);
        }
    }
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(move |app| {
            #[cfg(target_os = "macos")]
            titlebar::install(
                &app.get_webview_window("main")
                    .ok_or("Missing main window")?,
            )?;
            app.manage(Project {
                initial,
                recent_file: recent(app.handle()).ok(),
                dashboards: OnceLock::new(),
            });
            Ok(())
        });
    #[cfg(target_os = "macos")]
    let builder = builder.on_page_load(|webview, payload| {
        if webview.label() == "main"
            && matches!(payload.event(), tauri::webview::PageLoadEvent::Finished)
        {
            titlebar::focus_webview(webview);
        }
    });
    builder
        .invoke_handler(tauri::generate_handler![
            dashboard,
            models,
            load_settings,
            update_settings,
            choose_repository,
            repositories,
            select_repository,
            #[cfg(target_os = "macos")]
            titlebar::set_header_inset
        ])
        .run(tauri::generate_context!())?;
    Ok(())
}

#[test]
fn restores_legacy_and_multiple_repositories() {
    assert_eq!(saved_paths(br#""/repo""#), [PathBuf::from("/repo")]);
    assert_eq!(
        saved_paths(br#"["/b","/a"]"#),
        [PathBuf::from("/b"), PathBuf::from("/a")]
    );
    assert!(saved_paths(b"").is_empty());
}

#[test]
fn deferred_project_loading_reuses_the_same_dashboards() {
    let project = Project {
        initial: None,
        recent_file: None,
        dashboards: OnceLock::new(),
    };
    assert!(project.dashboards.get().is_none());
    std::thread::scope(|scope| {
        for _ in 0..2 {
            scope.spawn(|| assert!(project.ready().unwrap().is_empty()));
        }
    });
    assert!(project.dashboards.get().is_some());
}

#[test]
fn settings_target_rejects_stale_repository_on_update() {
    let repo_a = PathBuf::from("/repo-a");
    let repo_b = PathBuf::from("/repo-b");

    assert_eq!(resolve_settings_target(None, None, false), Ok(None));
    assert_eq!(resolve_settings_target(None, None, true), Ok(None));
    assert_eq!(
        resolve_settings_target(Some(&repo_a), None, false),
        Ok(Some(repo_a.clone()))
    );
    assert!(resolve_settings_target(Some(&repo_a), None, true).is_err());
    assert_eq!(
        resolve_settings_target(Some(&repo_a), Some(&repo_a), false),
        Ok(Some(repo_a.clone()))
    );
    assert_eq!(
        resolve_settings_target(Some(&repo_a), Some(&repo_a), true),
        Ok(Some(repo_a.clone()))
    );
    assert!(resolve_settings_target(Some(&repo_b), Some(&repo_a), false).is_err());
    assert!(resolve_settings_target(Some(&repo_b), Some(&repo_a), true).is_err());
    assert!(resolve_settings_target(None, Some(&repo_a), true).is_err());
}

#[cfg(test)]
mod settings_tests {
    use super::*;
    use looper::{
        Provider,
        config::{AgentPatch, ConfigFile, RoleOverrides, Scope},
    };
    use std::process::Command;

    #[cfg(target_os = "macos")]
    #[test]
    fn finder_uses_mise_before_legacy_node_and_respects_explicit_toolchains() {
        let home = env::temp_dir().join(format!("looper-path-{}", std::process::id()));
        let _cleanup = TempDir(home.clone());
        let shims = home.join(".local/share/mise/shims");
        let finder = std::ffi::OsStr::new("/usr/local/bin:/usr/bin:/bin");
        assert_eq!(desktop_paths(&home, finder)[0], Path::new("/usr/local/bin"));
        fs::create_dir_all(&shims).unwrap();
        assert_eq!(desktop_paths(&home, finder)[0], shims);
        let explicit = std::ffi::OsStr::new("/custom/bin:/usr/local/bin:/usr/bin");
        assert_eq!(desktop_paths(&home, explicit)[0], Path::new("/custom/bin"));
    }

    struct TempDir(PathBuf);

    impl Drop for TempDir {
        fn drop(&mut self) {
            let _ = fs::remove_dir_all(&self.0);
        }
    }

    fn init_git_repo(path: &Path) -> PathBuf {
        fs::create_dir_all(path).unwrap();
        let status = Command::new("git")
            .args(["init", "-q"])
            .current_dir(path)
            .status()
            .unwrap();
        assert!(status.success());
        path.canonicalize().unwrap()
    }

    #[test]
    fn settings_commands_prevent_stale_writes_after_repo_switch() {
        let nanos = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .unwrap()
            .as_nanos();
        let root = TempDir(env::temp_dir().join(format!(
            "looper-desktop-settings-{}-{nanos}",
            std::process::id()
        )));
        let home = root.0.join("home");
        if env::var_os("LOOPER_DESKTOP_TEST_CHILD").is_none() {
            let status = Command::new(env::current_exe().unwrap())
                .args([
                    "--exact",
                    "settings_tests::settings_commands_prevent_stale_writes_after_repo_switch",
                ])
                .env("LOOPER_HOME", &home)
                .env("LOOPER_DESKTOP_TEST_CHILD", &home)
                .status()
                .unwrap();
            assert!(status.success());
            assert!(home.join("projects").is_dir());
            return;
        }
        assert_eq!(
            env::var_os("LOOPER_HOME"),
            env::var_os("LOOPER_DESKTOP_TEST_CHILD")
        );

        let repo_a = init_git_repo(&root.0.join("repo-a"));
        let repo_b = init_git_repo(&root.0.join("repo-b"));
        let dashboard_a = Dashboard::open(&repo_a).unwrap();
        let dashboard_b = Dashboard::open(&repo_b).unwrap();

        let project = Project {
            initial: None,
            recent_file: None,
            dashboards: OnceLock::new(),
        };
        let _ = project
            .dashboards
            .set(Mutex::new(vec![dashboard_a, dashboard_b]));

        let initial = load_settings_for(&project, Some(repo_a.clone())).unwrap();
        assert_eq!(
            initial.effective.agents.orchestrator.provider,
            Provider::Codex
        );

        let updated = update_settings_for(
            &project,
            Some(repo_a.clone()),
            ScopeUpdate {
                scope: Scope::Project,
                config: Some(ConfigFile {
                    roles: RoleOverrides {
                        orchestrator: Some(AgentPatch {
                            provider: Some(Provider::Claude),
                            model: Some("opus".into()),
                            effort: Some("high".into()),
                        }),
                        ..Default::default()
                    },
                    ..Default::default()
                }),
                config_toml: None,
                instructions: Some("Keep project A safe.".into()),
            },
        )
        .unwrap();
        assert_eq!(
            updated.effective.agents.orchestrator.provider,
            Provider::Claude
        );
        assert_eq!(
            updated.effective.agents.orchestrator.model.as_deref(),
            Some("opus")
        );
        assert_eq!(
            updated.effective.agents.orchestrator.effort.as_deref(),
            Some("high")
        );
        assert_eq!(
            updated.project.as_ref().unwrap().instructions,
            "Keep project A safe."
        );

        // Simulate switching selected repository from repo_a to repo_b.
        {
            let mut entries = project.ready().unwrap();
            entries.swap(0, 1);
        }

        // Stale load or write targeting repo_a must fail without touching disk.
        let stale_load = load_settings_for(&project, Some(repo_a.clone()));
        assert!(stale_load.is_err());

        let stale_write = update_settings_for(
            &project,
            Some(repo_a.clone()),
            ScopeUpdate {
                scope: Scope::Project,
                config: Some(ConfigFile {
                    provider: Some(Provider::Grok),
                    ..Default::default()
                }),
                config_toml: None,
                instructions: Some("Stale overwrite".into()),
            },
        );
        assert!(stale_write.is_err());

        // Repo B should remain untouched, and Repo A should retain its earlier state.
        let repo_b_settings = load_settings_for(&project, Some(repo_b.clone())).unwrap();
        assert_eq!(
            repo_b_settings.effective.agents.orchestrator.provider,
            Provider::Codex
        );
        assert!(
            repo_b_settings
                .project
                .as_ref()
                .unwrap()
                .instructions
                .is_empty()
        );

        let repo_a_direct = looper::config::load_settings(Some(&repo_a)).unwrap();
        assert_eq!(
            repo_a_direct.effective.agents.orchestrator.provider,
            Provider::Claude
        );
        assert_eq!(
            repo_a_direct.project.as_ref().unwrap().instructions,
            "Keep project A safe."
        );
    }
}
