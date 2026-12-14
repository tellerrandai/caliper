#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
command -v grok >/dev/null || { echo "Install Grok Build and sign in first." >&2; exit 1; }
cargo build --release --locked
BIN="$PWD/target/release/caliper"
D=$(mktemp -d)
printf 'Keeping the test repository at %s/example\n' "$D"
export CALIPER_HOME="$D/data"
mkdir "$D/example"
cd "$D/example"
git init -q
cat > double.sh <<'SCRIPT'
input=$1
result=$((input + input))
echo "$result"
SCRIPT
cat > check.sh <<'SCRIPT'
set -eu
for n in -51 0 1 77 395; do
  test "$(sh double.sh "$n")" = "$((n*2))"
done
SCRIPT
git add double.sh check.sh
git -c user.email=test@example.com -c user.name=test -c commit.gpgsign=false commit -qm base
sh check.sh
wc -c <double.sh
"$BIN" init "Reduce double.sh byte count while preserving signed integer doubling with sh double.sh NUMBER. Edit only double.sh." --provider grok --metric 'wc -c <double.sh' --unit bytes --samples 1 --warmups 0 --check 'sh check.sh' --protect check.sh --target 25 --seconds 300 --experiments 1 >/dev/null
"$BIN" approve >/dev/null
"$BIN" run
"$BIN" benchmark best
test -z "$(git status --porcelain)"
"$BIN" apply
git diff --exit-code HEAD -- check.sh
git diff HEAD -- double.sh
size=$(wc -c <double.sh)
test "$size" -le 25 || { echo "Missed the 25-byte target." >&2; exit 1; }
printf 'Verified and applied in the test repository. Final bytes %s\n' "$size"
