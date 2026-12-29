export const chapters = [
  ['Home & the Sun','earth','From the edge of daylight to our nearest star.'],
  ['Rocky worlds','mars','Four landscapes shaped by heat, rock and time.'],
  ['Giant worlds','saturn','Beyond the asteroid belt, storms rage for centuries.'],
  ['The outer frontier','pluto','Follow the solar wind into interstellar space.'],
  ['Into the universe','galaxy','From neighboring stars to the first light.'],
  ['Humanity','spacewalk','The instruments and people that brought space closer.']
]

export const journey = [
  {chapter:0, id:'earth', title:'Beyond the Blue', text:'A cinematic journey from Earth to the edge of the observable universe.'},
  {chapter:0, id:'moon', title:'The Moon', text:'The face we know is always turned toward us. Beyond its horizon, the far side holds a record of ancient impacts.'},
  {chapter:0, id:'sun', title:'The Sun', text:'A photon leaving this surface takes just over eight minutes to reach Earth. Its energy began deep inside, where hydrogen fuses into helium.'},
  {chapter:1, id:'mercury', title:'Mercury', text:'Here, a sunrise takes patience. One solar day lasts two Mercury years. In deep polar shadows, ice survives.'},
  {chapter:1, id:'venus', title:'Venus', text:'Beneath the bright clouds, carbon dioxide traps enough heat to melt lead. Radar reveals mountains and vast volcanic plains.'},
  {chapter:1, id:'earth', title:'Earth', text:'Between two very different neighbors lies a world of liquid oceans. Its tilted axis shifts the balance of daylight through the year.'},
  {chapter:1, id:'mars', title:'Mars', text:'A thin atmosphere carries red dust over dry river valleys. Rovers read the layers of rock for signs of a wetter past.'},
  {chapter:2, id:'asteroid-belt', title:'The asteroid belt', text:'Between Mars and Jupiter, scattered fragments of the early Solar System orbit the Sun. Even here, most of space is empty.'},
  {chapter:2, id:'jupiter', title:'Jupiter', text:'Winds race in opposite directions along the edges of these bands. A vast storm, the Great Red Spot, has survived for generations.'},
  {chapter:2, id:'saturn', title:'Saturn', text:'Cross the ring plane and the bright disk all but disappears. Countless pieces of water ice trace their own orbits around Saturn.'},
  {chapter:2, id:'uranus', title:'Uranus', text:'Tipped almost onto its side, this planet turns a pole toward the Sun for years. A single season lasts about two Earth decades.'},
  {chapter:2, id:'neptune', title:'Neptune', text:'Sunlight is faint at the last planet, yet its atmosphere drives the fastest winds in the Solar System.'},
  {chapter:3, id:'pluto', title:'Pluto', text:'Beyond Neptune, mountains of water ice rise beside a glacier of frozen nitrogen. Pluto is one of many worlds in the Kuiper Belt.'},
  {chapter:3, id:'comets', title:'Comets', text:'Sunlight warms a frozen nucleus. Gas escapes, dragging dust into space. An ion tail points away from the Sun, even on the journey home.'},
  {chapter:3, id:'voyager', title:'Voyager', text:'Two probes have crossed the heliopause, where the solar wind gives way to interstellar space. The Sun’s gravity reaches much farther.'},
  {chapter:3, id:'oort-cloud', title:'The Oort Cloud', text:'The paths of long-period comets hint at a distant shell of icy bodies. No telescope has observed this proposed cloud directly.'},
  {chapter:4, id:'alpha-centauri', title:'Alpha Centauri', text:'Our nearest stellar neighbors form a triple system. Light from its closest member, Proxima, spends over four years reaching us.'},
  {chapter:4, id:'trappist-1', title:'TRAPPIST-1', text:'Seven worlds pass in front of one small star. Each tiny dip in light tells us something about a planet we cannot see directly.'},
  {chapter:4, id:'nebula', title:'Stellar nurseries', text:'Gravity draws cold gas and dust together. Inside the darkest knots of these clouds, new stars begin to shine.'},
  {chapter:4, id:'supernova', title:'After the blast', text:'A dying star scatters elements it forged in its core. The expanding debris may one day become part of another solar system.'},
  {chapter:4, id:'black-hole', title:'Black holes', text:'Light bends around a region from which nothing can escape. The bright arc above the shadow comes from gas on the far side.'},
  {chapter:4, id:'milky-way', title:'The Milky Way', text:'Step back far enough and our Sun disappears among billions of stars. We live on a small spur between two spiral arms.'},
  {chapter:4, id:'andromeda', title:'Andromeda', text:'The light reaching us now left our neighboring spiral galaxy about 2.5 million years ago.'},
  {chapter:4, id:'cosmic-web', title:'The cosmic web', text:'Galaxies gather along immense filaments around dark voids. Gravity built this web from tiny variations in the early universe.'},
  {chapter:4, id:'big-bang', title:'First light', text:'Wind the clock back nearly 13.8 billion years. As the universe cooled and atoms formed, light could finally travel freely.'},
  {chapter:5, id:'webb', title:'Eyes on the sky', text:'Infrared light reaches us from galaxies that shone near the dawn of time. A mirror made of 18 golden segments brings it into focus.'},
  {chapter:5, id:'iss', title:'Living in orbit', text:'In continuous free fall around Earth, astronauts watch the Sun rise again roughly every 90 minutes.'},
  {chapter:5, id:'curiosity', title:'Robotic explorers', text:'A rover on Mars can take minutes to hear a command from Earth. Its wheels must find a safe path between conversations.'},
  {chapter:5, id:'apollo', title:'First steps', text:'In 1969, the first human footprints appeared on the Moon. With almost no weather, the marks may outlast our cities.'},
  {chapter:5, id:'spacewalk', title:'Beyond the airlock', text:'Outside a spacecraft, a suit becomes a tiny world. It supplies oxygen, carries away heat and keeps a human body under pressure.'},
  {chapter:5, id:'earth', title:'Home again', text:'Across all this distance, Earth is still the only place we know where life has taken hold. Where will we look next?'}
]
export const pad=(n:number)=>String(n).padStart(2,'0')
export const first=(chapter:number)=>journey.findIndex(s=>s.chapter===chapter)
export const last=journey.length-1
export const base='/'

