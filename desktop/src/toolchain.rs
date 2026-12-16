use std::{
    env,
    ffi::{OsStr, OsString},
    path::{Path, PathBuf},
};

pub fn desktop_path(
    home: &Path,
    path: &OsStr,
    get: impl Fn(&str) -> Option<OsString>,
) -> Result<OsString, env::JoinPathsError> {
    let configured = |name: &str| get(name).map(PathBuf::from).filter(|dir| dir.is_absolute());
    let data = configured("XDG_DATA_HOME").unwrap_or_else(|| home.join(".local/share"));
    let candidates = [
        configured("MISE_DATA_DIR")
            .unwrap_or_else(|| data.join("mise"))
            .join("shims"),
        configured("ASDF_DATA_DIR")
            .unwrap_or_else(|| home.join(".asdf"))
            .join("shims"),
        configured("VOLTA_HOME")
            .unwrap_or_else(|| home.join(".volta"))
            .join("bin"),
        configured("PYENV_ROOT")
            .unwrap_or_else(|| home.join(".pyenv"))
            .join("shims"),
        configured("RBENV_ROOT")
            .unwrap_or_else(|| home.join(".rbenv"))
            .join("shims"),
    ];
    let mut paths = env::split_paths(path)
        .filter(|p| !p.as_os_str().is_empty())
        .collect::<Vec<_>>();
    // Preserve an activated shell's ordering. GUI launchers often supply only system paths.
    let system_only = paths.iter().all(|dir| {
        matches!(
            dir.to_str(),
            Some(
                "/usr/local/bin"
                    | "/opt/homebrew/bin"
                    | "/bin"
                    | "/sbin"
                    | "/usr/bin"
                    | "/usr/sbin"
                    | "/usr/local/sbin"
                    | "/snap/bin"
                    | "/usr/games"
                    | "/usr/local/games"
            )
        )
    });
    let mut additions = Vec::new();
    for dir in candidates {
        if dir.is_dir()
            && !paths.contains(&dir)
            && !additions.contains(&dir)
            && env::join_paths([&dir]).is_ok()
        {
            additions.push(dir);
        }
    }
    if system_only {
        // An unpinned shim delegates to the next executable on PATH.
        #[cfg(all(target_os = "macos", target_arch = "aarch64"))]
        {
            let native = PathBuf::from("/opt/homebrew/bin");
            if native.is_dir() && !paths.contains(&native) {
                additions.push(native);
            }
        }
        paths.splice(0..0, additions);
    } else {
        paths.extend(additions);
    }
    for dir in [
        home.join(".local/bin"),
        home.join(".opencode/bin"),
        home.join(".bun/bin"),
        home.join(".cargo/bin"),
        home.join("go/bin"),
        "/opt/homebrew/bin".into(),
        "/usr/local/bin".into(),
        "/usr/bin".into(),
        "/bin".into(),
    ] {
        if dir.is_dir() && !paths.contains(&dir) {
            paths.push(dir);
        }
    }
    env::join_paths(paths)
}
