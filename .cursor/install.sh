#!/usr/bin/env bash
# Cloud Agent install step for the Astro on Netlify Platform Starter.
# Idempotent: safe to run repeatedly and against cached state.
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> Installing npm dependencies (npm ci)"
npm ci

# The Netlify adapter's `astro dev` starts a local Netlify Edge Functions
# emulator that runs on Deno. @netlify/edge-functions-dev invokes
# `deno eval --allow-scripts ...`, a flag that newer Deno 2.x releases reject
# on the `eval` subcommand. The bundler auto-downloads the newest Deno that
# satisfies its version range (^2.2.4), which currently breaks the emulator and
# hangs every dev-server request. Pin the known-good Deno 2.2.4 into the cache
# directory the bundler checks (env-paths 'netlify' config dir) so the emulator
# starts reliably.
DENO_VERSION="2.2.4"
DENO_CACHE_DIR="${XDG_CONFIG_HOME:-$HOME/.config}/netlify/deno-cli"
DENO_BIN="$DENO_CACHE_DIR/deno"
DENO_VERSION_FILE="$DENO_CACHE_DIR/version.txt"

needs_deno=1
if [ -x "$DENO_BIN" ] && [ -f "$DENO_VERSION_FILE" ]; then
    if [ "$(cat "$DENO_VERSION_FILE")" = "$DENO_VERSION" ] && "$DENO_BIN" --version >/dev/null 2>&1; then
        needs_deno=0
    fi
fi

if [ "$needs_deno" -eq 0 ]; then
    echo "==> Deno $DENO_VERSION already provisioned for Netlify edge functions"
else
    echo "==> Provisioning Deno $DENO_VERSION for the Netlify edge-functions dev emulator"
    mkdir -p "$DENO_CACHE_DIR"
    tmp_zip="$(mktemp --suffix=.zip)"
    curl -fsSL -o "$tmp_zip" \
        "https://github.com/denoland/deno/releases/download/v${DENO_VERSION}/deno-x86_64-unknown-linux-gnu.zip"
    tmp_dir="$(mktemp -d)"
    unzip -o -q "$tmp_zip" -d "$tmp_dir"
    install -m 0755 "$tmp_dir/deno" "$DENO_BIN"
    printf '%s' "$DENO_VERSION" > "$DENO_VERSION_FILE"
    rm -rf "$tmp_zip" "$tmp_dir"
    "$DENO_BIN" --version | head -1
fi

echo "==> Install complete"
