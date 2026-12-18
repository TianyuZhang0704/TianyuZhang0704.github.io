let context, loop, music
let enabled=false, muted=false
function start(){
  if(!context){
    const Audio=window.AudioContext||window.webkitAudioContext
    if(!Audio)return false
    try{context=new Audio()}catch{return false}
    context.onstatechange=startMusic
  }
  if(context.state!=='running')context.resume().catch(()=>{})
  return true
}
// Autoplay may be blocked until a gesture, or interrupted when a tab sleeps.
function unlock(event){
  if(enabled&&context.state!=='running'&&!event.target.closest?.('#sound'))start()
}
export function initMusic(){
  for(const type of ['pointerup','touchend','click','keydown'])document.addEventListener(type,unlock)
  enabled=start()
  if(enabled)startMusic()
  return enabled
}
function tone(bus,frequency,length,volume,delay=0){
  const t=context.currentTime+delay
  const wave=context.createOscillator(), gain=context.createGain()
  wave.frequency.value=frequency
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(volume,t+.016)
  gain.gain.exponentialRampToValueAtTime(.0001,t+length)
  wave.connect(gain).connect(bus)
  wave.start(t);wave.stop(t+length)
}
export function play(note){
  if(!start())return
  const f={E1:41.2,A1:55,D2:73.42,G2:98,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25}[note]
  for(let k=1;k<6;k++)tone(context.destination,f*k,2/k**.5,.19/k)
}
// Leave the background track's on/off preference unchanged during a recording.
export function muteMusic(value){
  muted=value
  if(loop)music.gain.setTargetAtTime(muted?0:1,context.currentTime,.04)
}
export function toggleMusic(){
  if(!enabled)return initMusic()
  enabled=false
  if(loop){
    clearInterval(loop);loop=null
    music.gain.setTargetAtTime(0,context.currentTime,.06)
  }
  return false
}
function startMusic(){
  if(!enabled||loop||context.state!=='running')return
  music=context.createGain()
  music.gain.value=muted?0:1
  music.connect(context.destination)
  const chords=[[146.83,220,261.63,349.23],[130.81,196,246.94,329.63],[110,164.81,220,261.63],[98,146.83,196,293.66]]
  let i=0
  const bar=()=>{
    if(context.state!=='running')return
    const chord=chords[i++%4]
    chord.forEach((f,j)=>tone(music,f,5,.041,j*.23))
    for(const [j,n] of [2,3,1,2].entries())tone(music,chord[n]*2,1.85,.022,1.42+j*.48)
  }
  bar();loop=setInterval(bar,3800)
}
