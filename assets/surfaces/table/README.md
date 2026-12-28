# Parlour model

The table measures 1.562 m by 0.982 m with a height of 0.76025 m. The floor is a separate 16 m square node. A pool hall can reuse the floor or the turned legs independently. Preserve metre units and Y up.

Run the [material bake](../) first. The make.py generator reads laminate, mosaic and brass under ../out and writes Parlour.glb beside the scripts. The verify.py parser checks nine embedded map payloads, UVs, material references, normals, winding and tangents. The render.py script creates a Blender review frame.

```sh
python3 make.py
python3 verify.py
blender -b --factory-startup -t 3 --python-exit-code 1 -P render.py
```

The seed-7 reference contains 6,676 unique triangles and 16,612 with instances. The binary SHA-256 is 466ad61c9cd704aa9393d9e0003076ab912a3e2053a3750a2326691ccf23980d. Change the expected value only after recording the cause and inspecting [the reference frame](../../../renders/parlour.png). The GLB verification does not certify a target engine.
