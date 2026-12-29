# ORBIT texture credits

The maps in `public/maps/` support an educational visualization. ORBIT applies simulated lighting and motion at render time. The appearance of each world depends on viewing angle, illumination and available spacecraft coverage.

## Solar System Scope

[Solar System Scope / INOVE](https://www.solarsystemscope.com/textures/) provides these maps under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The artists combined observations with reconstructed terrain and adjusted colors. The Earth maps include data from NASA's Blue Marble project. The day, cloud and night layers represent different observations and dates.

| Local asset | Source texture | Changes |
| --- | --- | --- |
| earth.jpg | [Earth day](https://www.solarsystemscope.com/textures/download/8k_earth_daymap.jpg) | Resampled to 4096 × 2048 and encoded as JPEG |
| night.jpg | [Earth night](https://www.solarsystemscope.com/textures/download/8k_earth_nightmap.jpg) | Resampled to 4096 × 2048 and encoded as JPEG |
| clouds.jpg | [Earth clouds](https://www.solarsystemscope.com/textures/download/8k_earth_clouds.jpg) | Resampled to 4096 × 2048 and encoded as JPEG |
| stars.jpg | [Stars and Milky Way](https://www.solarsystemscope.com/textures/download/8k_stars_milky_way.jpg) | Resampled to 4096 × 2048 and encoded as JPEG |
| sun.jpg | [Sun](https://www.solarsystemscope.com/textures/download/2k_sun.jpg) | Original 2K map |
| moon.jpg | [Moon](https://www.solarsystemscope.com/textures/download/2k_moon.jpg) | Original 2K map |
| mercury.jpg | [Mercury](https://www.solarsystemscope.com/textures/download/2k_mercury.jpg) | Original 2K map |
| venus.jpg | [Venus atmosphere](https://www.solarsystemscope.com/textures/download/2k_venus_atmosphere.jpg) | Original 2K map |
| venus-surface.jpg | [Venus surface](https://www.solarsystemscope.com/textures/download/2k_venus_surface.jpg) | Original 2K map |
| mars.jpg | [Mars](https://www.solarsystemscope.com/textures/download/2k_mars.jpg) | Original 2K map |
| jupiter.jpg | [Jupiter](https://www.solarsystemscope.com/textures/download/2k_jupiter.jpg) | Original 2K map |
| saturn.jpg | [Saturn](https://www.solarsystemscope.com/textures/download/2k_saturn.jpg) | Original 2K map |
| rings.png | [Saturn ring](https://www.solarsystemscope.com/textures/download/2k_saturn_ring_alpha.png) | Original RGBA strip, 2048 × 125 |
| uranus.jpg | [Uranus](https://www.solarsystemscope.com/textures/download/2k_uranus.jpg) | Original 2K map |
| neptune.jpg | [Neptune](https://www.solarsystemscope.com/textures/download/2k_neptune.jpg) | Original 2K map |

## NASA 3D resources

ORBIT uses base color textures extracted from the linked NASA glTF models. The JPEGs are named for each body in lowercase. Each map uses an equirectangular projection. For Phobos, Deimos, Haumea and Makemake, each sample direction was projected onto the original model to recover the texture coordinates.

**NASA Visualization Technology Applications and Development (VTAD)** supplied the following models.

| Subject | Sources | Map resolution |
| --- | --- | --- |
| Dwarf planets | [Ceres](https://science.nasa.gov/resource/ceres-3d-model/), [Pluto](https://science.nasa.gov/resource/pluto-3d-model/) | 2048 × 1024 |
| Dwarf planet illustrations | [Haumea](https://science.nasa.gov/resource/haumea-3d-model/), [Makemake](https://science.nasa.gov/resource/makemake-3d-model/), [Eris](https://science.nasa.gov/resource/eris-3d-model/) | 1024 × 512 |
| Moons of Jupiter | [Io](https://science.nasa.gov/resource/io-3d-model/), [Europa](https://science.nasa.gov/resource/europa-3d-model/), [Ganymede](https://science.nasa.gov/resource/ganymede-3d-model/), [Callisto](https://science.nasa.gov/resource/callisto-3d-model/) | 2048 × 1024 |
| Moons of Saturn and Neptune | [Enceladus](https://science.nasa.gov/resource/enceladus-3d-model/), [Triton](https://science.nasa.gov/resource/triton-3d-model/) | 2048 × 1024 |
| Moons of Saturn and Pluto | [Titan](https://science.nasa.gov/resource/titan-3d-model/), [Charon](https://science.nasa.gov/resource/charon-3d-model/) | 1024 × 512 |
| Moons of Uranus | [Miranda](https://science.nasa.gov/resource/miranda-3d-model/), [Ariel](https://science.nasa.gov/resource/ariel-3d-model/), [Umbriel](https://science.nasa.gov/resource/umbriel-3d-model/), [Titania](https://science.nasa.gov/resource/titania-3d-model/), [Oberon](https://science.nasa.gov/resource/oberon-3d-model/) | 1024 × 512 |

**Courtesy NASA/JPL-Caltech.** The [Phobos](https://science.nasa.gov/resource/phobos-mars-moon-3d-model/) and [Deimos](https://science.nasa.gov/resource/deimos-mars-moon-3d-model/) models provide the maps of Mars's two moons at 1024 × 512.

Some models show smooth or blurred areas where observations are incomplete, especially on the moons of Uranus, Triton, Pluto and Charon. Surface detail on Haumea, Eris and Makemake is speculative. Titan's texture depicts its haze.

ORBIT is an independent educational project. NASA, JPL and Caltech do not sponsor or endorse it. See [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/) and [JPL image use policy](https://www.jpl.nasa.gov/jpl-image-use-policy/).
