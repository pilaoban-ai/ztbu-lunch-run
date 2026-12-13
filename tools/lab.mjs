import * as T from '../vendor/three.module.js'
import {connect} from '../src/shared/connect.mjs'
import {mount} from '../src/ui/index.mjs'
import {sample,cases} from '../src/shared/fixtures.mjs'
const el=id=>document.getElementById(id)
const onlyUI=new URLSearchParams(location.search).has('ui')
const scene=new T.Scene()
const camera=new T.PerspectiveCamera(61,16/9,.1,100)
camera.position.set(0,1.65,0)
camera.lookAt(0,1.45,-9)
let renderer,api
if(!onlyUI){
  try{
    renderer=new T.WebGLRenderer({antialias:true})
    el('stage').prepend(renderer.domElement)
    const resize=()=>renderer.setSize(el('stage').clientWidth,el('stage').clientHeight,false)
    resize()
    new ResizeObserver(resize).observe(el('stage'))
    scene.background=new T.Color(0xa9d6f3)
    scene.fog=new T.Fog(0xd2e8f3,15,62)
    const sun=new T.DirectionalLight(0xffdfae,2.3)
    sun.position.set(-4,8,5)
    scene.add(new T.HemisphereLight(0xfff8ec,0xaca598,2),sun)
    function box(x,y,z,w,h,d,color){
      const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color}))
      mesh.position.set(x,y,z);scene.add(mesh)
    }
    box(0,-.13,-28,120,.2,96,0x83a576)
    box(0,-.05,-28,8,.1,70,0xb2b5b0)
    for(const side of [-1,1]){
      box(4.1*side,.06,-28,.2,.12,70,0xf6edcf)
      for(let j=0;j<5;j++){
        box(side*11,3,-5-j*10,7,6,8,0xad6854)
        for (const y of [1.7,4.3])box(side*7.45,y,-5-j*10,.16,1.3,7,0x465f72)
      }
    }
    api=connect(T,scene,el('hud'))
    for(const [id,x,z] of [['blue',-1.35,-5.2],['red',1.5,-6],['bike',1,-4],['crowd',-.9,-9],['pair',1,-9],['lamp',4.4,-5.8],['tree',-4.6,-6.9],['cone',-2.3,-4.5]]){
      api.slots[id].position.set(x,0,z)
    }
  }catch(err){el('error').textContent='场景加载失败，可点下方「仅看界面」。'+err.message;throw err}
}else api=mount({THREE:T,hud:el('hud')})
let key='run',started=performance.now(),last=started,fresh=true
function select(id) {
  started=performance.now()
  fresh=true;key=id
  for(const button of el('cases').children)button.setAttribute('aria-pressed',String(button.dataset.id===id))
  el('status').textContent='样例 '+key+'  /  '+(onlyUI?'仅界面':'Three.js r'+T.REVISION)
}
for(const [id,title] of Object.entries(cases)){
  const button=document.createElement('button');button.textContent=title;button.dataset.id=id
  button.onclick=()=>{api.unlock?.();select(id)}
  el('cases').append(button)
}
select(key)
function frame(now){
  const f=sample(key)
  if(!fresh)f.cues=[]
  fresh=false
  f.dt=f.paused?0:Math.min(.08,Math.max(0,(now-last)/1000))
  last=now
  if(api.slots){
    for(const id of ['bike','pair','crowd'])api.slots[id].visible=f.event===id
  }
  Object.freeze(f.cues);Object.freeze(f.blue);Object.freeze(f.red)
  api.update(Object.freeze(f))
  if(renderer)renderer.render(scene,camera)
  el('stage').dataset.sample=key
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
addEventListener('pagehide',()=>api.dispose(),{once:true})
