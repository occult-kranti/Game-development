#!/bin/sh
# Build deterministic game textures. Requires rustc >=1.95, cargo and git.
set -eu
cd "$(dirname "$0")"
rev=8b407c5f54c63415d3c180255ff3d35b8b10f9b9
if ! test -d vendor/mapsynth/.git; then
 mkdir -p vendor/mapsynth
 git -C vendor/mapsynth init -q
 git -C vendor/mapsynth fetch --depth=1 https://github.com/xirtus/Mapsynth.git "$rev"
 git -C vendor/mapsynth checkout --detach FETCH_HEAD
fi
test "$(git -C vendor/mapsynth rev-parse HEAD)" = "$rev" || { echo 'MapSynth source revision mismatch'; exit 1; }
cargo run --manifest-path baker/Cargo.toml --locked --release -- "${1:-1024}" "${2:-7}" "${3:-out}"
