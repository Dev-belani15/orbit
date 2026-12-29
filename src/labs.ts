import {planets} from './planets'
export const labs=['Solar System','Scale of the universe','Cosmic timeline','Orbit & gravity','Light travel','Eclipses','Habitable zone','Black hole']
const hints=['Drag to rotate. Select a planet to inspect it. Sizes are enlarged and paths are circular. Relative distance mode scales orbital radii only. Positions are illustrative.','Each step on this ruler is a power of ten in meters. Sizes are rounded.','Rewind from the present to the hot early universe. Dates are approximate ages since the Big Bang.','For a circular orbit, speed increases with the square root of central mass and decreases with the square root of radius.','A light-year is a distance. Light crossing one light-year shows us the source as it was one year ago. Radio signals take just as long.','Move the Moon into alignment. Real orbits are tilted, so most months neither shadow reaches the other body.','This simplified Sun-like system highlights a possible range for liquid surface water. Atmosphere and climate matter too. A planet here may be lifeless.','A simplified view of gravitational lensing. Light from behind the black hole can curve around it and reach the observer along different paths.']
export function lab(i:number,id:string,open:(id:string)=>void){
 const area=document.querySelector<HTMLElement>('#experiment')!
 const labels=['Zoom','Diameter','Epoch','Orbital radius in AU','Destination','Moon offset','Distance in AU','Bending strength']
 const names=['Voyager · 3.7 m dish','Moon · 3,475 km','Earth · 12,742 km','Jupiter · 139,822 km','Sun · 1.39 million km','Sagittarius A* · ~24 million km horizon','Milky Way · ~100,000 light-years']
 const sizes=[.57,6.54,7.11,8.15,9.14,10.38,20.98]
 const dates=['First seconds · hot plasma','First minutes · light nuclei','380,000 years · first free light','First few hundred million years · stars ignite','First billion years · young galaxies','9.2 billion years · Solar System forms','13.8 billion years · today']
 const travel=['Moon · 1.3 seconds','Sun · 8 min 20 s','Neptune · about 4 light-hours from the Sun','Proxima Centauri · 4.25 years','Andromeda · 2.5 million years']
 area.innerHTML='<p>'+hints[i]+'</p><svg viewBox="0 0 680 330" aria-label="'+labs[i]+' diagram"></svg><output></output><label>'+labels[i]+'<input type="range" min="'+[1,0,0,.25,0,-80,.25,0][i]+'" max="'+[10,6,6,4,4,80,2.5,1][i]+'" step="'+[.1,1,1,.05,1,1,.01,.01][i]+'" value="'+[1,2,6,1,1,0,1,.68][i]+'"></label><div class="row">'+(i===0?'<label><input type="checkbox" checked> Paths</label><label><input type="checkbox" checked> Labels</label><label><input type="checkbox"> Relative distance</label>':i===3?'<label>Solar masses<input type="range" min=".2" max="4" step=".1" value="1"></label>':i===5?'<label><input type="checkbox"> Lunar eclipse</label>':'')+'<button class="pill">Pause</button></div>'
 if(i===0){
 const select=document.createElement('select')
 select.setAttribute('aria-label','Inspect a world')
 select.innerHTML='<option value="">Inspect a world</option>'+Object.keys(planets).map(k=>'<option value="'+k+'">'+k[0].toUpperCase()+k.slice(1)+'</option>').join('')
 select.onchange=()=>{if(select.value)open(select.value)}
 area.querySelector('.row')!.prepend(select)
 }
 const svg=area.querySelector('svg')!,out=area.querySelector('output')!,inputs=area.querySelectorAll('input'),btn=area.querySelector('button')!
 let t=0,angle=0,drag=0,run=!matchMedia('(prefers-reduced-motion: reduce)').matches,prior=0
 const toggle=()=>btn.textContent=run?'Pause':'Play'
 toggle();btn.onclick=()=>{run=!run;toggle()}
 svg.onpointerdown=e=>{drag=e.clientX;svg.setPointerCapture(e.pointerId)}
 svg.onpointermove=e=>{if(drag){angle+=(e.clientX-drag)*.01;drag=e.clientX}}
 svg.onlostpointercapture=()=>drag=0
 let targets:[number,number,string][]=[]
 svg.onclick=e=>{const b=svg.getBoundingClientRect();for(const [x,y,key] of targets)if(Math.hypot(x-(e.clientX-b.left)*680/b.width,y-(e.clientY-b.top)*330/b.height)<19){open(key);break}}
 function frame(now:number){
 if(!svg.isConnected||!area.closest('dialog[open]'))return
 requestAnimationFrame(frame)
 if(now-prior<32)return
 if(run)t+=Math.min(.07,(now-prior)/1000)
 prior=now
 let s='',result='',v=+inputs[0].value
 const dot=(x:number,y:number,r:number,c='#96d2ff')=>s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
 const path=(d:string,c='#96caff',fill='none')=>s+='<path d="'+d+'" stroke="'+c+'" fill="'+fill+'"/>'
 const txt=(x:number,y:number,label:string)=>s+='<text x="'+x+'" y="'+y+'" fill="white" font-size="'+(innerWidth<700?22:15)+'">'+label+'</text>'
 const sun=(x:number,r=26)=>dot(x,165,r,'#ffbf68')
 if(i===0){
 targets=[];sun(340,14)
 Object.entries(planets).filter(([key])=>key!=='moon'&&key!=='sun').sort((a,b)=>a[1].au-b[1].au).forEach(([key,p],j)=>{
 const a=angle+j*2.4+t*50/p.days,r=(inputs[3].checked?p.au*10:38+j*37)*v,x=340+r*Math.cos(a),y=165+.46*r*Math.sin(a)
 if(inputs[1].checked)s+='<ellipse cx="340" cy="165" rx="'+r+'" ry="'+r*.46+'" stroke="#abc4e650" fill="none"/>'
 targets.push([x,y,key]);dot(x,y,key===id?10:Math.max(4,Math.log10(p.km)*1.6),['#aaa','#ebb777','#70baff','#ec8062','#deaf81','#eacc9c','#89ffff','#5678ff'][j])
 if(inputs[2].checked)txt(Math.min(x+9,603),y-8,key)
 })
 result=(planets[id]?.au?id+' · '+planets[id].au.toFixed(2)+' AU · ':'')+'About 8 Earth days per second · schematic orbits'
 }else if(i===1){
 for(let n=0;n<23;n++){path('M'+(30+n*28)+' 240v12');if(n%3===0)txt(24+n*28,276,'10^'+n)}
 const x=30+sizes[v]*28;path('M'+x+' 158V240');dot(x,134,23+Math.sin(t)*2);result=names[v]
 }else if(i===2){
 for(let n=1;n<240;n++)dot(340+Math.sin(n*13)*((n*17)%330)*(.21+v*.13),165+Math.cos(n*8)*((n*37)%155)*(.21+v*.13),1+Math.sin(n+t)*.65,v<3?'#ffbc68':'#bce2ff')
 result=dates[v]
 }else if(i===3){
 const m=+inputs[1].value,r=42+v*27,a=t*Math.sqrt(m/v**3)
 dot(340,165,r,'#67b8ff20');sun(340,15*Math.sqrt(m));dot(340+r*Math.cos(a),165+r*Math.sin(a),9)
 result=v+' AU · '+m+' solar masses · '+(29.78*Math.sqrt(m/v)).toFixed(1)+' km/s'
 }else if(i===4){
 sun(64);dot(610,165,14);path('M90 165H596');dot(90+t*130%506,165,6,'white');result=travel[v]
 }else if(i===5){
 const lunar=inputs[1].checked,x=lunar?340:510,b=lunar?510:340
 sun(95,54);dot(x,165,27);dot(b,165+v,13,'#bbb')
 path(lunar?'M340 138L650 156V174L340 192Z':'M340 '+(152+v)+'L570 '+(165+v*2)+'L340 '+(178+v)+'Z','#131f33','#000b')
 result=Math.abs(v)<(lunar?35:21)?(lunar?'Lunar':'Solar')+' eclipse alignment':'Shadows miss'
 }else if(i===6){
 dot(340,165,142,'#459c8b66');dot(340,165,84,'#08111e');sun(340);dot(340+v*90*Math.cos(t*.4),165+v*90*Math.sin(t*.4),10)
 result=v+' AU · '+(v<.94?'Hot side':v>1.58?'Cold side':'Inside the illustrative zone')
 }else{
 for(const d of [-1,1]){path('M60 165Q340 '+(165+d*310*v)+' 620 165');let f=t*.28%1;dot(60+560*f,165+d*620*v*f*(1-f),4)}
 dot(340,165,36+v*44,'#fcb978');dot(340,165,35+v*44,'black');txt(33,196,'Source');txt(582,196,'Observer');result='Light paths · schematic'
 }
 svg.innerHTML=s;out.textContent=result
 }
 requestAnimationFrame(frame)
}



