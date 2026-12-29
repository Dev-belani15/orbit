import * as T from 'three'

// Positions are normalized to the size of each encounter. These are illustrations.
export function phenomena(scene:T.Scene,stars:T.Texture){
 const shader=new T.ShaderMaterial({
 uniforms:{time:{value:0},bg:{value:stars},alpha:{value:1}},transparent:true,depthWrite:false,
 vertexShader:`varying vec2 coord;void main(){coord=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 coord;uniform sampler2D bg;uniform float time,alpha;
 void main(){
 vec2 p=mat2(.96,-.28,.28,.96)*coord;
 float r=length(p),phi=atan(p.y,p.x);
 vec2 bent=p*(1.-.094/max(.001,r*r));
 vec3 sky=texture2D(bg,vec2(.57,.43)+bent*.22).rgb*3.;
 float plane=length(p*vec2(1.,5.7));
 float arc=mix(plane,r,.97*smoothstep(-.08,.10,p.y));
 float dist=arc-.32;
 float noise=texture2D(bg,vec2(fract(phi*.32+time*.03),fract(dist*1.6+.2))).r;
 float streak=.78+.11*sin(dist*280.+sin(phi*5.+time*2.))+noise*1.9;
 float ring=exp(-abs(dist)*10.)*streak+exp(-abs(dist)*76.);
 ring*=smoothstep(-.024,.005,dist)*(1.-.75*p.x);
 ring+=.87*exp(-abs(r-.286)*104.);
 vec3 col=sky*smoothstep(.276,.32,r)+vec3(1.,.57,.26)*ring+vec3(.45,.6,.85)*pow(ring,3.)*.26;
 gl_FragColor=vec4(col,alpha*(1.-smoothstep(.65,1.,r)));}`
 })
 const hole=new T.Mesh(new T.PlaneGeometry(2,2),shader)
 scene.add(hole)
 const dust=new T.Group();scene.add(dust)
 const count=4600,coords=new Float32Array(count*3),colors=new Float32Array(count*3)
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.BufferAttribute(coords,3));geom.setAttribute('color',new T.BufferAttribute(colors,3))
 const mat=new T.PointsMaterial({size:1.9,transparent:true,vertexColors:true,blending:T.AdditiveBlending,depthWrite:false})
 const points=new T.Points(geom,mat);points.frustumCulled=false;dust.add(points)
 let previous=''
 function assemble(id:string){
 let seed=123456
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const nodes=Array.from({length:45},()=>new T.Vector3(rnd()*1.5-.75,rnd()*1.3-.65,rnd()-.5))
 const neighbors=nodes.map(n=>[...nodes].sort((a,b)=>n.distanceTo(a)-n.distanceTo(b)).slice(1,5))
 for(let i=0;i<count;i++){
 const a=rnd()*Math.PI*2,u=rnd()*2-1,r=.6+rnd()*.31,s=Math.sqrt(1-u*u)
 let pos=new T.Vector3(r*s*Math.cos(a),r*u,r*s*Math.sin(a))
 if(id==='cosmic-web'){
 const j=i%nodes.length
 pos=nodes[j].clone().lerp(neighbors[j][i%4],rnd()).addScalar((rnd()-.5)*rnd()*.08)
 }else if(id==='asteroid-belt')pos.set(Math.cos(a)*r,(rnd()-.5)*.08,Math.sin(a)*r)
 else if(id==='big-bang')pos.multiplyScalar(rnd()**.48)
 pos.toArray(coords,i*3)
 const b=rnd()**3
 colors.set(id==='big-bang'?[b,b*.47,b*.16]:[b*.62,b*.8,b],3*i)
 }
 geom.attributes.position.needsUpdate=true;geom.attributes.color.needsUpdate=true
 }
 const trails=new Float32Array(800*6),lines=new T.BufferGeometry()
 lines.setAttribute('position',new T.BufferAttribute(trails,3))
 const streaks=new T.LineSegments(lines,new T.LineBasicMaterial({transparent:true,color:0xbadeff,depthWrite:false}))
 streaks.frustumCulled=false;scene.add(streaks)
 return {
 start(p:number,w:number,h:number){
 hole.visible=dust.visible=false
 const intensity=Math.sin(Math.PI*p)**6
 streaks.visible=intensity>.005
 if(!streaks.visible)return
 streaks.material.opacity=intensity*.46
 for(let i=0;i<800;i++){
 const d=(i*.48297+p*.72)%1,r=d*d*w*.82,dx=Math.cos(i*13.52),dy=Math.sin(i*13.52)
 const length=r*(1+intensity*.08)
 trails.set([dx*r,dy*r,950,dx*length,dy*length,950],i*6)
 }
 lines.attributes.position.needsUpdate=true
 },
 draw(id:string,x:number,y:number,r:number,alpha:number,time:number){
 if(id==='black-hole'){
 hole.visible=true;hole.position.set(x,y,0);hole.scale.setScalar(r)
 shader.uniforms.time.value=time;shader.uniforms.alpha.value=alpha
 return true
 }
 if(!['asteroid-belt','cosmic-web','big-bang','oort-cloud'].includes(id))return false
 if(previous!==id){assemble(id);previous=id}
 dust.visible=true;mat.opacity=alpha
 dust.position.set(x,y,0);dust.rotation.set(.36,time*.027,.19);dust.scale.setScalar(r)
 return true
 }
 }
}

