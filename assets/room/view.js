import * as T from './three.module.min.js'
import { buildRoom } from './room.js'

// Anchors relative to the model, so they stay attached as the camera moves.
const anchors={
  games:[-.72,1.325,.09],research:[.73,1.325,.09],
  muse:[.68,.99,.05],figure:[.39,.92,.16],kojima:[-.52,.91,.07],
  tablet:[-.43,.14,-.16],piano:[.735,1.21,-.16],bass:[-.197,1.38,0],
  sim:[.89,1.67,-1.21],cat:[.73,.95,.1]
}
const clamp=T.MathUtils.clamp
export function initView(open,label){
  const canvas=document.querySelector('#world')
  const stage=canvas.parentElement, hint=document.querySelector('#hint')
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  renderer.shadowMap.needsUpdate=true
  const scene=new T.Scene()
  const {objects,setLighting}=buildRoom(scene)
  const camera=new T.OrthographicCamera(-1,1,1,-1,.1,70)
  const pins={}
  for(const key in anchors){
    const pin=document.createElement('button')
    pin.className='pin';pin.dataset.object=key
    pins[key]=pin
    document.querySelector('#pins').append(pin)
  }
  function translate(){
    for(const key in pins)pins[key].setAttribute('aria-label',label(key))
  }
  translate()
  let yaw,tilt,zoom,dx,dy,frame
  function reset(){yaw=.824;tilt=.41;zoom=1;dx=dy=0;requestDraw()}
  function draw(){
    frame=null
    const w=innerWidth,h=innerHeight
    const narrow=w<760
    const base=Math.min(w/(narrow?13.1:13.73),Math.max(h*.62,h-(narrow?188:151))/10.06)
    const scale=base*zoom
    camera.left=(-w/2-dx)/scale;camera.right=camera.left+w/scale
    camera.top=(h/2+dy)/scale;camera.bottom=camera.top-h/scale
    const target=new T.Vector3(0,narrow?2.1-clamp(h/w-1.24,0,.98):1.666,0)
    camera.position.setFromSphericalCoords(24,Math.PI/2-tilt,yaw).add(target)
    camera.lookAt(target);camera.updateProjectionMatrix()
    renderer.render(scene,camera)
    for(const [key,pos] of Object.entries(anchors)){
      const p=objects[key].localToWorld(new T.Vector3(...pos)).project(camera)
      const pin=pins[key]
      const x=(1+p.x)*w/2,y=(1-p.y)*h/2
      pin.style.left=x+'px';pin.style.top=y+'px'
      pin.hidden=Math.abs(p.x)>1||Math.abs(p.y)>1
    }
  }
  function requestDraw(){frame??=requestAnimationFrame(draw)}
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio<1.5?1.45:devicePixelRatio,2))
    renderer.setSize(innerWidth,innerHeight,false)
    reset()
  }
  const ray=new T.Raycaster()
  // Fill the spaces between the wheel spokes and the narrow bass strings for touch.
  const pickables=Object.values(objects)
  function hitArea(key,x,y,z,w,h,d){
    const proxy=new T.Mesh(new T.BoxGeometry(w,h,d))
    proxy.userData.key=key
    proxy.matrixAutoUpdate=false
    proxy.matrixWorld.copy(objects[key].matrixWorld).multiply(new T.Matrix4().makeTranslation(x,y,z))
    pickables.push(proxy)
  }
  scene.updateMatrixWorld()
  hitArea('sim',0,.72,-.15,1.02,.93,.98)
  hitArea('bass',0,1.55,-.1,.24,1.52,.22)
  function pick({clientX,clientY,target}){
    if(target.dataset.object)return target.dataset.object
    ray.setFromCamera(new T.Vector2(clientX*2/innerWidth-1,1-clientY*2/innerHeight),camera)
    // Ignore decorative shadows and glows extending beyond the object.
    let o=ray.intersectObjects(pickables,true).find(hit=>hit.object.material.depthWrite)?.object
    while(o&&!o.userData.key)o=o.parent
    return o?.userData.key
  }
  function hover(key,x,y){
    canvas.style.cursor=key?'pointer':'grab'
    hint.hidden=!key
    if(!key)return
    hint.textContent=label(key)
    hint.style.left=clamp(x,hint.offsetWidth/2+8,innerWidth-hint.offsetWidth/2-8)+'px'
    hint.style.top=Math.max(50,y)+'px'
  }
  function changeZoom(next,x=innerWidth/2,y=innerHeight/2){
    const prev=zoom
    zoom=clamp(next,.8,2.7)
    dx=(dx+innerWidth/2-x)*zoom/prev+x-innerWidth/2
    dy=(dy+innerHeight/2-y)*zoom/prev+y-innerHeight/2
    constrain()
  }
  function constrain(){
    dx=clamp(dx,-innerWidth*(zoom-.8)*.45,innerWidth*(zoom-.8)*.45)
    dy=clamp(dy,-innerHeight*(zoom-.8)*.45,innerHeight*(zoom-.8)*.45)
    requestDraw()
  }
  document.querySelector('#plus').onclick=()=>changeZoom(zoom*1.23)
  document.querySelector('#minus').onclick=()=>changeZoom(zoom/1.23)
  document.querySelector('#reset').onclick=reset
  stage.addEventListener('wheel',e=>{
    e.preventDefault();hover()
    changeZoom(zoom*Math.exp(clamp(-e.deltaY*.0013,-.24,.24)),e.clientX,e.clientY)
  },{passive:false})
  const pointers=new Map()
  let down,dragged
  const span=()=>{
    const [a,b]=pointers.values()
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)
  }
  stage.onpointerdown=e=>{
    if(e.button!==0)return
    hover()
    pointers.set(e.pointerId,e)
    if(pointers.size===1){down=e;dragged=false}
    else dragged=true
    stage.setPointerCapture(e.pointerId)
  }
  stage.onpointermove=e=>{
    const last=pointers.get(e.pointerId)
    if(!last){
      if(e.pointerType!=='touch')hover(pick(e),e.clientX,e.clientY)
      return
    }
    const x=e.clientX-last.clientX,y=e.clientY-last.clientY
    const distance=pointers.size===2?span():0
    pointers.set(e.pointerId,e)
    if(Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>5)dragged=true
    if(!dragged)return
    canvas.style.cursor='grabbing'
    if(distance){
      const [a,b]=pointers.values()
      changeZoom(zoom*span()/distance,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2)
    }else if(zoom>1.15&&!e.shiftKey){
      dx+=x;dy+=y;constrain()
    }else{
      yaw=clamp(yaw-x*.005,.14,1.43)
      tilt=clamp(tilt+y*.004,.15,.91)
      requestDraw()
    }
  }
  stage.onpointerup=e=>{
    if(!pointers.delete(e.pointerId))return
    hover()
  }
  // Wait for click so a touch's synthesized click cannot hit the new dialog.
  stage.onclick=e=>{
    if(e.detail && dragged)return
    const key=pick(e.detail?down:e)
    if(key)open(key)
  }
  stage.onpointercancel=e=>{dragged=true;pointers.delete(e.pointerId)}
  stage.onpointerleave=()=>hover()
  window.addEventListener('resize',resize)
  canvas.addEventListener('webglcontextrestored',()=>{renderer.shadowMap.needsUpdate=true;requestDraw()})
  resize()
  function setDark(enabled){
    setLighting(enabled)
    requestDraw()
  }
  return {reset,translate,setDark,inspect:inspector(objects)}
}

// The second canvas is allocated only when a collectible is inspected.
function inspector(objects){
  let renderer
  return (key,element)=>{
    renderer??=new T.WebGLRenderer({alpha:true,antialias:true})
    const canvas=renderer.domElement
    element.prepend(canvas)
    const w=element.clientWidth,h=element.clientHeight
    renderer.setPixelRatio(Math.min(2,devicePixelRatio))
    renderer.setSize(w,h,false)
    const stage=new T.Scene()
    const model=objects[key].clone()
    model.position.set(0,0,0);model.rotation.set(0,0,0)
    const bounds=new T.Box3().setFromObject(model)
    model.position.sub(bounds.getCenter(new T.Vector3()))
    const pivot=new T.Group()
    pivot.add(model);stage.add(pivot)
    const size=bounds.getSize(new T.Vector3())
    const footprint=Math.hypot(size.x,size.z)
    const radius=Math.max(size.y+size.z*.43,footprint*h/w)*(key==='sim'?.62:.54)
    const camera=new T.OrthographicCamera(-radius*w/h,radius*w/h,radius,-radius,.01,30)
    camera.position.set(0,key==='sim'?9:3,10)
    camera.lookAt(0,0,0)
    const cat=key==='cat'
    stage.add(cat?new T.HemisphereLight(0xfffaf4,0xc4c9d6,1.98):new T.HemisphereLight(0xffefff,0xbbb0ff,2.28))
    const lamp=new T.DirectionalLight(0xffebdd,cat?1.54:2.04)
    lamp.position.set(4,6,7);stage.add(lamp)
    pivot.rotation.y=key==='sim'?-.88:key==='bass'||cat?-.1:.21
    function render(){renderer.render(stage,camera)}
    render()
    let x=0
    canvas.onpointerdown=e=>{x=e.clientX;canvas.setPointerCapture(e.pointerId)}
    canvas.onpointermove=e=>{
      if(!canvas.hasPointerCapture(e.pointerId))return
      pivot.rotation.y+=(e.clientX-x)*.014;x=e.clientX;render()
    }
  }
}
