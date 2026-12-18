// Artwork for screens, prints and scenery. All sizes are in texture pixels.
import * as T from './three.module.min.js';

export function painting(w,h,draw) {
  const canvas = document.createElement('canvas')
  canvas.width=w; canvas.height=h
  const c=canvas.getContext('2d')
  draw(c,w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=4
  return map
}
export function randomSequence(seed) {
  return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
}
function gradient(c,h,...colors){
  const g=c.createLinearGradient(0,0,0,h)
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
  c.fillStyle=g;c.fillRect(0,0,c.canvas.width,h)
}
function disc(c,x,y,r,color) {
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function star(c,x,y,r,color){
  c.fillStyle=color;c.beginPath()
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,d=i%2?r*.27:r
    c.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d*1.25)
  }
  c.closePath();c.fill()
}
export function skyline(c,w,h,night=false){
  const rand=randomSequence(342)
  const walls=night?['#69488e','#393477','#1e2358']:['#b0cde4','#8aafcf','#6a8fba']
  const windows=night?['#ffbe92','#fe92bd','#aaa5ff','#90d8ff']:['#fbe9cb','#e7ebfc','#b3cbe9','#c1f2ff']
  if(night){
    gradient(c,h,'#111846','#443c98','#c373ba','#ff9f85')
    const stars=randomSequence(423)
    for(let i=0;i<110;i++)star(c,stars()*w,stars()*h*.54,stars()*4+1,'#fff7dd')
    c.shadowColor='#ffe6ab';c.shadowBlur=38
    disc(c,715,221,55,'#fff7dc');c.shadowBlur=0
  }else{
    gradient(c,h,'#83c8f3','#c2e8ff','#ffefd6','#ffe9cf')
    c.shadowColor='#fff5c3';c.shadowBlur=40
    disc(c,715,221,54,'#fffad5');c.shadowBlur=0
    for(const [x,y,r] of [[70,188,56],[420,92,36],[503,275,44],[953,150,48],[1080,290,33]]){
      for(const [dx,dy,size] of [[-1,0,.63],[0,-.26,1],[.9,0,.72],[1.68,.16,.45]])
        disc(c,x+dx*r,y+dy*r,size*r,'#fffdfa')
      c.fillStyle='#fffdfa'
      c.fillRect(x-r,y,r*2.7,r*.58)
    }
  }
  for(let layer=0;layer<3;layer++){
    for(let x=-10;x<w;){
      let width=22+~~(rand()*44)+layer*12
      let y=~~(h*(.58+.12*layer)+rand()*140-95)
      if(x>265&&x<360&&layer===1)y=155
      c.fillStyle=walls[layer];c.fillRect(x,y,width,h-y)
      c.fillRect(x+6,y-10,width*.46,10)
      if(rand()<.32){
        c.fillRect(x+11,y-60,3,54)
        disc(c,x+12,y-60,3,'#ff7fa1')
      }
      c.fillStyle='#47598845';c.fillRect(x,y,width*.29,h-y)
      for(let u=x+6;u<x+width-5;u+=11)for(let v=y+11;v<h;v+=15) {
        if(rand()>.47)continue
        c.fillStyle=windows[~~(rand()*4)]
        c.fillRect(u,v,6,8)
      }
      x+=width+~~(rand()*8)
    }
  }
}
export function monitor(games) {
  return (c,w,h)=>{
    const rand=randomSequence(344)
    gradient(c,h,...(games?['#6552b4','#a96ed6','#ff99af']:['#24508c','#3187bb','#6de6f5']))
    for(let i=0;i<80;i++)star(c,rand()*w,rand()*h,rand()*6+1,'#fff9')
    for(let l=0;l<2;l++){
      c.fillStyle=games?['#632592','#321265'][l]:['#145593','#102962'][l]
      for(let x=0;x<w;x+=10){
        let y=125+l*44+Math.min(x,w-x)*.62+Math.sin(x*.04+l)*20+rand()*12
        c.fillRect(x,y,10,h)
      }
    }
    c.fillStyle='#fff';c.strokeStyle='#fff';c.lineWidth=9
    c.shadowColor=games?'#ff95ff':'#90f9ff';c.shadowBlur=15
    if (games) {
      c.beginPath()
      c.moveTo(242,116);c.bezierCurveTo(215,150,194,149,207,97)
      c.lineTo(214,70);c.quadraticCurveTo(220,43,255,55)
      c.lineTo(293,55);c.quadraticCurveTo(328,43,334,70)
      c.lineTo(342,97);c.bezierCurveTo(355,149,333,150,306,116)
      c.closePath();c.fill();c.shadowBlur=0
      c.fillStyle='#8327bf';c.fillRect(229,80,33,10);c.fillRect(240,69,11,33)
      disc(c,303,93,7,'#8327bf');disc(c,318,78,7,'#8327bf')
    }else {
      for(let i=0;i<3;i++){c.beginPath();c.ellipse(w/2,88,62,24,i*Math.PI/3,0,2*Math.PI);c.stroke()}
      disc(c,w/2,88,9,'#fff')
    }
    c.fillStyle='#fff';c.textAlign='center';c.font='bold 74px Arial'
    c.fillText(games?'GAMES':'RESEARCH',w/2,238)
    for(let i=0;i<h;i+=6){c.fillStyle='#140d410e';c.fillRect(0,i,w,2)}
  }
}
export function muse(c,w,h) {
  gradient(c,h,'#130f33','#2e2061','#d73889','#ff8755')
  c.textAlign='center';c.fillStyle='#fff6da';c.font='900 116px Arial';c.fillText('MUSE',w/2,146,366)
  for(const y of [46,162]) c.fillRect(37,y,367,11)
  c.font='bold 18px monospace';c.fillText('S I M U L A T I O N   T H E O R Y',w/2,212)
  disc(c,w/2,395,129,'#ffaa53')
  for(let i=0;i<12;i++){
    c.fillStyle='#ec5371';c.fillRect(65,335+i*16,308,i*1.2)
  }
  for(let i=0;i<3;i++){
    c.strokeStyle=['#fa68ef','#986bff','#27cffa'][i];c.lineWidth=4
    c.fillStyle=['#692485','#35175f','#150f39'][i]
    c.beginPath();c.moveTo(0,h)
    for(let x=0;x<=w+10;x+=22)c.lineTo(x,425+i*57+Math.sin(x*.047+i)*22-Math.abs(x-220)*.42+Math.cos(x*4)*22)
    c.lineTo(w,h);c.fill();c.stroke()
  }
  c.fillStyle='#fff';c.font='bold 17px monospace';c.fillText('W O R L D   T O U R',220,598)
}
export function gameCover(title,light) {
  return (c,w,h)=>{
    gradient(c,h,...(light?['#bcd9f1','#e5e0df','#313041']:['#1a2041','#596275','#15152b']))
    c.fillStyle=light?'#212238':'#fff';c.textAlign='center'
    c.font='bold 28px Arial';c.fillText(title,w/2,57,w-18)
    const r=randomSequence(light?3:17)
    for(let i=0;i<30;i++){
      c.fillStyle='#14142d';c.fillRect(r()*w,180+r()*60,30,110)
      c.fillRect(r()*w,90+r()*90,1,185)
    }
    c.fillStyle='#ffab55';c.fillRect(24,h-25,w-48,5)
  }
}
