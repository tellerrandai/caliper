#[cfg(target_os = "macos")]
mod titlebar;
use looper::Dashboard;
use serde_json::Value;
use std::{env, fs, path::PathBuf, sync::Mutex};
use tauri::{AppHandle, Manager};
use tauri_plugin_dialog::DialogExt;

#[derive(Default)]
struct Project(Mutex<Vec<Dashboard>>);

fn saved_paths(bytes: &[u8]) -> Vec<PathBuf> {
    serde_json::from_slice(bytes)
        .or_else(|_| serde_json::from_slice::<PathBuf>(bytes).map(|path| vec![path]))
        .unwrap_or_default()
}

fn select(app: &AppHandle, dashboard: Dashboard) -> Result<(), String> {
    let file = recent(app)?;
    fs::create_dir_all(file.parent().unwrap()).map_err(|error| error.to_string())?;
    let state = app.state::<Project>();
    let mut projects = state.0.lock().map_err(|_| "Project unavailable")?;
    let paths = std::iter::once(dashboard.root())
        .chain(
            projects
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
    projects.retain(|entry| entry.root() != dashboard.root());
    projects.insert(0, dashboard);
    Ok(())
}

#[tauri::command]
async fn select_repository(app: AppHandle, path: PathBuf) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        let dashboard = app
            .state::<Project>()
            .0
            .lock()
            .map_err(|_| "Project unavailable")?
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
        let entries = app
            .state::<Project>()
            .0
            .lock()
            .map_err(|_| "Project unavailable")?
            .clone();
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
async fn dashboard(
    project: tauri::State<'_, Project>,
    args: Option<Vec<String>>,
) -> Result<Value, String> {
    let selected = project
        .0
        .lock()
        .map_err(|_| "Project unavailable")?
        .first()
        .cloned();
    let Some(selected) = selected else {
        return Ok(Value::Null);
    };
    tauri::async_runtime::spawn_blocking(move || {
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
        let mut paths = env::split_paths(&path).collect::<Vec<_>>();
        paths.extend([
            home.join(".local/bin"),
            home.join(".opencode/bin"),
            home.join(".bun/bin"),
            home.join(".cargo/bin"),
            "/opt/homebrew/bin".into(),
            "/usr/local/bin".into(),
        ]);
        // Finder omits user CLI directories. No runtime threads exist yet.
        unsafe {
            env::set_var("PATH", env::join_paths(paths)?);
        }
    }
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .setup(move |app| {
            #[cfg(target_os = "macos")]
            titlebar::install(
                &app.get_webview_window("main")
                    .ok_or("Missing main window")?,
            )?;
            let saved = saved_paths(&fs::read(recent(app.handle())?).unwrap_or_default());
            let mut projects = Vec::<Dashboard>::new();
            for path in initial.into_iter().chain(saved) {
                if let Ok(entry) = Dashboard::open(&path)
                    && !projects.iter().any(|other| other.root() == entry.root())
                {
                    projects.push(entry);
                }
            }
            app.manage(Project(Mutex::new(projects)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            dashboard,
            models,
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
