#[cfg(target_os = "macos")]
mod titlebar;
use looper::Dashboard;
use serde_json::Value;
use std::{env, fs, path::PathBuf, sync::Mutex};
use tauri::{AppHandle, Manager};
use tauri_plugin_dialog::DialogExt;

#[derive(Default)]
struct Project(Mutex<Option<Dashboard>>);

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
        let file = recent(&app)?;
        fs::create_dir_all(file.parent().unwrap()).map_err(|error| error.to_string())?;
        fs::write(
            file,
            serde_json::to_vec(&path).map_err(|error| error.to_string())?,
        )
        .map_err(|error| error.to_string())?;
        *app.state::<Project>()
            .0
            .lock()
            .map_err(|_| "Project unavailable")? = Some(dashboard);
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
    let selected = project.0.lock().map_err(|_| "Project unavailable")?.clone();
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
            let path = initial.or_else(|| {
                serde_json::from_slice(&fs::read(recent(app.handle()).ok()?).ok()?).ok()
            });
            let selected = path.and_then(|path| Dashboard::open(&path).ok());
            app.manage(Project(Mutex::new(selected)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            dashboard,
            models,
            choose_repository,
            #[cfg(target_os = "macos")]
            titlebar::set_header_inset
        ])
        .run(tauri::generate_context!())?;
    Ok(())
}
