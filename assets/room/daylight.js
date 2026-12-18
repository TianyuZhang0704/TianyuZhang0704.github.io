import {zones} from './zones.js'

// Solar altitude at this instant avoids date-line, DST and polar-day special cases.
// https://aa.usno.navy.mil/faq/sun_approx
// https://gml.noaa.gov/grad/solcalc/solareqns.PDF
export function isNight(now,position){
  if(!position){
    const hour=now.getHours()
    return hour<6||hour>=18
  }
  const [latitude,longitude]=position
  const {sin,cos,asin,atan2,PI}=Math
  const rad=PI/180
  const days=(now.getTime()-Date.UTC(2000,0,1,12))/86400000
  const anomaly=(357.529+.98560028*days)*rad
  const mean=(280.459+.98564736*days)*rad
  const ecliptic=mean+(1.915*sin(anomaly)+.020*sin(2*anomaly))*rad
  const tilt=(23.439-.00000036*days)*rad
  const declination=asin(sin(tilt)*sin(ecliptic))
  const ascension=atan2(cos(tilt)*sin(ecliptic),cos(ecliptic))
  const hourAngle=2*PI*days+longitude*rad+mean-ascension
  const lat=latitude*rad
  const sinAltitude=sin(lat)*sin(declination)+cos(lat)*cos(declination)*cos(hourAngle)
  // The upper edge of the Sun appears when its center is about 0.833° below the horizon.
  return sinAltitude<sin(-.833*rad)
}

// Use the time zone's representative city until location access is available.
// Coordinates stay in this tab. Only an explicit click can prompt for permission.
export function followDaylight(update){
  let position,request=0
  function refresh(){
    const zone=zones[Intl.DateTimeFormat().resolvedOptions().timeZone]
    update(isNight(new Date(),position||zone),Boolean(position))
  }
  function locate(done){
    const id=++request
    function finish(coords){
      if(id!==request)return
      position=coords?[coords.latitude,coords.longitude]:null
      refresh()
      done?.(Boolean(position))
    }
    navigator.geolocation.getCurrentPosition(result=>finish(result.coords),()=>finish(),
      {maximumAge:900000,timeout:8000})
  }
  function useTimeZone(){
    request++
    position=null
    refresh()
  }
  refresh()
  setInterval(refresh,60000)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
  window.addEventListener('pageshow',refresh)
  if(navigator.geolocation&&navigator.permissions){
    navigator.permissions.query({name:'geolocation'}).then(permission=>{
      if(!request&&permission.state==='granted')locate()
      permission.onchange=()=>{if(position&&permission.state!=='granted')useTimeZone()}
    }).catch(()=>{}) // Some browsers don't expose geolocation permissions.
  }
  return {locate,useTimeZone}
}
