// Mean diameters and sidereal periods follow JPL's planetary physical parameters.
// 'au' measures orbital semimajor axis, relative to Earth for the Moon.
// https://ssd.jpl.nasa.gov/planets/approx_pos.html
// https://ssd.jpl.nasa.gov/sats/elem/
// https://ssd.jpl.nasa.gov/sats/phys_par/
// https://science.nasa.gov/universe/glossary/
const parameters = 'https://ssd.jpl.nasa.gov/planets/phys_par.html'

export const planets: Record<string, {
  facts: [string, string][]
  story: string[]
  url: string
  more: string
  au: number
  days: number
  km: number
}> = {
  sun: {
    au: 0, days: 0, km: 1391400,
    facts: [
      ['Diameter', '1,391,400 km'],
      ['From Earth', '1 AU'],
      ['Rotation', '25–36 days'],
      ['Galactic orbit', '≈230 million years'],
      ['Outer atmosphere', 'Corona'],
      ['Core temperature', '≈15 million °C'],
    ],
    story: [
      'At the Sun’s core, hydrogen nuclei fuse into helium. Energy works its way outward until the photosphere releases much of it as the light we see. Above that bright layer, the thin corona reaches temperatures hundreds of times hotter than the photosphere.',
      'Magnetic fields hold great loops of plasma above the Sun. A sudden release of magnetic energy can trigger a flare. Sometimes the Sun also hurls a cloud of magnetized gas toward Earth, setting off storms that light up the polar skies.',
    ],
    url: 'https://science.nasa.gov/sun/facts/',
    more: 'https://science.nasa.gov/sun/space-weather/',
  },
  mercury: {
    au: 0.3871, days: 87.969, km: 4879,
    facts: [
      ['Mean diameter', '4,879 km'],
      ['From the Sun', '0.387 AU'],
      ['Rotation', '58.65 days'],
      ['Orbit', '87.97 days'],
      ['Atmosphere', 'Thin exosphere'],
      ['Impact basin', 'Caloris'],
    ],
    story: [
      'Watch a crater rim catch the first rays of sunlight on Mercury. By the next sunrise, the planet will have circled the Sun twice. The long day can heat bare rock to 430 °C. With little gas to hold that heat, nights can plunge to −180 °C.',
      'Near the poles, some crater floors never see the Sun at all. NASA’s MESSENGER spacecraft found evidence of water ice preserved in those pockets of permanent shadow on the planet closest to our star.',
    ],
    url: 'https://science.nasa.gov/mercury/facts/',
    more: 'https://science.nasa.gov/mission/messenger/',
  },
  venus: {
    au: 0.72334, days: 224.701, km: 12104,
    facts: [
      ['Mean diameter', '12,104 km'],
      ['From the Sun', '0.723 AU'],
      ['Rotation', '243 days, retrograde'],
      ['Orbit', '224.7 days'],
      ['Atmosphere', 'Mostly carbon dioxide'],
      ['Clouds', 'Sulfuric acid'],
    ],
    story: [
      'Descend through the bright clouds of Venus and the air grows dense enough to exert the pressure of nearly a kilometer of ocean on Earth. Volcanic plains and steep, flat-topped lava domes lie under that weight.',
      'Carbon dioxide traps heat so effectively here that temperatures at the surface reach about 467 °C, hot enough to melt lead. Venus also spins backward and so slowly that a single turn against the stars takes longer than a trip around the Sun.',
    ],
    url: 'https://science.nasa.gov/venus/facts/',
    more: parameters,
  },
  earth: {
    au: 1, days: 365.256, km: 12742,
    facts: [
      ['Mean diameter', '12,742 km'],
      ['From the Sun', '1 AU'],
      ['Rotation', '23 h 56 min'],
      ['Orbit', '365.26 days'],
      ['Atmosphere', '78% N₂, 21% O₂'],
      ['Natural satellite', 'The Moon'],
    ],
    story: [
      'Between gaps in the clouds, coastlines trace the edges of continents. One connected ocean covers about 71% of Earth, and the liquid water that persists here sustains every known form of life.',
      'Earth leans on its axis. As we circle the Sun, each hemisphere takes its turn receiving more direct light, giving us seasons. Above the winter darkness, charged particles follow magnetic field lines into the upper atmosphere. Collisions with the gases there set curtains of light rippling across the sky.',
    ],
    url: 'https://science.nasa.gov/earth/facts/',
    more: parameters,
  },
  moon: {
    au: 0.00256956, days: 27.322, km: 3475,
    facts: [
      ['Mean diameter', '3,475 km'],
      ['From Earth', '384,400 km'],
      ['Rotation', '27.32 days'],
      ['Orbit of Earth', '27.32 days'],
      ['Atmosphere', 'Thin exosphere'],
      ['Phase cycle', '29.5 days'],
    ],
    story: [
      'The dark shapes familiar from Earth are ancient impact basins where lava pooled and cooled. Early observers called them maria, the Latin word for seas. Beyond their edges, brighter highlands preserve a record of collisions stretching back billions of years.',
      'The Moon turns once for every trip around Earth, keeping the same face toward us. Its far side gets daylight too. From one new Moon to the next, the Sun lights each side in turn over about 29.5 days.',
    ],
    url: 'https://science.nasa.gov/moon/facts/',
    more: 'https://science.nasa.gov/moon/moon-phases/',
  },
  mars: {
    au: 1.52371, days: 686.98, km: 6779,
    facts: [
      ['Mean diameter', '6,779 km'],
      ['From the Sun', '1.524 AU'],
      ['Rotation', '24 h 37 min'],
      ['Orbit', '687 days'],
      ['Atmosphere', 'Mostly carbon dioxide'],
      ['Moons', 'Phobos, Deimos'],
    ],
    story: [
      'From orbit, the eye follows the great rift of Valles Marineris across the dusty plains. Farther west rises Olympus Mons, the largest volcano in the Solar System. Ice caps mark the poles of this cold desert.',
      'Look closer at Jezero Crater. A river once spilled into a lake here and laid down a fan of sediment. The Perseverance rover has collected rocks that could preserve signs of ancient life. Scientists still have to determine whether anything lived in those waters.',
    ],
    url: 'https://science.nasa.gov/mars/facts/',
    more: 'https://science.nasa.gov/mission/mars-2020-perseverance/',
  },
  jupiter: {
    au: 5.20289, days: 4332.82, km: 139822,
    facts: [
      ['Mean diameter', '139,822 km'],
      ['From the Sun', '5.203 AU'],
      ['Rotation', '9 h 55 min'],
      ['Orbit', '11.86 years'],
      ['Atmosphere', 'Hydrogen, helium'],
      ['Giant storm', 'Great Red Spot'],
    ],
    story: [
      'Follow a bright cloud along Jupiter’s equator and the next belt may rush past in the opposite direction. Among these jets spins the Great Red Spot, a storm that Juno traced hundreds of kilometers beneath the clouds.',
      'Deeper still, pressure squeezes hydrogen into a liquid that conducts electricity. Currents there help generate a magnetic field powerful enough to trap and accelerate particles around the inner moons. Among Jupiter’s four largest satellites, volcanic Io and ice-covered Europa share the sky with Ganymede and Callisto.',
    ],
    url: 'https://science.nasa.gov/jupiter/facts/',
    more: parameters,
  },
  saturn: {
    au: 9.53668, days: 10755.7, km: 116464,
    facts: [
      ['Mean diameter', '116,464 km'],
      ['From the Sun', '9.54 AU'],
      ['Rotation', '≈10.7 hours'],
      ['Orbit', '29.45 years'],
      ['Atmosphere', 'Hydrogen, helium'],
      ['Notable moons', 'Titan, Enceladus'],
    ],
    story: [
      'Turn Saturn’s rings edge-on and they all but disappear. The main rings are typically only about ten meters thick. Billions of fragments circle independently, with ice near the planet racing ahead of pieces farther out. The dark gap between the A and B rings is the Cassini Division.',
      'Beyond the main rings, two moons tell very different stories of liquid worlds. Methane and ethane fill lakes on Titan. On Enceladus, jets spray water vapor and ice through cracks in the frozen crust.',
    ],
    url: 'https://science.nasa.gov/saturn/facts/',
    more: parameters,
  },
  uranus: {
    au: 19.18916, days: 30687.15, km: 50724,
    facts: [
      ['Mean diameter', '50,724 km'],
      ['From the Sun', '19.19 AU'],
      ['Rotation', '17.2 h, retrograde'],
      ['Orbit', '84 years'],
      ['Atmosphere', 'H₂, He, methane'],
      ['Axial tilt', '97.77°'],
    ],
    story: [
      'The narrow rings of Uranus give away the tilt of its equator. The planet rolls almost on its side, pointing one pole toward the Sun at solstice. A season here lasts about 21 Earth years. Half an orbit later, the opposite pole faces the light.',
      'Methane in the upper atmosphere absorbs red light, giving the planet its pale blue-green cast. The quiet color hides winds that can reach 900 kilometers per hour, with clouds moving in opposite directions at different latitudes.',
    ],
    url: 'https://science.nasa.gov/uranus/facts/',
    more: parameters,
  },
  neptune: {
    au: 30.06992, days: 60190.03, km: 49244,
    facts: [
      ['Mean diameter', '49,244 km'],
      ['From the Sun', '30.07 AU'],
      ['Rotation', '16 h 7 min'],
      ['Orbit', '164.79 years'],
      ['Atmosphere', 'H₂, He, methane'],
      ['Largest moon', 'Triton'],
    ],
    story: [
      'Sunlight takes more than four hours to reach Neptune. Even in that faint light, the fastest winds in the Solar System sweep methane ice clouds across the planet at around 2,000 kilometers per hour. A single season lasts longer than forty Earth years.',
      'Triton circles against Neptune’s spin, a clue that the planet may have captured this moon from an independent orbit. During its 1989 flyby, Voyager 2 saw plumes of icy material climbing kilometers above Triton’s frozen surface.',
    ],
    url: 'https://science.nasa.gov/neptune/facts/',
    more: parameters,
  },
}
