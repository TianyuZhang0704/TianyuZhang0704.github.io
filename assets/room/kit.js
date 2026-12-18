import * as T from './three.module.min.js'
import { painting } from './art.js'

export const ink=0x343343, steel=0x666981, pink=0xff9bb8, wood=0xe3af80, ivory=0xfffbf7
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,16,12)
const paints=new Map()
export function lit(color){
  return new T.MeshBasicMaterial({color})
}
export function put(root,obj,x=0,y=0,z=0,rot=0){
  root.add(obj);obj.position.set(x,y,z);obj.rotation.y=rot
  return obj
}
export const group=(parent,...pos)=>put(parent,new T.Group(),...pos)
function mesh(root,geometry,color,x,y,z){
  if(!color.isMaterial&&!paints.has(color)) paints.set(color,new T.MeshLambertMaterial({color}))
  const m=new T.Mesh(geometry,color.isMaterial?color:paints.get(color))
  m.castShadow=m.receiveShadow=!m.material.isMeshBasicMaterial
  return put(root,m,x,y,z)
}
export function box(root,x,y,z,w,h,d,color,r=0){
  if(r){
    r=Math.min(w*.49,h*.49,d*.49,r)
    const a=w/2-r,b=h/2-r,s=new T.Shape()
    for(let i=0;i<4;i++)s.absarc((i===1||i===2)?-a:a,i>=2?-b:b,.0001,i*Math.PI/2,(i+1)*Math.PI/2)
    const g=new T.ExtrudeGeometry(s,{depth:d-r*2,bevelSegments:3,curveSegments:2,bevelSize:r,bevelThickness:r})
    g.center()
    return mesh(root,g,color,x,y,z)
  }
  const m=mesh(root,cube,color,x,y,z);m.scale.set(w,h,d);return m
}
export function sphere(root,x,y,z,w,h,d,color) {
  const m=mesh(root,ball,color,x,y,z);m.scale.set(w,h,d);return m
}
export function cyl(root,x,y,z,r,h,color,bottom=r,n=24){
  return mesh(root,new T.CylinderGeometry(r,bottom,h,n),color,x,y,z)
}
export function ring(root,x,y,z,r,t,color){
  return mesh(root,new T.TorusGeometry(r,t,8,36),color,x,y,z)
}
export function line(root,points,r,color){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  return mesh(root,new T.TubeGeometry(curve,Math.max(6,points.length*4),r,7),color,0,0,0)
}
export function art(root,x,y,z,w,h,draw,pw,ph,floor=false){
  const plane=mesh(root,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:painting(pw,ph,draw),transparent:true}),x,y,z)
  if(floor)plane.rotation.x=-Math.PI/2
  return plane
}
export function light(root,x,y,z,color,intensity,distance){
  return put(root,new T.PointLight(color,intensity,distance),x,y,z)
}
const soft=painting(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'white');g.addColorStop(.4,'#ffffff72');g.addColorStop(1,'#fff0')
  c.fillStyle=g;c.fillRect(0,0,128,128)
})
export function glow(root,x,y,z,size,color,opacity=.65){
  const o=put(root,new T.Sprite(new T.SpriteMaterial({map:soft,color,blending:T.AdditiveBlending,transparent:true,opacity,depthWrite:false})),x,y,z)
  o.scale.setScalar(size)
  return o
}
export function shadow(root,x,y,z,w,d){
  const m=mesh(root,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:soft,color:0x624d53,transparent:true,depthWrite:false,opacity:.54}),x,y+.005,z)
  m.rotation.x=-Math.PI/2
  return m
}

// Combine opaque, static primitives within one pickable object.
export function batch(root){
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert()
  const solids=[], colors=[], normals=[], positions=[]
  root.traverse(m=>{
    if(!m.material?.isMeshLambertMaterial || m.material.vertexColors || m.material.map) return
    const g=m.geometry, index=g.index
    const mat=inverse.clone().multiply(m.matrixWorld)
    const normal=new T.Matrix3().getNormalMatrix(mat)
    const v=new T.Vector3(), {r,g:green,b}=m.material.color
    for(let i=0;i<(index||g.attributes.position).count;i++){
      const j=index?index.getX(i):i
      v.fromBufferAttribute(g.attributes.position,j).applyMatrix4(mat)
      positions.push(v.x,v.y,v.z)
      v.fromBufferAttribute(g.attributes.normal,j).applyNormalMatrix(normal)
      normals.push(v.x,v.y,v.z)
      colors.push(r,green,b)
    }
    solids.push(m)
  })
  if(!solids.length)return
  for(const m of solids)m.removeFromParent()
  const geo=new T.BufferGeometry()
  for(const [attr,array] of Object.entries({position:positions,normal:normals,color:colors}))
    geo.setAttribute(attr,new T.Float32BufferAttribute(array,3))
  mesh(root,geo,new T.MeshLambertMaterial({vertexColors:true}),0,0,0)
}
