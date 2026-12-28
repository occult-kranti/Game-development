# Rust bake package

Cargo.toml points to the local upstream checkout prepared by [run.sh](../run.sh). Cargo.lock pins the crate graph. [src](src/) contains the material and export logic. Use the parent script so the library revision is checked before every run. If a dependency changes, record the old and new versions, compare the same seed and inspect normal orientation, roughness and seams before keeping the change.
