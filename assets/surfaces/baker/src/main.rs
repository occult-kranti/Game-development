// Gameslop's seeded print, textile and parlour materials, in metres.
// No scan or photograph inputs. The upstream library is an unmodified dependency.
use mapsynth::{
    field::{Field, par_rows},
    material::{Material, from_srgb, to_srgb},
    noise::{fbm, fbm_aniso, lerp3, smooth, worley},
    rng::Rng,
};
use std::{f32::consts::TAU, path::Path};

type Rgb = [f32; 3];
fn tone(h: u32) -> Rgb {
    [16, 8, 0].map(|shift| from_srgb(((h >> shift) & 255) as f32 / 255.0))
}
fn shade(rgb: Rgb, light: f32) -> Rgb {
    rgb.map(|c| (c * light).clamp(0., 1.))
}
fn mix(a: Rgb, b: Rgb, t: f32) -> Rgb {
    lerp3(a, b, t.clamp(0., 1.))
}
fn q(x: f32) -> u8 {
    (x.clamp(0., 1.) * 255. + 0.5) as u8
}
fn nearest(v: f32) -> f32 {
    v - v.round()
}
fn disk(u: f32, v: f32, x: f32, y: f32) -> f32 {
    nearest(u - x).hypot(nearest(v - y))
}
fn coverage(r: f32, dist: f32, aa: f32) -> f32 {
    1. - smooth(r - aa, r + aa, dist)
}

// Rasterize tapered scratches and splashes in continuous UV space. Even marks
// straddling two edges accumulate on the same torus at every resolution.
fn wear(n: usize, seed: u64) -> (Field, Field) {
    let mut rng = Rng::new(seed + 813);
    let mut cuts = Field::new(n, 0.);
    let mut paan = Field::new(n, 0.);
    let scale = n as f32;
    for i in 0..470 {
        let x = rng.f() * scale;
        let y = rng.f() * scale;
        let length = scale * rng.range(0.007, 0.21) * rng.f();
        let w = rng.range(0.00017, 0.00088) * scale;
        let a = if i % 4 == 0 {
            rng.range(-0.17, 0.27)
        } else {
            rng.f() * TAU
        };
        let (sin, cos) = a.sin_cos();
        let bow = rng.range(-0.07, 0.07);
        let samples = (length * 2.).ceil().max(1.) as usize;
        for j in 0..=samples {
            let t = j as f32 / samples as f32;
            let curve = length * bow * t * (1. - t);
            let xx = x + cos * t * length + curve * sin;
            let yy = y + sin * t * length - curve * cos;
            let rad = w.ceil() as i32 + 1;
            for v in -rad..=rad {
                for u in -rad..=rad {
                    let px = xx.floor() as i32 + u;
                    let py = yy.floor() as i32 + v;
                    let d = (px as f32 - xx).hypot(py as f32 - yy);
                    let ink = coverage(w, d, 0.65) * (1. - (2. * t - 1.).abs().powi(3)) * w.min(1.);
                    let m = cuts.at_mut(px, py);
                    *m = m.max(ink);
                }
            }
        }
    }
    for j in 0..66 {
        let a = rng.f() * TAU;
        let d = if j == 0 { 0. } else { rng.range(0.016, 0.148) };
        let x = scale * (0.167 + a.cos() * d);
        let y = scale * (0.677 + a.sin() * d * 0.58);
        let r = if j == 0 {
            0.027
        } else {
            rng.range(0.001, 0.012)
        } * scale;
        let k = (r * 1.6).ceil() as i32 + 1;
        for b in -k..=k {
            for c in -k..=k {
                let dx = b as f32;
                let dy = c as f32;
                let l = ((dx * a.cos() + dy * a.sin()) * 0.69)
                    .hypot((dy * a.cos() - dx * a.sin()) * 1.1);
                let m = paan.at_mut(x.round() as i32 + b, y.round() as i32 + c);
                *m = m.max(coverage(r, l, 0.7));
            }
        }
    }
    (cuts, paan)
}
fn grow(name: &str, n: usize, seed: u64) -> Material {
    let (scratches, stains) = if name == "laminate" || name == "brass" {
        wear(n, seed)
    } else {
        (Field::new(1, 0.), Field::new(1, 0.))
    };
    let mut texels = vec![([0.; 3], 0., 0.); n * n];
    let f = n as f32;
    let sid = seed as u32;
    par_rows(&mut texels, n, |y, row| {
        for (x, p) in row.iter_mut().enumerate() {
            let (u, v) = ((x as f32 + 0.5) / f, (y as f32 + 0.5) / f);
            let body = fbm(u, v, 4, 5, 0.65, sid);
            let grain = fbm(u, v, 120, 3, 0.5, sid + 7);
            let micro = fbm(u, v, 374, 2, 0.4, sid + 23);
            let k = y * n + x;
            *p = match name {
                "laminate" => {
                    let cut = scratches.d[k];
                    let stain = stains.d[k];
                    let tea = coverage(
                        0.0032,
                        (disk(u, v, 0.8, 0.29) + 0.002 * grain - 0.107).abs(),
                        0.0015,
                    ) * (0.55 + body).max(0.);
                    let varnish = mix(
                        tone(0x0a393c),
                        tone(0x29715e),
                        0.48 + 0.6 * body + grain * 0.13,
                    );
                    let ink = mix(
                        varnish,
                        tone(0x8d3b21),
                        stain * (0.52 + 0.27 * body) + tea * 0.45,
                    );
                    (
                        mix(ink, tone(0xbdd9bb), cut * 0.27),
                        0.00018 * grain + micro * 0.000065 - cut * 0.00028 + 0.00009 * stain,
                        0.36 + grain * 0.13 + cut * 0.32 + stain * 0.15,
                    )
                }
                "mosaic" => {
                    let j = u * 4.;
                    let k = v * 4.;
                    let (r, s) = (j.fract() - 0.5, k.fract() - 0.5);
                    let grout = 0.5 - r.abs().max(s.abs()) + 0.009 * grain;
                    let tile = smooth(0.007, 0.023, grout);
                    let flake = worley(u * 88., v * 88., 88, 88, 1., 1., 0.94, sid);
                    let a = r.atan2(s);
                    let radius = r.hypot(s);
                    let flower = radius - 0.06 * (8. * a).cos();
                    let base = if (j.floor() + k.floor()) as i32 % 2 == 0 {
                        0x995133
                    } else {
                        0x1b6668
                    };
                    let c = if radius < 0.063 || radius > 0.53 || ((0.38..0.402).contains(&radius))
                    {
                        tone(0xe3a957)
                    } else if (0.135..0.238).contains(&flower) || (0.449..0.466).contains(&radius) {
                        tone(0xf8deae)
                    } else {
                        tone(base)
                    };
                    let fleck = coverage(0.237, flake.f1, 0.047) * 0.32;
                    let stone = mix(
                        c,
                        if flake.id % 2 == 0 {
                            tone(0x332426)
                        } else {
                            tone(0xffeeb9)
                        },
                        fleck,
                    );
                    (
                        shade(
                            mix(tone(0x382f26), stone, tile),
                            1. + grain * 0.22 + body * 0.17,
                        ),
                        0.0018 * smooth(0.002, 0.041, grout) + 0.00029 * grain + micro * 0.00012,
                        0.72 - tile * 0.33 + grain * 0.18,
                    )
                }
                "paper" => {
                    let fibre = fbm_aniso(u, v, 22, 292, 3, 0.5, sid + 14);
                    (
                        shade(
                            tone(0xf2deb7),
                            0.96 + body * 0.068 + fibre * 0.106 + grain * 0.11,
                        ),
                        fibre * 0.00014 + micro * 0.0001,
                        0.87 + 0.1 * grain,
                    )
                }
                "brass" => {
                    let sc = scratches.d[k];
                    let brush = fbm_aniso(u, v, 8, 357, 3, 0.62, sid + 8);
                    let oxide = smooth(0.19, 0.38, body + grain * 0.25);
                    (
                        shade(
                            mix(tone(0xe4a94b), tone(0x34665c), oxide),
                            0.91 + 0.28 * brush + grain * 0.12,
                        ),
                        0.00016 * brush - sc * 0.00022 + oxide * 0.00017,
                        0.28 + 0.3 * oxide + 0.12 * sc + grain * 0.12,
                    )
                }
                "loom" => {
                    let a = TAU * (80. * u + 0.18 * body);
                    let b = TAU * (80. * v + 0.12 * grain);
                    let weave =
                        (a.cos() + b.cos()) * 0.19 + 0.29 * (a * 0.5).cos() * (b * 0.5).cos();
                    (
                        shade(
                            tone(0x242955),
                            1. + weave * 0.52 + grain * 0.38 + 0.23 * body,
                        ),
                        weave * 0.00061 + micro * 0.00022,
                        0.78 + 0.1 * weave,
                    )
                }
                _ => unreachable!(),
            };
        }
    });
    Material {
        n,
        size_m: if name == "mosaic" { 1.2 } else { 0.68 },
        albedo: texels.iter().map(|p| p.0).collect(),
        height: Field {
            n,
            d: texels.iter().map(|p| p.1).collect(),
        },
        rough: Field {
            n,
            d: texels.iter().map(|p| p.2).collect(),
        },
    }
}
fn export(name: &str, m: &Material, out: &Path) -> std::io::Result<()> {
    let dir = out.join(name);
    m.write(&dir, name)?;
    let ao = m.ao();
    let normals = m.normals();
    let n = m.n as u32;
    let mut surface = image::RgbaImage::new(n, n);
    let mut light = image::RgbImage::new(n, n);
    let mut dx = image::RgbImage::new(n, n);
    let metal = if name == "brass" { 1.0 } else { 0.0 };
    for (i, p) in light.pixels_mut().enumerate() {
        let a = ao.d[i];
        let r = m.rough.d[i].clamp(0., 1.);
        // Wicked surface: occlusion, perceptual roughness, metalness, reflectance.
        surface.as_mut()[4 * i..4 * i + 4].copy_from_slice(&[q(a), q(r), q(metal), 255]);
        let [x, y, z] = normals[i];
        dx.as_mut()[3 * i..3 * i + 3].copy_from_slice(&[
            q(x * 0.5 + 0.5),
            q(0.5 - y * 0.5),
            q(z * 0.5 + 0.5),
        ]);
        let sun = (-0.49 * x + 0.64 * y + 0.59 * z).max(0.);
        let sheen = (x * (-0.067) + y * 0.102 + z * 0.9925)
            .clamp(0., 1.)
            .powf(30. + 200. * (1. - r));
        let lit = m.albedo[i].map(|c| {
            q(to_srgb(
                (c * (0.47 + 0.92 * sun) + 0.13 * (1. - r).powi(2) * sheen) * a,
            ))
        });
        *p = image::Rgb(lit)
    }
    let write = |res: image::ImageResult<()>| res.map_err(std::io::Error::other);
    write(light.save(dir.join("lit.png")))?;
    write(surface.save(dir.join("surface.png")))?;
    write(dx.save(dir.join("normal_dx.png")))?;
    Ok(())
}
fn main() -> std::io::Result<()> {
    let args = std::env::args().collect::<Vec<_>>();
    let n = args[1].parse::<usize>().unwrap();
    assert!(n.is_power_of_two() && (128..=4096).contains(&n));
    let seed = args[2].parse::<u64>().unwrap();
    assert!(seed < 1_000_000_000);
    for name in [
        "laminate",
        "mosaic",
        "loom",
        "brass",
        "paper",
        "rock_face",
        "forest_floor",
        "bark",
        "mud_leaves",
    ] {
        let m = mapsynth::grow(name, n, seed).unwrap_or_else(|| grow(name, n, seed));
        assert!(m.height.d.iter().all(|x| x.is_finite()));
        export(name, &m, Path::new(&args[3]))?;
        println!("Baked {name} · {n}px · seed {seed}");
    }
    Ok(())
}
