import {labels,content,collection} from './content.js'
import {initMusic,play,toggleMusic,muteMusic} from './audio.js'
import {followDaylight} from './daylight.js'
const $=selector=>document.querySelector(selector)
const icons={
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  moon:'M21 14A9.4 9.4 0 0 1 10 3a9.3 9.3 0 1 0 11 11Z',
  locate:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  room:'M12 2 2.8 7.1v9.8L12 22l9.2-5.1V7.1L12 2Zm0 20V12L3 7m9 5 9-5M7.5 4.6l9 4.9',
  games:'M8 6h8c3 0 4.1 1.4 5.1 6.3s.7 6.6-1.4 6.6c-1.6 0-3.1-2.1-4.7-3.4H9c-1.6 1.3-3.1 3.4-4.7 3.4-2.1 0-2.4-1.7-1.4-6.6S5 6 8 6Zm-2 5h4M8 9v4m7-1h.2m2-2h.2',
  research:'M1 9 12 4l11 5-11 5L1 9Zm4 2v5q7 6 14 0v-5m3-1v6',
  about:'M16 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4.5 21a7.5 7 0 0 1 15 0',
  mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0V9Zm7-3v4',
  plus:'M4 12h16M12 4v16',minus:'M4 12h16',close:'M5 5l14 14M5 19 19 5',
  reset:'M8 3H4v4m12-4h4v4M8 21H4v-4m12 4h4v-4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z'
}
document.querySelectorAll('[data-icon]').forEach(el=>{
  el.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[el.dataset.icon]}"/></svg>`
})
const cn=navigator.language.startsWith('zh')
let sound=initMusic(),view
let dark,night,manual=false,usingLocation=false
const label=k=>labels[k][Number(cn)]
const dialog=$('dialog')
function translate(){
  document.documentElement.lang=cn?'zh-CN':'en'
  document.querySelectorAll('[data-label]').forEach(el=>el.textContent=label(el.dataset.label))
  $('#theme').setAttribute('aria-label',cn?'深色模式':'Dark mode')
  for(const k of ['minus','plus','reset','close']){
    const button=$('#'+k)
    button.setAttribute('aria-label',label(k))
    button.title=label(k)
  }
  $('#sound span').textContent=label(sound?'on':'sound')
  $('#sound').setAttribute('aria-pressed',sound)
  $('#sound').setAttribute('aria-label',label(sound?'on':'sound'))
  for(const pin of document.querySelectorAll('.flat .pin')){
    pin.title=label(pin.dataset.object)
    pin.setAttribute('aria-label',pin.title)
  }
  $('aside span:last-child').textContent=label(matchMedia('(pointer:coarse)').matches?'touch':'help')
  view?.translate()
}
translate()
const locate=$('#locate')
locate.hidden=!navigator.geolocation
function applyTheme(next){
  const changed=next!==dark
  dark=next
  const theme=dark?'dark':'light'
  document.documentElement.dataset.theme=theme
  $('meta[name="theme-color"]').content=dark?'#100f22':'#fafafc'
  $('#theme').setAttribute('aria-checked',dark)
  const action=dark?(cn?'切换到浅色模式':'Switch to light mode'):(cn?'切换到深色模式':'Switch to dark mode')
  $('#theme').title=manual?action:(cn?'自动 · ':'Auto · ')+action
  locate.setAttribute('aria-pressed',usingLocation&&!manual)
  locate.title=usingLocation&&!manual
    ?(cn?'按设备时区估算日出日落':'Estimate sunrise and sunset from my time zone')
    :(cn?'按我的位置跟随日出日落':'Use my location for sunrise and sunset')
  locate.setAttribute('aria-label',locate.title)
  if(changed)view?.setDark(dark)
}
const daylight=followDaylight((isNight,located)=>{
  if(night===isNight&&usingLocation===located)return
  night=isNight
  usingLocation=located
  if(dark===night)manual=false
  if(!manual)applyTheme(night)
})
$('#theme').onclick=()=>{
  const next=!dark
  manual=next!==night
  applyTheme(next)
}
let noticeTimer
function locationNotice(message){
  const status=$('#location-status')
  status.textContent=message
  clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>status.textContent='',3200)
}
locate.onclick=()=>{
  if(usingLocation&&!manual){
    daylight.useTimeZone()
    locationNotice(cn?'已按设备时区估算日出日落':'Using your time zone for sunrise and sunset')
    return
  }
  manual=false
  applyTheme(night)
  daylight.locate(ok=>{
    if(!manual)locationNotice(ok
      ?(cn?'已按当前位置跟随日出日落':'Following sunrise and sunset at your location')
      :(cn?'无法获取位置，已按设备时区估算':'Location unavailable. Using your time zone.'))
  })
}
$('#sound').onclick=()=>{sound=toggleMusic();translate()}
function highlight(key){
  document.querySelectorAll('nav button').forEach(el=>el.classList.toggle('active',el.dataset.open===key))
}
function setupGallery(){
  const thumbs=[...dialog.querySelectorAll('.thumbs button')]
  const full=$('.full-art')
  let current=0, touchStart
  function select(index){
    current=(index+thumbs.length)%thumbs.length
    const image=thumbs[current].querySelector('img')
    full.href=image.src
    full.firstElementChild.src=image.src
    full.firstElementChild.alt=image.alt
    thumbs.forEach((button,i)=>button.setAttribute('aria-pressed',i===current))
    $('.gallery output').textContent=(current+1)+' / '+thumbs.length
  }
  thumbs.forEach((button,i)=>button.onclick=()=>select(i))
  dialog.querySelectorAll('[data-slide]').forEach(button=>{
    button.onclick=()=>select(current+Number(button.dataset.slide))
  })
  dialog.onkeydown=e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return
    e.preventDefault()
    select(current+(e.key==='ArrowLeft'?-1:1))
  }
  full.ontouchstart=e=>{touchStart=e.touches.length===1?e.touches[0]:null}
  full.ontouchend=e=>{
    if(!touchStart)return
    const dx=e.changedTouches[0].clientX-touchStart.clientX
    const dy=e.changedTouches[0].clientY-touchStart.clientY
    if(Math.abs(dx)>Math.max(36,Math.abs(dy))){
      e.preventDefault()
      select(current+(dx>0?-1:1))
    }
  }
  select(0)
}
function open(key,mode){
  if(key==='room'){view?.reset();return}
  const sectionKey=key==='geist'?'games':key
  highlight(sectionKey in collection||sectionKey==='tablet'?'room':sectionKey)
  dialog.onkeydown=null
  const recording=['bass','piano','muse'].includes(key)&&mode!=='inspect'
  const inspect=key in collection&&!recording
  $('section').innerHTML=content(key,cn,recording)
  muteMusic(recording)
  dialog.classList.toggle('concert',recording)
  dialog.classList.toggle('detail',inspect)
  dialog.dataset.key=key
  if(dialog.querySelector('.gallery'))setupGallery()
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
  if(inspect){
    if(view?.inspect){
      view.inspect(key,$('#display'))
      $('#display').dataset.hint=label('inspect')
    }else $('#display').classList.add('flat-display')
  }
}
document.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>open(el.dataset.open))
dialog.onclose=()=>{
  if(dialog.open)return
  // Hiding a dialog alone would leave its cross-origin video playing.
  dialog.querySelector('iframe')?.remove()
  if(location.hash==='#geist'||location.hash==='#games')history.replaceState(null,'',location.pathname+location.search)
  muteMusic(false)
  highlight('room')
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{
  const local=e.target.closest('a[href="#geist"],a[href="#games"]')
  if(local&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){
    e.preventDefault()
    history.replaceState(null,'',local.hash)
    open(routes[local.hash])
    dialog.querySelector('a[href^="#"]').focus({preventScroll:true})
    return
  }
  if(e.target===dialog){
    const {left,right,bottom,top}=dialog.getBoundingClientRect()
    if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)dialog.close()
  }
  if(e.target.dataset.music)open(dialog.dataset.key,e.target.dataset.music)
  if(e.target.dataset.note)play(e.target.dataset.note)
  if(e.target.dataset.step){
    const keys=Object.keys(collection)
    open(keys[(keys.indexOf(dialog.dataset.key)+Number(e.target.dataset.step)+keys.length)%keys.length],'inspect')
  }
}
const routes={'#geist':'geist','#games':'games','#about-me':'about','#-educations':'research','#-publications':'research','#-creative-work':'games'}
function followHash(){
  if(routes[location.hash])open(routes[location.hash])
  else if(location.hash==='#-honors-and-awards')location.replace('profile.html'+location.hash)
  else if(!location.hash&&dialog.open)dialog.close()
}
window.addEventListener('hashchange',followHash)
followHash()
try{
  const {initView}=await import('./view.js')
  view=initView(open,label)
  view.setDark(dark)
}catch(error){
  console.warn('Static room view',error)
  document.body.classList.add('flat')
  $('#pins').replaceChildren()
  // Percentage positions on the static render for browsers without WebGL.
  const positions={bass:[20,55],piano:[63,49],tablet:[31,51],games:[32,42],
    research:[42,36],figure:[36,23],muse:[14,37],sim:[77,63],kojima:[82,37],cat:[56,72]}
  for(const [key,[x,y]] of Object.entries(positions)){
    const b=document.createElement('button')
    b.className='pin';b.dataset.object=key
    b.style.left=x+'%';b.style.top=y+'%'
    b.onclick=()=>open(key);$('#pins').append(b)
  }
  translate()
}
