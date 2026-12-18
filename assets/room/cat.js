import * as T from './three.module.min.js'
import {box,group,line,lit,put,shadow,sphere} from './kit.js'

const fur=0xfffcf6, cream=0xf6f1e9, silver=0xd9d2cb, pupil=0x11141b
const shine=lit(0xfffefa)

// A rounded silhouette for the outer ears and the nose.
function patch(root,points,z,depth,color,bevel){
  const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3})
  return put(root,new T.Mesh(geo,new T.MeshLambertMaterial({color})),0,0,z)
}
function face(g){
  const head=group(g,.234,.785,.138,.07)
  head.rotation.order='YXZ'
  head.rotation.x=-.244
  head.rotation.z=.04
  // Broader cheeks and a flatter chin than a sphere.
  const skull=new T.SphereGeometry(1,40,30)
  const p=skull.attributes.position
  for(let i=0;i<p.count;i++){
    const y=p.getY(i)
    p.setXYZ(i,p.getX(i)*.427*(1-.09*y),.345*y,p.getZ(i)*.345*(1-.06*y))
  }
  skull.computeVertexNormals()
  head.add(new T.Mesh(skull,new T.MeshLambertMaterial({color:fur})))

  for(const side of [-1,1]){
    const ear=group(head,side*.284,.194,-.006,side*.23)
    ear.rotation.z=-side*.43
    patch(ear,[[-.134,-.062],[-.083,.119],[-.016,.224],[.016,.224],[.083,.119],[.134,-.062]],-.072,.122,fur,.035)
    patch(ear,[[-.098,-.02],[-.055,.107],[0,.191],[.055,.107],[.098,-.02]],.084,.005,0xefafa7,.01)
    sphere(ear,.045*side,.042,.091,.018,.075,.01,0xf9d2c9).rotation.z=side*.22

    // The dark rim, iris and two small reflections of the window.
    const eye=group(head,side*.17,.013,.307,side*.31)
    sphere(eye,0,0,0,.096,.095,.038,0x352c2b)
    sphere(eye,0,0,.013,.085,.085,.04,0x43625c)
    sphere(eye,-side*.004,.008,.03,.071,.074,.033,pupil)
    sphere(eye,-.028,.037,.058,.019,.019,.009,shine)
    sphere(eye,.024,.019,.064,.008,.008,.005,shine)

    sphere(head,side*.07,-.126,.298,.113,.084,.071,fur)
    line(head,[[0,-.103,.366],[0,-.143,.361],[side*.022,-.156,.357],[side*.054,-.159,.362]],.005,0x765e5d)
    for(let i=0;i<3;i++){
      const y=-.112-i*.025
      line(head,[[side*.134,y,.354],[side*.302,y+.021-i*.034,.342],
        [side*(.512-i*.024),y+.012-i*.057,.296]],.0036,cream)
    }
    // Subtle silver forehead markings, following the curve of the skull.
    const stripe=sphere(head,side*.111,.254,.211,.023,.082,.013,0xe5e1d9)
    stripe.rotation.set(-.82,side*.28,-side*.22,'YXZ')
  }
  sphere(head,0,.231,.252,.021,.114,.013,silver).rotation.x=-.73
  patch(head,[[-.044,-.082],[-.037,-.069],[.037,-.069],[.044,-.082],[0,-.121]],.35,.021,0xbc7773,.009)
  sphere(head,-.01,-.074,.38,.014,.004,.003,0xfdd2c1)
}

function laptop(g){
  const pc=group(g,.68,0,.116,.102)
  box(pc,.074,.306,-.018,.803,.262,.597,0x25242c,.032)
  box(pc,0,.451,0,.997,.066,.717,0x171820,.025)
  box(pc,0,.455,0,1.002,.008,.721,0x83808b,.003)
  box(pc,0,.47,0,1.003,.029,.723,0x313039,.014)
  for(const x of [-.389,-.244,-.103,.101])
    box(pc,x,.436,.358,.087,.018,.008,0x0b0c10,.004)
  sphere(pc,.398,.436,.36,.012,.005,.003,shine)
}

// Each paw is rounded at the toes. Only the closer foreleg stretches forward.
function limb(g,from,to,radius){
  const a=new T.Vector3(...from),b=new T.Vector3(...to)
  const mid=a.clone().lerp(b,.5)
  const length=a.distanceTo(b)
  const leg=sphere(g,mid.x,mid.y,mid.z,radius,length*.53+.051,radius,fur)
  leg.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize())
  const paw=group(g,...to,Math.atan2(b.x-a.x,b.z-a.z))
  sphere(paw,0,0,0,.105,.079,.128,fur)
  for(let i=-1;i<=1;i++)sphere(paw,i*.046,0,.071-.014*Math.abs(i),.048,.064,.069,cream)
}

export function studioCat(g){
  shadow(g,0,0,0,2.66,1.67)
  box(g,0,.091,0,2.42,.182,1.426,0x888993,.09)
  box(g,0,.084,0,2.429,.024,1.432,0xa3a2ab,.012)
  shadow(g,-.187,.182,0,1.985,1.362)
  laptop(g)
  for(const [x,z] of [[-1.02,.20],[-.55,.53],[.1,.51]])shadow(g,x,.184,z,.46,.32)
  sphere(g,-.393,.43,-.139,.609,.29,.371,cream).rotation.y=-.34
  sphere(g,-.089,.44,.1,.325,.277,.308,fur)
  sphere(g,-.617,.39,.017,.294,.212,.25,cream)
  limb(g,[-.639,.361,.012],[-1.047,.262,.201],.111)
  limb(g,[-.123,.439,.138],[-.567,.262,.533],.124)
  limb(g,[.151,.396,.165],[.097,.261,.513],.107)
  line(g,[[-.865,.355,-.191],[-.885,.292,-.411],[-.635,.276,-.503],[-.308,.265,-.505]],.074,silver)
  sphere(g,-.306,.265,-.505,.089,.073,.075,fur)
  face(g)
}
