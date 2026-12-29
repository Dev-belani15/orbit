import {journey} from './journey'
import {planets} from './planets'
import {photos} from './photos'
type Entry={id:string,name:string,type:string,region:string,text:string,art:string,url:string}
export const entries:Entry[]=[]
let type='',region='',source=''
const add=(id:string,name:string,text:string,art=id,url='')=>entries.push({id,name,text,art,type,region,url:url||'https://science.nasa.gov/'+source+'/'})
region='Inner Solar System'
for(const [id,p] of Object.entries(planets)){
 region=p.au>2?'Outer Solar System':'Inner Solar System'
 type=id==='sun'?'Star':id==='moon'?'Moon':'Planet'
 add(id,id[0].toUpperCase()+id.slice(1),p.story.join('\n'),id,p.url)
}
function group(zone:string,kind:string,url:string,lines:string){
 region=zone;type=kind;source=url
 lines.trim().split('\n').forEach(row=>{
 const [name,art,summary]=row.split('|'),id=name.toLowerCase().replaceAll(' ','-')
 const stop=journey.find(s=>s.id===id)
 add(id,name,summary||stop?.text||'',art||id)
 })
}
const inner='Inner Solar System',outer='Outer Solar System',deep='Beyond the Sun',cosmos='Cosmic history'
group(inner,'Moon','solar-system/moons',`Phobos||The larger moon of Mars spirals slowly inward. A giant crater called Stickney takes up much of one side.
Deimos||The smaller Martian moon travels farther out. A blanket of fine material softens its cratered surface.`)
group(outer,'Moon','solar-system/moons',`Io||The tides raised by Jupiter flex this rocky moon, feeding hundreds of volcanic centers.
Europa||Fractures crisscross the ice of this Jovian moon. Magnetic measurements point to a salty ocean underneath.
Ganymede||The largest moon of Jupiter is bigger than Mercury and generates its own magnetic field.
Callisto||An ancient, heavily cratered crust records the long history of impacts around Jupiter.
Titan||Rain feeds lakes and rivers of liquid methane on Saturn’s largest moon.
Enceladus||Plumes of ice and water vapor from this moon of Saturn carry samples of a buried ocean into space.
Miranda||Deep canyons divide patchwork terrain on this small moon of Uranus.
Ariel||Bright valleys on this Uranian moon may record a period of resurfacing.
Umbriel||A bright ring inside a crater stands out against the dark terrain of this moon of Uranus.
Titania||The largest moon of Uranus has long faults that may record expansion of its interior.
Oberon||Bright rays surround impact sites on the outermost of the five major Uranian moons.
Triton||Its backward orbit around Neptune points to a likely origin as a captured icy world.
Charon||This moon is so large relative to Pluto that their shared center of mass lies outside Pluto.`)
group(outer,'Dwarf planet','dwarf-planets',`Pluto||
Eris||This distant world has more mass than Pluto. Its moon Dysnomia helped astronomers measure that mass.
Haumea||Rapid rotation stretches this icy world into an elongated shape. A narrow ring surrounds it.
Makemake||This reddish Kuiper Belt world has methane ice on its surface and a small, dark moon.`)
group(inner,'Dwarf planet','dwarf-planets',`Ceres||The largest body in the asteroid belt is rich in ice. Bright salt deposits mark the floor of Occator crater.`)
group(inner,'Small bodies','solar-system/asteroids',`Asteroid belt||
Trojan asteroids|bennu|Two large groups share Jupiter’s orbit. The pull of the Sun and Jupiter keeps them near stable points ahead of and behind the planet.
Near-Earth objects|bennu|Their orbits bring them into Earth’s neighborhood. Tracking repeated observations narrows the range of future paths.
Meteoroids and meteor showers|comet|A small fragment in space is a meteoroid. When it enters our air, the streak of light is a meteor. Earth crosses streams of debris each year.`)
group(outer,'Small bodies','solar-system/kuiper-belt',`Comets||
Kuiper Belt|pluto|Beyond Neptune, leftover icy bodies form a broad disk. Some become short-period comets when their orbits change.
Arrokoth||The two lobes of this cold classical Kuiper Belt object seem to have joined gently. New Horizons flew past in 2019.
Scattered disk|eris|Gravitational encounters with Neptune can scatter icy objects into stretched and tilted orbits.
Rings and dust|saturn|Collisions break larger particles into dust. Nearby moons sculpt gaps and waves in planetary rings.`)
group(outer,'Boundary','solar-system/oort-cloud',`Oort Cloud||
Heliosphere and heliopause|voyager|The solar wind inflates a bubble around the planets. Its boundary with interstellar plasma is called the heliopause.`)
group(inner,'Phenomenon','sun/facts',`Solar flares|solar-loops|A sudden release of magnetic energy produces a burst of radiation. X-rays can disrupt radio communication on Earth.
Coronal mass ejections|solar-loops|A cloud of magnetized plasma can leave the solar corona and trigger a geomagnetic storm at Earth.
Solar wind|sun|A continuous flow of ions and electrons carries the Sun’s magnetic field past the planets.
Auroras and magnetic fields|aurora|Earth’s magnetic field guides charged particles toward the poles. Collisions excite atoms and molecules, which emit colored light.
Eclipses|moon|A solar eclipse happens in the Moon’s shadow. A lunar eclipse occurs when the Moon passes through Earth’s shadow.
Seasons|earth|Earth’s axis stays tilted as we orbit. A hemisphere tipped toward the Sun receives longer days and more direct sunlight.
Tides|earth|The Moon pulls more strongly on the near side of Earth than on the far side. This difference helps drive the tides.`)
group(deep,'Stars','universe/stars',`Alpha Centauri||
Binary stars|alpha-centauri|Two stars orbit their shared center of mass. Their motions reveal how much matter the pair contains.
Nebula||
Main sequence|sun|For most of a star’s life, fusion of hydrogen supplies energy and pressure balances the pull of gravity.
Red giants|sun|When hydrogen runs low in the core, burning in a shell can swell a star’s outer layers and cool its surface.
White dwarfs|deep-field|After a star like the Sun sheds its outer layers, a dense, hot core remains. It gradually cools over billions of years.
Planetary nebulae|nebula|Gas shed by a dying star glows under the intense ultraviolet light of its exposed core.
Supernova||
Neutron stars|crab|The collapsed core left by a massive star can pack more mass than the Sun into a sphere the size of a city.
Pulsars|crab|A beam sweeps past Earth as a neutron star rotates, producing clocklike pulses.
Magnetars|crab|Energy stored in an extraordinary magnetic field can power intense outbursts from these neutron stars.`)
group(deep,'Exoplanets','exoplanets',`TRAPPIST-1||
Proxima Centauri b|alpha-centauri|A planet circles in the habitable zone of the nearest star beyond the Sun. Its surface conditions remain uncertain.
Hot Jupiters|jupiter|These gas giants travel so close to their stars that many finish an orbit in just a few days.
Super-Earths|earth|A size or mass category alone cannot tell us whether an exoplanet has oceans or even a solid surface.
Mini-Neptunes|neptune|Intermediate-size planets can retain thick envelopes of gas. Our own system lacks a close counterpart.
Rogue planets|deep-field|Some planetary bodies travel between stars. A brief brightening of a background star can betray their gravity.
Detection methods|webb|A transit dims a star as a planet crosses it. A periodic shift in the star’s spectrum can reveal the pull of a companion.
Habitable zones|earth|Within a range of distances, a suitable atmosphere might allow liquid surface water. That alone does not establish that life exists.
Astrobiology and biosignatures|europa|Ocean worlds offer places to search for life. A possible biosignature must be tested against nonliving explanations.`)
group(deep,'Extreme objects','universe/black-holes',`Black hole||
Accretion disks|black-hole|Gas loses orbital energy as it spirals inward. Hot material radiates intensely before it reaches the event horizon.
Quasars|black-hole|Light from gas falling toward a supermassive black hole can outshine its host galaxy.
Gravitational lensing|deep-field|Mass curves spacetime. Images of a distant source can appear stretched, amplified or repeated.
Gravitational waves|black-hole|Merging compact objects send ripples through spacetime. Detectors measure tiny changes in length as those waves pass.`)
group(deep,'Galaxies','universe/galaxies',`Milky Way||
Andromeda||
Galaxy shapes|galaxy|Spiral arms trace a disk of stars and gas. Elliptical galaxies look smoother, while irregular galaxies have no simple symmetry.
Interacting galaxies|galaxy|Gravity can pull stars into long streams. Colliding gas clouds can spark bursts of star formation.
Clusters and superclusters|deep-field|Clusters bind galaxies in a common gravitational field. Many clusters trace even larger structures called superclusters.`)
group(cosmos,'Cosmology','universe/overview',`Cosmic web||
Big Bang||
Microwave background|big-bang|About 380,000 years after the Big Bang, the universe became transparent. Expansion stretched that ancient light to microwave wavelengths.
First stars and galaxies|deep-field|Gravity drew mostly hydrogen and helium together. The first stars began making heavier elements.
Observable universe|deep-field|We see only regions whose light has had time to reach us. The universe may extend much farther.
Dark matter|cosmic-web|Galaxy motions and lensing reveal more gravity than visible matter can explain. The nature of dark matter remains unknown.
Dark energy and expansion|deep-field|Distant supernovae helped reveal that cosmic expansion is accelerating. Dark energy names the still unexplained cause.`)
group(inner,'Exploration','solar-system',`Voyager||
Webb||
ISS||
Apollo||
Curiosity||
Spacewalk||
Satellites|iss|A satellite falls continuously around a planet. Earth observers track changes in oceans, clouds and ice from orbit.
Launch vehicles|launch|A rocket accelerates by ejecting exhaust. Reaching orbit requires enough sideways speed to keep missing Earth.
Artemis|launch|NASA’s lunar exploration program aims to develop experience for longer journeys, including possible future human missions to Mars.
Robotic lunar missions|moon|Orbiters map the Moon’s surface and search for water ice. Landers test the terrain up close.
Mars orbiters|mars|Orbital cameras identify ancient river channels and relay signals between rovers and Earth.
Cassini|saturn|The spacecraft orbited Saturn for thirteen years and flew through material erupting from Enceladus.
Juno||The spacecraft uses Jupiter’s gravity and magnetic fields to investigate the hidden interior.
New Horizons|pluto|After passing Pluto in 2015 the probe continued deeper into the Kuiper Belt to visit Arrokoth.
OSIRIS-REx|bennu|A capsule delivered a sample of asteroid Bennu to Earth in 2023, preserving material from the early Solar System.
Europa Clipper|europa|This mission studies whether Jupiter’s icy moon has conditions that could support life.
Hubble||Above Earth’s air, this telescope sees ultraviolet, visible and near-infrared light from planets to distant galaxies.
Chandra|crab|X-rays reveal the hot gas of galaxy clusters and the remnants of stellar explosions.
Ground observatories|milky-way|Radio dishes can work together as a much larger instrument. Optical telescopes use adaptive mirrors to correct atmospheric distortion.
Deep space signals|voyager|Radio travels at light speed. A reply must cross the same gulf again, so distant probes need some autonomy.`)
for(const entry of entries){
 if('voyager webb juno new-horizons cassini europa-clipper osiris-rex hubble chandra'.split(' ').includes(entry.id))entry.url='https://science.nasa.gov/mission/'+entry.id+'/'
 if(entry.id==='webb')entry.name='James Webb Space Telescope'
 if(entry.id==='iss')entry.name='International Space Station (ISS)'
 if(entry.id==='nebula')entry.name='Nebulae & stellar nurseries'
 if(['voyager','cassini','juno','new-horizons','europa-clipper'].includes(entry.id))entry.region=outer
}
export const get=(id:string)=>entries.find(x=>x.id===id)!
export const images=(id:string)=>photos.filter(p=>p.subjects.includes(id)||p.id===id)


