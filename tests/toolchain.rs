#[path = "../desktop/src/toolchain.rs"]
mod toolchain;
use std::{env, ffi::OsStr, fs, path::Path};
use toolchain::desktop_path;

#[test]
fn desktop_discovers_managers_without_reordering_an_activated_shell() {
    for suffix in [
        ".local/share/mise/shims",
        ".asdf/shims",
        ".volta/bin",
        ".pyenv/shims",
        ".rbenv/shims",
    ] {
        let home = tempfile::tempdir().unwrap();
        let shims = home.path().join(suffix);
        let system = OsStr::new("/usr/local/bin:/usr/bin:/bin");
        let fallback = desktop_path(home.path(), system, |_| None).unwrap();
        let native = Path::new("/opt/homebrew/bin");
        let expected = if cfg!(all(target_os = "macos", target_arch = "aarch64")) && native.is_dir()
        {
            native
        } else {
            Path::new("/usr/local/bin")
        };
        assert_eq!(env::split_paths(&fallback).next().unwrap(), expected);
        fs::create_dir_all(&shims).unwrap();
        for path in [system, OsStr::new("/usr/bin:/bin"), OsStr::new("")] {
            let resolved = desktop_path(home.path(), path, |_| None).unwrap();
            assert_eq!(env::split_paths(&resolved).next().unwrap(), shims);
            if path == system {
                assert_eq!(env::split_paths(&resolved).nth(1).unwrap(), expected);
            }
        }
        let shell = env::join_paths([
            Path::new("/project/.venv/bin"),
            Path::new("/usr/bin"),
            &shims,
        ])
        .unwrap();
        let resolved = desktop_path(home.path(), &shell, |_| None).unwrap();
        assert!(
            resolved
                .as_encoded_bytes()
                .starts_with(shell.as_encoded_bytes())
        );
        assert_eq!(
            env::split_paths(&resolved)
                .filter(|dir| dir == &shims)
                .count(),
            1
        );
    }
}
#[test]
fn custom_data_roots_work_with_spaces_and_ignore_relative_overrides() {
    for (variable, subdir) in [
        ("XDG_DATA_HOME", "mise/shims"),
        ("MISE_DATA_DIR", "shims"),
        ("ASDF_DATA_DIR", "shims"),
        ("VOLTA_HOME", "bin"),
        ("PYENV_ROOT", "shims"),
        ("RBENV_ROOT", "shims"),
    ] {
        let home = tempfile::tempdir().unwrap();
        let custom = home.path().join("custom tools");
        let shims = custom.join(subdir);
        fs::create_dir_all(&shims).unwrap();
        let path = desktop_path(home.path(), OsStr::new("/usr/bin"), |key| {
            (key == variable).then(|| custom.clone().into_os_string())
        })
        .unwrap();
        assert_eq!(env::split_paths(&path).next().unwrap(), shims);
        let relative =
            desktop_path(home.path(), OsStr::new("/usr/bin"), |_| Some(".".into())).unwrap();
        assert!(env::split_paths(&relative).all(|dir| dir.is_absolute()));
    }
}
