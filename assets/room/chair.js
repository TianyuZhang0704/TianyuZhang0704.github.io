import * as T from './three.module.min.js'
import {box, cyl, group, line, put, shadow} from './kit.js'

const black=0x111216, leather=0x202126, fabric=0x303138, trim=0x545760

function backrest(seat){
  const back=group(seat,0,.675,-.38)
  back.rotation.x=-.126

  // Taper the waist and flare out the shoulder wings around two open belt slots.
  const side=[[.33,0],[.405,.078],[.39,.46],[.513,.765],[.511,.879],
    [.337,1.041],[.275,1.265],[.216,1.321],[.115,1.343]]
  const outline=new T.Shape(side.concat(side.slice().reverse().map(([x,y])=>[-x,y]))
    .map(([x,y])=>new T.Vector2(x,y)))
  for(const s of [-1,1]){
    const slot=new T.Path()
    slot.moveTo(s*.043,.893)
    slot.lineTo(s*.211,.865)
    slot.quadraticCurveTo(s*.308,.85,s*.301,.934)
    slot.lineTo(s*.263,1.038)
    slot.quadraticCurveTo(s*.253,1.077,s*.196,1.074)
    slot.lineTo(s*.042,1.044)
    slot.closePath()
    outline.holes.push(slot)
    const lip=slot.getPoints(5).map(p=>[p.x,p.y,-.087])
    line(back,lip,.018,trim)
  }
  const shell=new T.ExtrudeGeometry(outline,{depth:.105,bevelSize:.029,
    bevelThickness:.034,bevelSegments:3,curveSegments:5})
  put(back,new T.Mesh(shell,new T.MeshLambertMaterial({color:leather})),0,0,-.052)
  for(const s of [-1,1]){
    // Side bolsters on the front, stitched panels on the back.
    box(back,s*.38,.383,.102,.147,.68,.218,black,.071).rotation.z=-s*.075
    box(back,s*.423,.805,.09,.198,.293,.246,leather,.075).rotation.z=s*.5
    line(back,[[s*.304,.06,-.088],[s*.267,.405,-.088],
      [s*.399,.824,-.088],[s*.306,1.001,-.088]],.012,trim)
    line(back,[[s*.239,.075,-.087],[s*.196,.472,-.087],
      [s*.237,.743,-.087],[s*.079,.82,-.087]],.009,black)
  }
  box(back,0,.432,.109,.588,.707,.16,fabric,.073)
  box(back,0,.236,.194,.615,.259,.161,black,.078)
  box(back,0,1.2,.096,.517,.25,.201,black,.089)
  // Small embroidered chevron on the back of the headrest.
  for(const s of [-1,1])
    box(back,s*.049,1.199,-.091,.113,.032,.012,0xbbbfc6).rotation.z=s*.447
}

export function gamingChair(left){
  const seat=group(left,.385,0,2.675,Math.PI-.45)
  shadow(seat,0,0,0,2.38,2.15)
  cyl(seat,0,.266,0,.098,.218,black,.137)
  cyl(seat,0,.452,0,.069,.216,trim)
  for(let i=0;i<5;i++){
    const leg=group(seat,0,0,0,i*2*Math.PI/5)
    box(leg,0,.194,.308,.089,.075,.62,leather,.025).rotation.x=.114
    cyl(leg,0,.122,.572,.037,.082,trim)
    for(const s of [-1,1])
      cyl(leg,s*.04,.074,.572,.074,.058,black,.074,14).rotation.z=Math.PI/2
  }
  box(seat,0,.554,0,.69,.126,.705,black,.042)
  box(seat,0,.674,0,1.006,.192,.995,leather,.086)
  box(seat,0,.735,.076,.72,.112,.837,fabric,.054)
  for(const s of [-1,1]){
    box(seat,s*.438,.77,.055,.156,.165,.816,black,.073).rotation.x=.087
    box(seat,s*.46,.579,.064,.333,.073,.141,black,.025)
    box(seat,s*.585,.843,.064,.085,.516,.124,leather,.026)
    box(seat,s*.585,1.107,.104,.167,.103,.535,black,.046)
  }
  backrest(seat)
}
