import * as T from './three.module.min.js'
import {studioCat} from './cat.js'
import {bass} from './bass.js'
import {gamingChair} from './chair.js'
import {sim} from './sim.js'
import {randomSequence,painting,skyline,muse,gameCover,monitor} from './art.js'
import {put,box,group,cyl,ring,line,art,lit,glow,light,sphere,shadow,batch,steel,ink,ivory,pink,wood} from './kit.js'

const rand=randomSequence(701)
const mauve=0xa099c5,blue=0x525775,edge=0xf5e5d0,hot=lit(0xff76ba),ice=lit(0x7cffff),bulb=lit(0xffefae)
function plant(root,x,y,z,size,hanging=false){
  const g=group(root,x,y,z)
  g.scale.setScalar(size)
  cyl(g,0,.19,0,.23,.38,ivory,.175,12)
  cyl(g,0,.33,0,.244,.07,0xf8a5a5)
  cyl(g,0,.39,0,.206,.012,ink)
  const greens=[0x6fb9a0,0x428c82,0x93d1ac,0x93bc83,0x438675]
  for(let i=0;i<12;i++){
    const leaf=group(g,0,.38,0,i*2.4)
    const len=.33+rand()*.45
    sphere(leaf,0,len*.46,0,.11,len*.53,.048,greens[i%5])
    leaf.rotation.order='YXZ';leaf.rotation.x=.18+rand()*1.15
  }
  if(hanging)for(let j=-1;j<=1;j++){
    const x=j*.13,l=.73-Math.abs(j)*.46
    line(g,[[x,.42,0],[x,.44,.34],[x,.1,.45],[x,-l,.45]],.014,greens[2])
    for(let i=0;i<l*8;i++)
      sphere(g,x+(-1)**i*.07,.34-i*.15,.48,.078,.106,.043,greens[i%5]).rotation.z=(-1)**i*.6
  }
  shadow(g,0,0,0,.83,.77)
}
function books(g,x,y,z,count){
  const covers=[0xf89486,0xb39ee7,0x585992,0xffbb67,0x4389b8,0xffe9d1,0x603d64]
  for(let i=0;i<count;i++){
    let h=.34+rand()*.24,w=.065+rand()*.07
    box(g,x+w/2,y+h/2,z,w,h,.32,covers[i%7])
    box(g,x+w/2,y+h*.76,z+.161,w*.79,.022,.005,ivory)
    x+=w+.008
  }
}
function shelf(g,x,y,width){
  box(g,x,y,.28,width,.11,.57,wood,.025)
  for(let k of [-1,1])box(g,x+k*(width/2-.28),y-.2,.11,.08,.32,.2,blue)
}
function shell(scene,left,right){
  // The walls have separate coordinate systems, both facing local +Z.
  box(scene,0,-.26,0,9.35,.48,8.55,0xe6c6a2,.105)
  box(scene,0,-.34,0,9.37,.042,8.57,0xffefd9,.02)
  box(scene,0,-.46,0,9.19,.14,8.4,0xb9a493,.06)
  for(let i=0;i<20;i++){
    let x=-4.6
    while(x<4.6){
      const width=Math.min(4.6-x,2.1+rand()*2.1)
      box(scene,x+width/2,-.035,(i-9.5)*.42,width-.006,.07,.414,[0xf1ceab,0xf4d5b8,0xf1ccac,0xf5d3b5,0xefcba6][~~(rand()*5)])
      x+=width
    }
  }
  for(const [g,w,color] of [[left,8.2,0xfff6ee],[right,9,0xe3f2ff]]){
    box(g,.0,2.46,-.105,w+.16,4.94,.21,color)
    box(g,0,4.96,-.11,w+.4,.11,.34,edge,.025)
    box(g,0,.11,.036,w,.22,.09,edge)
    const end=(w/2+.05)*(g===left?-1:1)
    box(g,end,2.46,-.1,.14,4.95,.33,edge,.025)
  }
  box(scene,-4.5,2.47,-4.1,.33,5,.33,edge,.03)
  box(scene,-4.59,4.96,-4.195,.353,.11,.364,edge,.025)
  // Diffuse shadows under the base and soft daylight through the window panes.
  const shade=art(scene,0,-.57,0,12,11,(c)=>{
    c.filter='blur(24px)'
    c.fillStyle='#674f5347'
    c.fillRect(72,65,456,420)
  },600,550,true)
  shade.material.depthWrite=false
  const daylight=art(scene,-.04,.002,1.01,6.6,5.6,(c)=>{
    c.filter='blur(9px)'
    c.transform(1,0,.34,1,42,65)
    c.fillStyle='#fffcd04f'
    for(const [x,width] of [[0,95],[104,228],[341,95]]){
      c.fillRect(x,0,width,290)
      c.fillRect(x,303,width,65)
    }
  },660,560,true)
  daylight.material.depthWrite=false
  const win=group(right,-.69,3.11,.08)
  box(win,0,0,0,4.64,2.77,.16,ivory,.04)
  const sky=art(win,0,0,.085,4.38,2.54,skyline,1120,650)
  for(let x of [-1.21,1.21])box(win,x,0,.13,.084,2.63,.085,ivory)
  box(win,0,.71,.13,4.46,.076,.085,ivory)
  box(win,0,-1.42,.057,4.98,.14,.51,wood,.025)
  plant(win,-1.93,-1.35,.13,.78)
  books(win,1.22,-1.35,.1,5)
  const daySky=sky.material.map
  let nightSky
  return night=>{
    daylight.visible=!night
    if(night)nightSky??=painting(1120,650,(c,w,h)=>skyline(c,w,h,true))
    sky.material.map=night?nightSky:daySky
  }
}
function display(g,games){
  box(g,0,.03,0,.78,.06,.43,ink,.026)
  box(g,0,.38,-.09,.13,.76,.12,steel)
  box(g,0,.836,0,1.99,1.22,.125,ink,.046)
  art(g,0,.844,.065,1.89,1.087,monitor(games),548,315)
  box(g,.84,.257,.066,.078,.016,.012,ice)
  shadow(g,0,0,.06,1.94,1)
}
function computer(left,item){
  const desk=group(left,1.08,0,0)
  box(desk,0,1.13,.855,5.48,.15,1.53,wood,.05)
  for(let k of [-1,1]){
    const g=group(desk,k*2.22,0,.81)
    box(g,0,.53,0,.81,1.06,1.24,0xb2aaab,.04)
    for(let i=0;i<3;i++){
      box(g,0,.2+i*.33,.63,.76,.3,.035,ivory)
      box(g,0,.27+i*.33,.665,.29,.04,.035,0xaa825d)
    }
    shadow(g,0,0,0,1.65,2.6)
  }
  const top=group(desk,0,1.21,0)
  display(item('games',top,-1.168,0,.571,.041),true)
  display(item('research',top,.923,0,.64,-.19),false)
  box(top,0,.009,1.17,2.54,.018,.73,0xaaa4c5)
  const keyboard=group(top,-.125,.06,1.205)
  box(keyboard,0,0,0,1.35,.067,.45,ink,.03)
  for(let row=0;row<5;row++)for(let i=0;i<15;i++)
    box(keyboard,(i-7)*.087,.05,(row-2)*.081,.076,.032,.07,i===0||i===14?pink:(row===4?0xb9a0db:ivory))
  sphere(top,.92,.082,1.19,.118,.071,.18,ivory)
  const pad=item('tablet',top,-1.807,.045,1.175,-.09)
  box(pad,0,0,0,1.04,.06,.66,ink,.025)
  box(pad,.057,.034,0,.826,.011,.55,steel)
  for(let i=-2;i<=2;i++)box(pad,-.43,.04,i*.09,.068,.023,.045,0x958cae)
  line(pad,[[-.21,.074,.15],[.36,.074,-.11]],.024,ivory)
  const mug=group(top,1.529,0,1.255)
  cyl(mug,0,.151,0,.149,.302,0xffbaa5,.121)
  cyl(mug,0,.304,0,.132,.006,0x431c34)
  ring(mug,.156,.168,0,.077,.021,0xffbaa5)
  shadow(mug,0,0,0,.534,.544)
  const tower=item('about',top,2.296,0,.714)
  box(tower,0,.66,0,.695,1.32,1.1,ivory,.054)
  box(tower,0,.66,.553,.586,1.2,.02,blue)
  for(let i of [-1,1]){
    ring(tower,0,.649+i*.283,.586,.201,.027,i===1?hot:ice)
    for(let j=0;j<6;j++){
      const blade=group(tower,0,.649+i*.283,.574)
      blade.rotation.z=j*1.047
      sphere(blade,.09,0,0,.094,.04,.01,mauve).rotation.z=-.33
    }
    glow(tower,0,.65+i*.283,.606,.87,i===1?0xff46b9:0x4cabff,.44)
  }
  box(tower,.354,.67,0,.014,1.13,.93,0xb3bbd0)
  box(tower,.365,.72,0,.015,.933,.025,ice)
  // Desk lamp
  const lamp=group(top,-2.52,0,.369)
  cyl(lamp,0,.046,0,.24,.09,ink)
  line(lamp,[[0,0,0],[0,.84,0],[.15,1.04,.07],[.36,1.05,.21]],.034,ink)
  cyl(lamp,.36,.945,.21,.126,.24,lit(0xff9855),.257)
  cyl(lamp,.36,.818,.21,.254,.028,bulb)
  glow(lamp,.36,.783,.381,1.25,0xffab41,.35)
  gamingChair(left)
  return light(lamp,.33,.61,.21,0xffbb6b,.46,2.4)
}
function piano(g){
  box(g,0,.983,0,3.67,.255,.899,ink,.046)
  box(g,0,1.143,-.236,3.66,.127,.413,blue,.026)
  for(let i=0;i<42;i++){
    const x=(i-20.5)*.082
    box(g,x,1.135,.198,.078,.062,.469,ivory)
    if(i<41&&![2,6].includes(i%7))box(g,x+.041,1.191,.102,.047,.07,.271,ink)
  }
  box(g,0,1.216,-.177,.32,.016,.135,ice)
  for(let i=0;i<8;i++)cyl(g,-1.26+i*.108,1.213,-.176,.031,.027,i===1?pink:steel)
  for(let s of [-1,1]){
    box(g,s*1.63,.458,0,.131,.911,.68,ink)
    box(g,s*1.63,.057,0,.196,.114,.86,blue)
  }
  box(g,0,.347,-.183,3.19,.253,.11,blue)
  for(let i=-1;i<=1;i++)box(g,i*.129,.082,.06,.084,.068,.26,0xedb586)
  shadow(g,0,0,0,5.11,1.944)
  box(g,0,.584,1.107,1.43,.21,.638,0x75667e,.096)
  for(let s of [-1,1])for(let t of [-1,1])box(g,s*.562,.258,1.107+t*.217,.09,.52,.09,ink)
  shadow(g,0,0,1.107,2.316,1.278)
}

// A small original cyberpunk collectible on a display plinth
function figure(g){
  // Keep the light band below the top of the plinth to avoid coplanar caps.
  cyl(g,0,.047,0,.262,.094,ink,.262,48)
  cyl(g,0,.064,0,.266,.022,ice,.266,48)
  for(let s of [-1,1]){
    box(g,s*.107,.23,0,.142,.29,.146,blue,.05).rotation.z=s*.12
    box(g,s*.111,.143,.041,.16,.118,.231,ink,.046)
    box(g,s*.216,.434,0,.098,.275,.131,steel,.044).rotation.z=s*.32
  }
  box(g,0,.451,0,.332,.305,.21,steel,.074)
  box(g,0,.37,0,.34,.07,.23,ink)
  sphere(g,0,.81,-.019,.302,.31,.28,0x362567)
  sphere(g,0,.781,.083,.252,.251,.235,0xffb8a1)
  for(let s of [-1,1]){
    sphere(g,s*.245,.751,.114,.073,.25,.12,0x56378e)
    sphere(g,s*.11,.99,.21,.163,.089,.091,0x6048a1).rotation.z=s*.34
  }
  box(g,0,.816,.291,.452,.108,.074,ink,.03)
  box(g,0,.815,.331,.358,.025,.01,ice)
}
function decor(left,right,item){
  const poster=item('muse',left,-2.809,2.967,.04)
  box(poster,0,0,0,1.72,2.42,.081,ink)
  art(poster,0,0,.043,1.602,2.3,muse,440,634)
  shelf(left,1.45,3.29,4.54)
  plant(left,3.384,3.35,.336,.93,true)
  books(left,1.838,3.35,.271,9)
  figure(item('figure',left,1.172,3.345,.298,-.22))
  for(let i=0;i<4;i++)box(left,.366,3.396+i*.092,.264,.53,.086,.355,[pink,ivory,steel,0xe48675][i])
  plant(left,-.47,3.35,.386,.82)
  // Pixel heart wall tile
  const heart=['01100110','11111111','11111111','01111110','00111100','00011000']
  for(let j=0;j<heart.length;j++)for(let i=0;i<8;i++)if(heart[j][i]==='1')
    box(left,-1.36+i*.12,4.091-j*.12,.111,.122,.122,.071,i===1&&j===1?ivory:0xf67288)
  shelf(right,3.144,3.039,2.335)
  const cases=item('kojima',right,2.764,3.1,.292)
  for(const s of [-1,1]){
    const cover=group(cases,.351*s,.475,0,-s*.108)
    box(cover,0,0,0,.67,.911,.118,ink,.023)
    art(cover,0,0,.061,.615,.86,gameCover(s<0?'DEATH STRANDING':'METAL GEAR',s<0),215,300)
  }
  plant(right,3.934,3.1,.335,.84,true)
  // Framed chequered flag and racing number
  const race=group(right,2.963,1.933,.064)
  box(race,0,0,0,1.912,1.121,.093,ink)
  art(race,0,0,.051,1.801,1.01,(c,w,h)=>{
    c.fillStyle='#321952';c.fillRect(0,0,w,h)
    for(let i=0;i<16;i++)for(let j=0;j<9;j++){
      c.fillStyle=(i+j)%2?'#929bb7':'#f1f0f1';c.fillRect(30*i,30*j,30,30)
    }
    c.transform(1,0,-.28,1,60,0)
    c.fillStyle='#f46b73';c.fillRect(125,0,180,h)
    c.fillRect(324,0,20,h)
    c.font='italic 900 184px Arial';c.fillStyle='#ffede1';c.fillText('07',106,203)
  },480,270)
}
function amp(left){
  const g=group(left,-3.337,0,3.425,-.876)
  box(g,0,.422,0,1.02,.825,.53,ink,.066)
  box(g,0,.398,.271,.933,.691,.025,0x28213a)
  for(let i=-10;i<=10;i++)box(g,i*.042,.36,.289,.014,.539,.012,steel)
  for(let j=0;j<12;j++)box(g,0,.112+j*.046,.291,.903,.013,.012,steel)
  box(g,0,.702,.279,.894,.102,.037,0xc48565)
  for(let j=0;j<5;j++)cyl(g,-.121+j*.109,.707,.316,.037,.049,ink).rotation.x=Math.PI/2
  sphere(g,-.294,.706,.31,.027,.027,.021,hot)
  line(g,[[-.18,.826,0],[-.14,.898,0],[.14,.898,0],[.18,.826,0]],.026,ink)
  shadow(g,0,0,0,1.96,1.25)
  line(g,[[-.388,.706,.325],[-.51,.612,.449],[-.67,.106,.358],[-.737,.025,.07],[-.88,.025,-1.82],[-1.248,.025,-2.15]],.019,ink)
}
export function buildRoom(scene) {
  const objects={}
  function item(key,g,...args){
    const obj=group(g,...args)
    obj.userData.key=key
    objects[key]=obj
    return obj
  }
  const left=group(scene,-4.5,0,0,Math.PI/2),right=group(scene,0,0,-4.1)
  const setSky=shell(scene,left,right)
  const deskLamp=computer(left,item)
  decor(left,right,item)
  piano(item('piano',right,-.519,0,.796))
  const guitar=item('bass',left,-2.468,.013,1.03,-.61)
  const rig=item('sim',scene,2.947,.018,-1.538,.376)
  shadow(left,-2.468,0,1.03,1.839,1.32)
  shadow(scene,2.89,0,-1.538,3.325,4.65)
  amp(left)
  plant(left,-3.643,0,.572,1.28)
  studioCat(item('cat',scene,2.58,0,2.14,.704))
  for(const obj of Object.values(objects))batch(obj)
  batch(scene)
  guitar.scale.setScalar(1.14);guitar.add(bass());rig.add(sim())
  const ambient=put(scene,new T.HemisphereLight(0xf6faff,0xffe7de,2.025),0,1,0)
  const sun=put(scene,new T.DirectionalLight(0xfff5df,1.72),4,8,5)
  sun.castShadow=true
  Object.assign(sun.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:.1,far:26})
  sun.shadow.mapSize.set(2048,2048)
  sun.shadow.normalBias=.018;sun.shadow.bias=-.00025
  // Keep the same meshes, shadow map and camera when switching time of day.
  const nightLights=group(scene)
  nightLights.visible=false
  light(nightLights,-.8,2.85,-3.05,0x477aff,7,5.5)
  light(nightLights,-2.91,1.69,2.56,0x9d91ff,1.52,3.36)
  light(nightLights,-3.92,3.83,1,0xff5286,1.03,2.15)
  light(nightLights,-3.34,1.93,.15,0xff5bb1,1.75,3.6)
  light(nightLights,-3.34,1.93,-2.14,0x53bcff,1.9,3.2)
  light(nightLights,2.78,1.4,-1.97,0xff567e,1.65,3.65)
  light(nightLights,3,1.97,2.35,0xff99b3,2.1,3.1)
  function setLighting(night){
    setSky(night)
    ambient.color.set(night?0x998ee0:0xf6faff)
    ambient.groundColor.set(night?0x9275ce:0xffe7de)
    ambient.intensity=night ? .91 : 2.025
    sun.color.set(night?0xababfa:0xfff5df)
    sun.intensity=night ? .8 : 1.72
    nightLights.visible=night
    deskLamp.intensity=night?1.56:.46
  }
  return {objects,setLighting}
}
