#!/bin/sh
set -eu

fail() {
    printf 'looper: %s\n' "$*" >&2
    exit 1
}

download() {
    curl --proto '=https' --proto-redir '=https' --tlsv1.2 -fsSL --retry 3 "$base/$1" -o "$temp/$1"
}

main() {
    version=0.3.0
    base="https://github.com/tellerrandai/looper/releases/download/v$version"
    destination="${LOOPER_INSTALL_DIR:-$HOME/.local/bin}"
    case "$(uname -s)" in
        Darwin) platform=apple-darwin ;;
        Linux) platform=unknown-linux-gnu ;;
        *) fail "Requires macOS or Linux" ;;
    esac
    case "$(uname -m)" in
        arm64|aarch64) arch=aarch64 ;;
        x86_64|amd64) arch=x86_64 ;;
        *) fail "Unsupported CPU architecture" ;;
    esac
    archive="looper-$arch-$platform.tar.gz"
    mkdir -p "$destination"
    [ ! -d "$destination/looper" ] || fail "Target is a directory"
    temp=$(mktemp -d "$destination/.looper.XXXXXXXX")
    trap 'rm -rf "$temp"' EXIT
    trap 'exit 1' HUP INT TERM
    download "$archive"
    download SHA256SUMS
    expected=$(awk -v file="$archive" '$2 == file { print $1 }' "$temp/SHA256SUMS")
    if command -v sha256sum >/dev/null 2>&1; then
        actual=$(sha256sum < "$temp/$archive")
    else
        actual=$(shasum -a 256 < "$temp/$archive")
    fi
    [ "${actual%% *}" = "$expected" ] || fail "SHA-256 verification failed"
    tar -xzf "$temp/$archive" -C "$temp" looper
    chmod 755 "$temp/looper"
    [ "$("$temp/looper" --version)" = "looper $version" ] || fail "Binary check failed"
    mv -f "$temp/looper" "$destination/looper"
    printf 'Installed Looper %s in %s\n' "$version" "$destination"
    case ":$PATH:" in
        *":$destination:"*) ;;
        *) printf 'Add %s to your PATH to run looper.\n' "$destination" ;;
    esac
}

main
