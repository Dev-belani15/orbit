import * as T from 'three'
import {phenomena} from './phenomena'
import {journey} from './journey'
const host=document.querySelector('#space')!
const globeNames='earth moon mercury venus sun mars jupiter saturn uranus neptune pluto ceres phobos deimos ariel io europa ganymede callisto titan enceladus oberon titania miranda umbriel triton charon haumea makemake eris'.split(' ')
export const globe=(id:string)=>globeNames.includes(id)
export const state={angle:0,tilt:0,zoom:1,paused:matchMedia('(prefers-reduced-motion: reduce)').matches,x:0,y:0,surface:false}
const camera=new T.OrthographicCamera(-1,1,1,-1,1,15000)
camera.position.z=6000
const scene=new T.Scene(), loader=new T.TextureLoader(), canvas=document.createElement('canvas')
const renderer=canvas.getContext('webgl2')?new T.WebGLRenderer({canvas,alpha:true,antialias:true}):null
host.append(canvas)
const textures=new Map<string,T.Texture>()
function tex(id:string){
 if(!textures.has(id)){
 const map=loader.load('/maps/'+id+(id==='rings'?'.png':'.jpg'))
 map.wrapS=T.RepeatWrapping
 textures.set(id,map)
 }
 return textures.get(id)!
}
const fx=renderer?phenomena(scene,tex('stars')):null
const sphere=new T.SphereGeometry(1,128,80)
let t=0,w=0,h=0
function model(id:string){
 const group=new T.Group()
 const mat=new T.ShaderMaterial({uniforms:{albedo:{value:tex(id)},night:{value:tex('night')},cloud:{value:tex('clouds')},time:{value:t},earth:{value:id==='earth'},sun:{value:id==='sun'},light:{value:new T.Vector3()}},
 vertexShader:`varying vec2 v;varying vec3 n;void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;varying vec3 n;uniform sampler2D albedo,night,cloud;uniform float time;uniform bool earth,sun;uniform vec3 light;
 void main(){vec3 N=normalize(n);float l=dot(N,normalize(light));float f=1.-max(0.,N.z);
 vec2 p=v;if(sun)p.x+=sin(v.y*90.+time*.3)*.003;
 vec3 c=texture2D(albedo,p).rgb;
 if(earth){
 float a=texture2D(cloud,v+vec2(.0004*time,0.)).r;
 vec3 day=mix(c*vec3(.87,1.13,1.34)+vec3(.008,.045,.09),vec3(1.13),min(1.,a*1.5));
 vec3 cities=texture2D(night,v).rgb;
 vec3 dark=vec3(.005,.016,.048)+day*vec3(.024,.055,.115)+pow(cities,vec3(1.45))*vec3(2.4,1.75,1.12);
 c=mix(dark,day*sqrt(max(0.,l+.15))*1.24,smoothstep(-.14,.18,l));
 c+=vec3(.09,.39,.86)*pow(f,3.)*clamp(l+.44,.08,1.)+vec3(.45,.8,1.)*pow(f,14.)*smoothstep(-.45,.25,l);
 }else if(sun)c=c*vec3(1.6,1.13,.68)+vec3(.19,.01,.0);
 else c=c*(.063+1.19*sqrt(max(0.,l+.055)))+vec3(.23,.31,.4)*pow(f,5.)*max(0.,l);
 gl_FragColor=vec4(c,1.);}`})
 const planet=new T.Mesh(sphere,mat)
 group.add(planet)
 if(id==='saturn'||id==='uranus'){
 const ring=new T.RingGeometry(1.19,2.3,240),pos=ring.attributes.position
 for(let i=0;i<pos.count;i++)ring.attributes.uv.setXY(i,(Math.hypot(pos.getX(i),pos.getY(i))-1.19)/1.11,.5)
 let map=tex('rings');map.colorSpace=T.SRGBColorSpace
 const r=new T.Mesh(ring,new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide,opacity:id==='saturn'?.94:.22}))
 r.rotation.x=-Math.PI/2;group.add(r)
 }
 scene.add(group)
 return {group,planet,mat}
}
const cache=new Map<string,ReturnType<typeof model>>()
function element(name:string){
 const el=document.createElement('div');el.className=name;host.append(el);return el
}
const slots=[0,1,2].map(()=>({img:element('art'),halo:element('halo'),flare:element('flare')}))
function draw(slot:number,id:string,x:number,y:number,r:number,k:number,hero=false){
 const {img,halo,flare}=slots[slot]
 const size='width:'+2*r+'px;height:'+2*r+'px;left:'+(x-r)+'px;top:'+(y-r)+'px;opacity:'+k+';'
 if(id==='alpha-centauri'||id==='trappist-1'){
 const triple=id==='alpha-centauri'
 img.className='art system'
 if(img.dataset.system!==id){
 img.dataset.system=id
 img.innerHTML=triple?'<i></i><i></i><i></i>':'<i class="red"></i>'+Array.from({length:7},(_,j)=>'<b style="width:'+(24+j*11)+'%;height:'+(6+j*4)+'%;--size:'+(4+j%3*3)+'px"></b>').join('')
 }
 img.style.cssText=size+'transform:rotate('+(-14+state.angle*40)+'deg)'
 img.querySelectorAll('b').forEach((el,j)=>{el.style.setProperty('--pos',String(Math.sin(t*1.6/(j+1)+j*3.8)));el.style.setProperty('--alt',String(Math.cos(t*1.6/(j+1)+j*3.8)))})
 return
 }
 if(img.dataset.system){img.innerHTML='';delete img.dataset.system}
 if(fx?.draw(id,x-w/2,h/2-y,r,k,t))return
 if(!globe(id)||!renderer){
 const alias:Record<string,string>={'comets':'comet','asteroid-belt':'bennu','supernova':'crab','cosmic-web':'deep-field','big-bang':'deep-field','oort-cloud':'comet','alpha-centauri':'sun','trappist-1':'solar-loops'}
 const name=alias[id]||id
 img.className='art '+(globe(id)?'round ':id==='black-hole'?'hole':'picture')
 img.style.cssText=size+(id==='black-hole'?'':'background-image:url(/'+(globe(id)?'maps/'+name+'.jpg':'photos/'+name+'.webp')+');background-position:'+(50+state.angle*13)+'% center')
 if(!globe(id))return
 }
 if(id==='earth'||id==='sun')halo.style.cssText=size+'border-radius:50%;box-shadow:0 0 '+r*.04+'px '+r*.004+'px '+(id==='earth'?'#53abff':'#ff9224')+',0 0 '+r*.22+'px '+(id==='earth'?'#277ff690':'#ff6a14')+';'
 if(hero)flare.style.cssText='left:'+(x-r*.62)+'px;top:'+(y-r*.7846)+'px;opacity:'+k
 if(!renderer)return
 if(!cache.has(id))cache.set(id,model(id))
 const {group,planet,mat}=cache.get(id)!
 group.visible=true
 group.position.set(x-w/2,h/2-y,slot*8)
 group.scale.setScalar(r)
 group.rotation.set((id==='saturn'?.34:id==='uranus'?.24:['ariel','triton','miranda','titania','oberon','umbriel'].includes(id)?-.72:.12)+state.tilt,0,id==='saturn'?.32:id==='uranus'?1.62:hero?-.18:.08,'ZXY')
 planet.rotation.y=(hero?-1.92:-1.05)+state.angle+t*(hero?.006:.024)
 if(id==='haumea')planet.scale.set(1.35,.68,1)
 mat.uniforms.light.value.set(-.72,.8,hero?-.64:.37)
 mat.uniforms.time.value=t
 if(id==='venus')mat.uniforms.albedo.value=tex(state.surface?'venus-surface':'venus')
 mat.transparent=false
 mat.uniformsNeedUpdate=true
}
let last=0
export function render(p:number,inspect:string,now:number){
 if(!state.paused)t+=Math.min(.05,(now-last)/1000)
 last=now
 if(w!==innerWidth||h!==innerHeight){
 w=innerWidth;h=innerHeight
 Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});camera.updateProjectionMatrix()
 renderer?.setPixelRatio(Math.min(devicePixelRatio,1.6,1900/w))
 renderer?.setSize(w,h)
 }
 fx?.start(state.paused||inspect?0:p,w,h)
 for(const obj of cache.values())obj.group.visible=false
 for(const s of slots)for(const el of Object.values(s))el.style.opacity='0'
 const mobile=w<760
 const dx=state.paused?0:state.x*7,dy=state.paused?0:state.y*7
 const show=(i:number,d:number,slot:number)=>{
 if(!inspect&&(i===23&&d<-.5||i===24&&d>.5))return
 const hero=i===0&&!inspect,id=inspect||journey[i].id
 const r=hero?(mobile?w*.735:Math.min(.425*w,.704*h)):Math.min(mobile?w*.32:w*.218,h*(mobile?.205:.358))*(id==='saturn'?.59:globe(id)?1:1.56)
 const x=w*(hero?(mobile?.78:.905):mobile?.5:inspect?.715:.697)+dx
 const y=h*(hero?(mobile?.565+r/h:.856):mobile?inspect?.305:.322:.51)+dy
 const k=1-Math.abs(d)
 const approach=i===1&&d>0&&!inspect
 const fromX=approach?w*(mobile?.83:.485):x+w*.46,fromY=approach?h*.207:y+h*.16
 const radius=approach?r*k+Math.min(w,h)*.029*d:r*(d>0?k:1-d*.86)
 draw(slot,id,x+(d<0?d*w*1.54:d*(fromX-x)),y+(d<0?-d*h*.14:d*(fromY-y)),radius*state.zoom,approach?1:k,hero)
 if(id==='saturn'&&renderer)cache.get(id)!.group.rotation.x+=d*1.4
 if(id==='asteroid-belt'&&renderer)draw(2,'ceres',x+d*w,y,r*.24,k)
 if(hero&&k===1)draw(2,'moon',w*(mobile?.83:.485)+d*w+dx*2,h*.207+dy*2,Math.min(w,h)*.029*k,k)
 }
 const i=Math.floor(p)
 show(i,i-p,0)
 if(!inspect&&p>i)show(i+1,i+1-p,1)
 renderer?.render(scene,camera)
 if(cache.size>7)for(const [key,v] of cache)if(!v.group.visible){
 scene.remove(v.group);v.mat.dispose();textures.get(key)?.dispose();textures.delete(key);cache.delete(key);break
 }
 const sky=document.getElementById('sky')!
 sky.style.transform='translate('+(-p*.95+dx*.08)+'%,'+dy*.3+'px) scale('+(1+Math.sin(p*Math.PI)**6*.2)+')'
}



