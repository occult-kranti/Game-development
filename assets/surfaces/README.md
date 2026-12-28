# Procedural materials and table geometry

The build uses an unmodified [MapSynth revision](https://github.com/xirtus/Mapsynth/tree/8b407c5f54c63415d3c180255ff3d35b8b10f9b9) by xirtus. Its [MPL-2.0 license](MAPSYNTH-LICENSE.txt) applies to upstream source. The custom [baker](baker/) adds laminate, brass, mosaic, paper and indigo cloth to four natural surfaces. [Table](table/) turns three materials into a reusable glTF scene.

From this directory, use a POSIX shell, Git, Rust 1.95 or later, Cargo and Python 3. The first run fetches the pinned dependency and locked crates. Run in a clean work copy as generated outputs are replaced.

```sh
sh run.sh 1024 7 out
python3 table/make.py
python3 table/verify.py
```

The first argument is a power of two from 128 to 4096. The second is a nonnegative seed below one billion. Use 1024 and seed 7 for the reference. The full-resolution masters are archived separately. The ignored out directory is disposable.

| Output per material | Interpretation |
|---|---|
| *_diff_1k.png | sRGB base colour |
| *_nor_gl_1k.png or normal_dx.png | Linear tangent-space normal with the selected green-channel convention |
| surface.png | R occlusion, G roughness, B metallic, A reflectance multiplier |
| *_rough_1k.png | Linear standalone roughness |
| *_disp_1k.png | Normalized 16-bit height with amplitude chosen separately |
| lit.png | Prelit preview for 2D authoring |

Keep the scene scale in metres. Compare [the contact sheet](../../renders/materials.png) before swapping a tile. A seed controls the surface pattern. It does not change the game simulation.
