import '@fontsource-variable/inter/index.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './style.css'
import {createElement,ChevronLeft,ChevronRight,Maximize,Pause,Play,Menu,X,Plus,Minus,RotateCcw,Orbit} from 'lucide'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {chapters,journey,pad,last,first} from './journey'
import {entries,get,images} from './catalog'
import {planets} from './planets'
import {photos} from './photos'
import {labs,lab} from './labs'
import {state,render,globe} from './scene'
const $=(sel:string)=>document.querySelector<HTMLElement>(sel)!
const icon=(i:typeof Play)=>createElement(i,{width:'20',height:'20','stroke-width':'1.5'}).outerHTML
const dialog=document.querySelector('dialog')!
const copy=$('#copy'),marker=$('#marker')
let pos=0,target=0,current=-1,inspection='',zooming=false
const reset=()=> (gsap.killTweensOf(state),Object.assign(state,{zoom:1,angle:0,tilt:0,surface:false}))
history.scrollRestoration='manual'
document.body.style.height=(journey.length*100)+'vh'
gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.create({start:0,end:'max',onUpdate:self=>target=self.progress*last})
function go(i:number){
 closeAll()
 i=Math.max(0,Math.min(last,i))
 window.scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*i/last,behavior:state.paused?'instant':'smooth'})
}
const btn=(view:string,name:string,cls='')=>'<button class="'+cls+'" data-view="'+view+'">'+name+'</button>'
const link=(url:string,label:string)=>'<a target="_blank" rel="noopener" href="'+url+'">'+label+'</a>'
const buttons=(list:typeof entries)=>list.map(o=>btn('object/'+o.id,'<strong>'+o.name+'</strong><small>'+o.type+' · '+o.region+'</small>','entry')).join('')
const gallery=(list:typeof photos)=>'<div class="gallery">'+list.map(p=>btn('photo/'+p.id,'<img loading="lazy" src="'+p.src+'" alt="'+p.title+'"><span>'+p.title+'</span><small>'+p.credit+'</small>')).join('')+'</div>'
const historyStack:{view:string,scroll:number,query:string,type:string,zone:string}[]=[]
function closeAll(){
 dialog.close();dialog.innerHTML='';inspection='';historyStack.length=0;reset()
}
function back(){
 historyStack.pop()
 const prev=historyStack.pop()
 if(prev)show(prev.view,prev)
 else closeAll()
}
dialog.oncancel=e=>{e.preventDefault();back()}
function show(view:string,restore?:typeof historyStack[number]){
 const old=historyStack.at(-1)
 if(old&&!restore)old.scroll=dialog.scrollTop
 historyStack.push(restore||{view,scroll:0,query:'',type:'',zone:''})
 let [mode,id]=view.split('/'),html='',heading=''
 inspection='';reset()
 dialog.className=mode
 if(mode==='route'){
 heading='Journey chapters'
 html=chapters.map(([title,,desc],i)=>'<button class="entry" data-go="'+first(i)+'"><small>CHAPTER '+pad(i+1)+'</small><strong>'+title+'</strong>'+desc+'</button>').join('')
 }else if(mode==='menu'){
 heading='Explore ORBIT';html=['Journey','Cosmic Atlas','Exhibits','Photo Archive'].map((a,i)=>btn(['route','atlas','labs','photos','about'][i],a,'entry')).join('')
 }else if(mode==='atlas'){
 heading='Cosmic Atlas'
 html='<div class="filters"><input id="q" placeholder="Search worlds, missions and phenomena" aria-label="Search atlas">'+(['type','region'] as const).map(k=>'<select aria-label="'+k+'" id="'+k+'"><option value="">All '+k+'s</option>'+[...new Set(entries.map(e=>e[k]))].map(x=>'<option>'+x+'</option>').join('')+'</select>').join('')+'</div><div class="list"></div>'
 }else if(mode==='photos'){
 heading='Photo Archive';html=gallery(photos)
 }else if(mode==='photo'){
 const p=photos.find(x=>x.id===id)!
 heading=p.title
 html='<img class="large" src="'+p.src+'" alt="'+p.title+'"><p>'+p.caption+'</p><small>'+p.credit+' · '+link(p.url,'Original image')+'</small><div class="row">'+[-1,1].map((n,i)=>btn('photo/'+photos[(photos.indexOf(p)+n+photos.length)%photos.length].id,i?'Next image':'Previous image','pill')).join('')+'</div>'
 }else if(mode==='labs'){
 heading='Interactive exhibits'
 html='<div class="list">'+labs.map((x,i)=>btn('lab/'+i,x,'entry')).join('')+'</div>'
 }else if(mode==='lab'){
 const [num]=id.split('-')
 heading=labs[+num]
 html='<div id="experiment"></div>'
 }else if(mode==='object'){
 const e=get(id),p=planets[id],related=entries.filter(o=>o!==e&&(o.type===e.type||e.text.toLowerCase().split(/[^a-z-]+/).includes(o.name.toLowerCase())))
 inspection=e.art;heading=e.name
 html='<small>'+e.type+' · '+e.region+(e.art!==id?' · Related illustration':['alpha-centauri','trappist-1','cosmic-web','black-hole','big-bang','oort-cloud','asteroid-belt','makemake','haumea','eris'].includes(id)?' · Illustrative model':'')+'</small><div id="controls">'+[Minus,Plus,ChevronLeft,ChevronRight,RotateCcw].map((x,i)=>'<button aria-label="'+['Zoom out','Zoom in','Rotate left','Rotate right','Reset'][i]+'" data-control="'+i+'">'+icon(x)+'</button>').join('')+'</div>'+
 (id==='venus'?'<button class="pill" id="surface">Toggle cloud cover</button>':'')+
 e.text.split('\n').map(x=>'<p>'+x+'</p>').join('')+
 (p?'<dl>'+p.facts.map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'+btn('lab/0-'+id,'View orbits','pill'):'')+
 (images(id).length?'<h3>Photography</h3>'+gallery(images(id)):'')+
 '<p>'+link(e.url,'NASA Science')+(p?' · '+link(p.more,'Further reading'):'')+'</p><h3>Related destinations</h3>'+buttons((related.length?related:entries).slice(0,4))+
 '<div class="row">'+[-1,1].map((n,i)=>btn('object/'+entries[(entries.indexOf(e)+n+entries.length)%entries.length].id,i?'Next':'Previous','pill')).join('')+'</div><div class="drag" aria-hidden="true"></div>'
 }else{
 heading='About ORBIT'
 html='<p>Beyond the Blue is an independent interactive space atlas. Scroll, use the left and right keys, or choose a chapter on the flight path. Select a world to inspect it. Drag to rotate, or use the zoom and rotation controls.</p><p>Distances, sizes, rotation, illumination and travel times are compressed for storytelling. The star fields, black hole and orbital diagrams are illustrative. Some objects use a related photograph or a reconstructed surface.</p><p>Planetary and star maps by '+link('https://www.solarsystemscope.com/textures/','Solar System Scope / INOVE')+' under '+link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0')+'. Maps were resampled and lit digitally. Some colors and terrain are reconstructed. Additional maps by NASA VTAD and NASA/JPL-Caltech. Terrain on Eris, Haumea and Makemake is speculative.</p><p>Photography and artwork from NASA, ESA and their partners. Images are resized, converted and cropped. ESA/Hubble and ESA/Webb images are used under CC BY 4.0. Individual sources and credits appear in the archive. No agency endorsement is implied.</p>'+btn('photos','View credits','pill')
 }
 dialog.innerHTML='<div class="bar">'+(historyStack.length>1?'<button id="back">'+icon(ChevronLeft)+' Back</button>':'<span>ORBIT</span>')+btn('about','About & credits')+'<button aria-label="Close" id="close">'+icon(X)+'</button></div><article><h2 id="heading">'+heading+'</h2>'+html+'</article>'
 dialog.setAttribute('aria-labelledby','heading')
 if(!dialog.open)dialog.showModal()
 if(inspection&&!state.paused){
 state.zoom=.78
 gsap.to(state,{zoom:1,duration:.75,ease:'power2.out'})
 }
 
 if(mode==='atlas'){
 const record=historyStack.at(-1)!
 const q=$('#q') as HTMLInputElement,type=$('#type') as HTMLSelectElement,zone=$('#region') as HTMLSelectElement
 q.value=record.query;type.value=record.type;zone.value=record.zone
 function filter(){
 Object.assign(record,{query:q.value,type:type.value,zone:zone.value})
 $('.list').innerHTML=buttons(entries.filter(e=>(!type.value||type.value===e.type)&&(!zone.value||zone.value===e.region)&&(e.name+' '+e.id+' '+e.text).toLowerCase().includes(q.value.trim().toLowerCase())))||'<p>No matches. Try a wider search.</p>'
 }
 q.oninput=type.onchange=zone.onchange=filter;filter();q.focus()
 }
 if(mode==='lab')lab(+id.split('-')[0],id.split('-')[1],x=>show('object/'+x))
 if(inspection){
 if(!globe(inspection)&&!['trappist-1','alpha-centauri'].includes(inspection))$('#controls').querySelectorAll('button').forEach((b,i)=>b.hidden=i===2||i===3)
 const drag=$('.drag')
 drag.onpointerdown=e=>drag.setPointerCapture(e.pointerId)
 drag.onpointermove=e=>{if(drag.hasPointerCapture(e.pointerId)){state.angle+=e.movementX*.008;state.tilt+=e.movementY*.008}}
 }
 dialog.scrollTop=restore?.scroll||0
}
document.addEventListener('click',event=>{
 const b=(event.target as Element).closest('button')
 if(!b){
 if(!dialog.open&&event.target===document.body){
 const x=event.clientX/innerWidth,y=event.clientY/innerHeight
 if(innerWidth>=760?x>.52&&x<.94&&y>.21&&y<.83:y>(current?.15:.58)&&y<(current?.48:.92))show('object/'+journey[current].id)
 }
 return
 }
 const {view,control,go:dest}=b.dataset
 if(view)show(view)
 if(dest)go(+dest)
 if(control){
 if(+control===4)reset()
 else if(+control<2)state.zoom=Math.max(.45,Math.min(2,state.zoom+(control==='0'?-.2:.2)))
 else state.angle+=control==='2'?-.32:.32
 }
 switch(b.id){
 case 'back':back();break
 case 'close':closeAll();break
 case 'menu':case 'route':show(b.id);break
 case 'surface':state.surface=!state.surface;break
 case 'home':go(0);break
 case 'next':case 'scroll':go(current===last?0:current+1);break
 case 'prev':go(current-1);break
 case 'marker':show('object/'+journey[current].id);break
 case 'moon':show('object/moon');break
 case 'motion':state.paused=!state.paused;motion();break
 case 'full':if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen();break
 case 'skip':$('#intro').remove();break
 }
})
window.onkeydown=e=>{
 if(dialog.open)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(current+(e.key==='ArrowRight'?1:-1))}
}
window.onpointermove=e=>{state.x=e.clientX/innerWidth-.5;state.y=e.clientY/innerHeight-.5}
$('#rail').innerHTML=chapters.map(([name],i)=>'<button title="'+name+'" aria-label="'+name+'" data-go="'+first(i)+'"><span></span></button>').join('')
$('#prev').innerHTML=icon(ChevronLeft);$('#next').innerHTML=icon(ChevronRight)
$('#menu').innerHTML=icon(Menu);$('#full').innerHTML=icon(Maximize)
if(!document.fullscreenEnabled)$('#full').hidden=true
function motion(){
 const b=$('#motion'),name=state.paused?'Play motion':'Pause motion'
 b.title=name;b.setAttribute('aria-label',name);b.innerHTML=icon(state.paused?Play:Pause)
 document.body.classList.toggle('paused',state.paused)
}
motion()
function update(i:number){
 const s=journey[i],c=s.chapter
 current=i
 document.body.classList.toggle('landing',i===0)
 copy.innerHTML='<button class="eyebrow" data-view="route">Chapter '+pad(c+1)+' <b></b> '+chapters[c][0]+'</button><h1>'+(i?s.title:'Beyond<br>the <em>Blue</em>')+'</h1><p>'+s.text+'</p>'+(i===0||i===last?'<button class="cta" data-go="'+(i?0:1)+'">'+icon(i?RotateCcw:Play)+(i?'Restart journey':'Begin journey')+'</button>':btn('object/'+s.id,icon(Orbit)+' Explore '+get(s.id).name,'cta'))
 marker.innerHTML='<i></i><span>'+get(s.id).name+'</span>'+icon(Plus)
 ;($('#prev') as HTMLButtonElement).disabled=!i
 Array.from($('#rail').children).forEach((el,n)=>el.classList.toggle('current',n===c))
}
let settle=0,movingDown=true,previousY=0
window.addEventListener('scroll',()=>{
 movingDown=scrollY>previousY;previousY=scrollY
 clearTimeout(settle)
 settle=window.setTimeout(()=>{
 const diff=Math.abs(target-Math.round(target))
 if(!dialog.open&&diff>.22&&diff<.501)go(Math.floor(target)+(movingDown?1:0))
 },350)
})
let then=0
function animate(now:number){
 requestAnimationFrame(animate)
 const dt=Math.min(.05,(now-then)/1000);then=now
 pos+= (target-pos)*(state.paused?1:1-Math.exp(-dt*12))
 if(Math.abs(pos-target)<.001)pos=target
 const f=pos%1,progress=Math.floor(pos)+gsap.parseEase('power2.inOut')(f)
 const idx=Math.round(progress)
 if(current!==idx)update(idx)
 const a=Math.abs(idx-progress)
 copy.style.opacity=String(1-a*1.45)
 copy.style.transform='translateY('+((idx-pos)*54)+'px)'
 marker.style.opacity=String(Math.max(0,1-a*5))
 render(inspection?idx:progress,inspection,now)
}
update(0);requestAnimationFrame(animate)
setTimeout(()=>document.querySelector('#intro')?.remove(),1700)




