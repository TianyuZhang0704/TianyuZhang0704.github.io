// Short synthesized notes, with no audio or network request before a user gesture.
let context, loop, music
function start(){
  context??=new AudioContext()
  if(context.state==='suspended')context.resume()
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
  start()
  const f={E1:41.2,A1:55,D2:73.42,G2:98,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25}[note]
  for(let k=1;k<6;k++)tone(context.destination,f*k,2/k**.5,.19/k)
}
// Leave the background track's on/off preference unchanged during a recording.
export function muteMusic(muted){
  if(loop)music.gain.setTargetAtTime(muted?0:1,context.currentTime,.04)
}
export function toggleMusic(){
  if(loop){
    clearInterval(loop);loop=null
    music.gain.setTargetAtTime(0,context.currentTime,.06)
    return false
  }
  start()
  music=context.createGain()
  music.connect(context.destination)
  const chords=[[146.83,220,261.63,349.23],[130.81,196,246.94,329.63],[110,164.81,220,261.63],[98,146.83,196,293.66]]
  let i=0
  const bar=()=>{
    const chord=chords[i++%4]
    chord.forEach((f,j)=>tone(music,f,5,.041,j*.23))
    for(const [j,n] of [2,3,1,2].entries())tone(music,chord[n]*2,1.85,.022,1.42+j*.48)
  }
  bar();loop=setInterval(bar,3800)
  return true
}
