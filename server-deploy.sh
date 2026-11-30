#!/bin/bash
# Runs ON THE SERVER as the cPanel user (never root), from the clone of the `cpanel` branch.
# Copies the built site into the Node.js app and restarts only this app — nothing else on the server.
# Copied into the `cpanel` branch by .github/workflows/build-cpanel.yml. Same steps as deploy-cpanel.yml.
set -euo pipefail

APPDIR="$HOME/reapecks-app"
SRC="$(cd "$(dirname "$0")" && pwd)"

if [ "$(id -u)" = "0" ]; then echo "Run this as the cPanel user, not root." >&2; exit 1; fi

mkdir -p "$APPDIR/app" "$APPDIR/tmp"
rsync -a --delete --exclude=.git --exclude=.cpanel.yml --exclude=server-deploy.sh "$SRC/" "$APPDIR/app/"
echo 'require("./app/server.js");' > "$APPDIR/server.js"
touch "$APPDIR/tmp/restart.txt"

echo "Deployed $(git -C "$SRC" log -1 --format='%h %s') to $APPDIR"
