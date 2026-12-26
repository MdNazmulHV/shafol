// Architectural models for Shafol. +Y is up. The facade faces +Z.
// Surfaces use the same palette as the enamel door, brass handle and limestone stairs.
import * as T from 'three'
import {RoundedBoxGeometry} from '/round.js'
const pi=Math.PI,point=(x,y,z)=>new T.Vector3(x,y,z)
const snow=0xffffff,ivory=0xfff6df,stone=0xecf4ef,navy=0x103549
const deep=0x006476,teal=0x00a4bd,aqua=0x05bed6,foam=0x9cdee0,wood=0xbb7046,brass=0xe6a34b
const scene=new T.Scene()
const cache=new Map()
const material=color=>{
  if(color.isMaterial)return color
  if(!cache.has(color)){
    const metal=color===brass
    cache.set(color,new T.MeshStandardMaterial({color,metalness:metal?.32:.035,roughness:metal?.27:.55,side:T.DoubleSide}))
  }
  return cache.get(color)
}
function place(parent,obj,x,y,z){
  parent.add(obj)
  obj.position.set(x,y,z)
  return obj
}
function group(parent,x=0,y=0,z=0,angle=0){
  const node=place(parent,new T.Group(),x,y,z)
  node.rotation.y=angle
  return node
}
function mesh(parent,geometry,color,x,y,z){
  const obj=new T.Mesh(geometry,material(color))
  obj.castShadow=obj.receiveShadow=true
  return place(parent,obj,x,y,z)
}
function box(p,color,x,y,z,w,h,d,r=0){
  return mesh(p,r?new RoundedBoxGeometry(w,h,d,r>.08?5:2,r):new T.BoxGeometry(w,h,d),color,x,y,z)
}
function drum(p,color,x,y,z,r,h,rBottom=r){
  return mesh(p,new T.CylinderGeometry(r,rBottom,h,48),color,x,y,z)
}
function globe(p,color,x,y,z,w,h=w,d=w){
  const o=mesh(p,new T.SphereGeometry(1,24,16),color,x,y,z)
  o.scale.set(w,h,d)
  return o
}
function pipe(p,color,r,...points){
  const path=new T.CatmullRomCurve3(points.map(pt=>point(...pt)))
  return mesh(p,new T.TubeGeometry(path,points.length*10,r,10),color,0,0,0)
}
function shape(p,color,x,y,z,outline,depth,r=.02){
  return mesh(p,new T.ExtrudeGeometry(outline,{depth,bevelEnabled:!!r,bevelThickness:r,bevelSize:r,bevelSegments:6,curveSegments:36}),color,x,y,z)
}
function ring(p,color,x,y,z,r,tube){
  return mesh(p,new T.TorusGeometry(r,tube,16,64),color,x,y,z)
}
function pot(p,x,y,z,size){
  const v=group(p,x,y,z)
  v.scale.setScalar(size)
  drum(v,ivory,0,.22,0,.29,.44,.21)
  drum(v,brass,0,.412,0,.297,.043)
  drum(v,navy,0,.44,0,.263,.03)
  for(let i=0;i<21;i++){
    const base=group(v,0,.45,0,i*2.4)
    const lean=.2+i*.059
    const h=.44-i*.009
    const leaf=globe(base,[0x367968,0x78a960,0x237964,0x538e57][i%4],Math.sin(lean)*h,Math.cos(lean)*h,0,.039,h,.113)
    leaf.rotation.z=-lean
  }
}
function pin(p,x,y,z,scale=1){
  const pin=group(p,x,y,z,.3)
  pin.scale.setScalar(scale)
  const s=new T.Shape()
  s.moveTo(0,0)
  s.bezierCurveTo(-.22,.35,-.89,.93,-.89,1.52)
  s.absarc(0,1.52,.89,pi,0,true)
  s.bezierCurveTo(.89,.93,.22,.35,0,0)
  const hole=new T.Path()
  hole.absarc(0,1.52,.44,0,2*pi,false)
  s.holes.push(hole)
  shape(pin,teal,0,0,-.16,s,.32,.044)
  ring(pin,brass,0,1.52,.20,.447,.027)
  ring(pin,foam,0,-.20,0,.36,.026).rotation.x=pi/2
}
function facade(root){
  const s=group(root,-.74,.45,-.61)
  box(s,stone,0,.06,0,4.35,.21,2.95,.045)
  box(s,ivory,0,1.48,0,4.1,2.65,2.64,.045)
  box(s,navy,0,2.81,0,4.25,.10,2.78,.026)
  box(s,teal,0,2.94,0,4.36,.17,2.90,.035)
  box(s,snow,0,3.05,0,4.28,.09,2.84,.03)
  box(s,deep,0,3.10,0,3.98,.03,2.54,.015)
  for(let j=0;j<21;j++)box(s,teal,-1.90+j*.19,3.13,0,.033,.036,2.49,.01)
  // Glazed front with oak mullions and a pocket garden.
  box(s,deep,-.7,1.31,1.35,2.31,1.89,.12,.024)
  box(s,navy,-.7,1.29,1.428,2.13,1.71,.037)
  box(s,wood,-.70,.375,1.56,2.46,.13,.49,.026)
  box(s,wood,-.70,1.208,1.52,2.22,.072,.26,.012)
  for(let k=0;k<2;k++){
    for(let j=0;j<6;j++){
      const x=-1.59+j*.323,y=k?1.245:.44
      if([0,4].includes(j)){pot(s,x,y,1.55,.47);continue}
      const h=.26+(k+1)*(j%3)*.044
      drum(s,[brass,ivory,0xe37e59,teal,stone,foam][(j+k)%6],x,y+h/2,1.52,.105,h,.126)
      drum(s,wood,x,y+h+.024,1.52,.115,.045)
    }
  }
  for(const x of [-1.795,-.7,.395])box(s,wood,x,1.34,1.735,.064,1.82,.066,.01)
  box(s,wood,-.7,1.24,1.732,2.22,.05,.072,.01)
  // Fluted door and brass hardware.
  box(s,navy,1.19,1.24,1.361,1.18,2.28,.11,.015)
  box(s,aqua,1.19,1.24,1.454,1.05,2.16,.08,.018)
  for(let i=0;i<17;i++)box(s,teal,.725+.058*i,1.24,1.498,.038,2.05,.029,.012)
  box(s,brass,.87,1.18,1.565,.063,.47,.065,.022)
  for(const y of [.97,1.39])box(s,brass,.87,y,1.53,.042,.041,.09)
  for(let i=0;i<3;i++)box(s,stone,1.18,.092-i*.1,1.57+i*.274,1.51+i*.22,.145,.48,.026)
  // Stitched canvas awning.
  for(let i=0;i<15;i++){
    const color=i%2?ivory:teal,x=(i-7)*.286
    box(s,color,x,2.47,1.77,.289,.075,1.12,.013).rotation.x=.415
    box(s,color,x,2.184,2.262,.288,.174,.065,.018)
    drum(s,color,x,2.108,2.262,.143,.067).rotation.x=pi/2
  }
  for(let i=0;i<16;i++){
    box(s,i%3?0xd8b88b:wood,2.063,1.456,-1.184+i*.157,.062,2.48,.075,.014)
  }
  for (const x of [-1.73,-1.18,-.63]){
    pot(s,x,3.13,-.95,.57)
  }
  pot(s,-1.92,0,1.87,.89)
}
function address(root){
  box(root,navy,0,.13,0,6.9,.22,5.3,.115)
  box(root,teal,0,.246,0,6.98,.104,5.38,.049)
  box(root,stone,0,.34,0,7.05,.18,5.45,.09)
  for (const [x,z,w,d] of [[-2.06,1.702,2.33,1.21],[2.745,-1.49,1.08,1.96],[2.744,.356,1.08,1.22],[-1.45,-1.18,3.7,1],[2.734,1.82,1.16,.99]]){
    box(root,0xbde1d9,x,.434,z,w,.025,d,.01)
  }
  for(const z of [-2.135,-1.76,-1.385,-1.01,-.635,-.26,.115,.49,.865,1.24,1.615,1.99,2.365]){
    box(root,brass,1.943,.448,z,.05,.009,.21)
  }
  facade(root)
  pin(root,2.38,.718,.99,.93)
  pot(root,1.87,.443,-1.60,1.43)
  pot(root,2.50,.443,-1.36,.96)
  pot(root,2.83,.443,-1.88,.8)
  return {target:1.76,span:9.57,azimuth:.47,tilt:.44}
}
function plinth(root){
  box(root,navy,0,.118,0,6.46,.22,4.58,.09)
  box(root,teal,0,.236,0,6.54,.092,4.69,.04)
  box(root,stone,0,.34,0,6.63,.16,4.79,.07)
}
function vessel(root,x,y,z,scale,color){
  const parent=group(root,x,y,z)
  parent.scale.setScalar(scale)
  const points=[[0,0],[.3,0],[.35,.02],[.48,.2],[.54,.4],[.53,.6],[.45,.76],[.32,.91],[.26,1],[.23,1.18],[.25,1.21],[.26,1.25],[.18,1.25],[.17,1.17],[.2,.98],[.16,.8],[0,.8]].map(v=>new T.Vector2(...v))
  mesh(parent,new T.LatheGeometry(points,64),color,0,0,0)
  ring(parent,brass,0,1.248,0,.225,.037).rotation.x=pi/2
}
function windowFrame(p,x,y,z,w,h){
  const a=group(p,x,y,z)
  box(a,deep,0,0,-.047,w+.124,h+.126,.28,.124)
  box(a,snow,0,0,.072,w,h,.16,.08)
  box(a,teal,0,h*.5-.29,.146,w-.08,.46,.051,.025)
  for(let i=0;i<3;i++)drum(a,[ivory,foam,navy][i],-w*.5+.29+i*.235,h*.5-.286,.18,.064,.025).rotation.x=pi/2
  box(a,deep,.13,h*.5-.282,.181,w*.53,.161,.025,.01)
  return a
}
function catalogue(root){
  plinth(root)
  const screen=windowFrame(root,-.3,2.314,-.91,5.23,3.58)
  box(screen,0xdbefeb,-1.223,-.236,.18,2.31,2.41,.077,.035)
  // A ceramic vase steps out of its own catalogue photograph.
  vessel(screen,-1.23,-1.38,.62,1.50,teal)
  for(let j=0;j<3;j++){
    const x=.5+j*.743
    box(screen,[0xebefe6,0xffeced,0xe2f1ee][j],x,.686,.173,.646,.77,.092,.042)
    vessel(screen,x,.34,.308,.485,[teal,0xe97653,brass][j])
  }
  for(let i=0;i<3;i++)box(screen,i?0x90b5be:navy,[1.03,1.225,.883][i],-.066-i*.243,.184,[1.79,2.12,1.42][i],.083,.077,.035)
  box(screen,navy,.86,-1.054,.22,1.395,.482,.159,.074)
  const parcel=group(root,1.61,.421,1.057,-.265)
  box(parcel,0xd6a16b,0,.664,0,1.68,1.3,1.35,.036)
  box(parcel,0xeec087,0,1.297,0,1.72,.26,1.394,.031)
  box(parcel,deep,0,.727,0,.278,1.454,1.418,.033)
  box(parcel,teal,0,.727,0,1.749,1.455,.193,.041)
  for(const d of [1,-1]){
    pipe(parcel,teal,.053,[0,1.5,0],[d*.29,1.79,-.09],[d*.46,1.64,.012],[d*.242,1.5,.07],[0,1.5,0])
  }
  pot(root,-2.31,.43,1.36,1.2)
  box(root,brass,-.436,.49,1.23,1.78,.165,1.025,.066).rotation.y=.211
  box(root,ivory,-.436,.601,1.23,1.66,.13,1.02,.044).rotation.y=.211
  vessel(root,-.45,.661,1.265,.77,0xde7444)
  return {target:2.05,span:9.13,azimuth:-.394,tilt:.367}
}
function calendar(root,x,y,z){
  const p=group(root,x,y,z,-.10)
  box(p,deep,0,.056,0,3.62,.118,1.156,.058)
  const back=group(p,0,1.59,-.405)
  back.rotation.x=.207
  box(back,teal,0,0,0,3.56,3.164,.139,.069)
  const face=group(p,0,1.596,.45)
  face.rotation.x=-.207
  box(face,ivory,0,-.017,-.073,3.49,3.157,.139,.069)
  box(face,snow,0,0,.03,3.51,3.157,.112,.049)
  box(face,aqua,0,1.192,.094,3.51,.75,.10,.048)
  for(let i=0;i<6;i++)ring(face,brass,-1.285+.514*i,1.575,-.077,.282,.053).rotation.y=pi/2
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const active=i===1&&j===2
    box(face,active?deep:0xd0e6e4,-1.266+i*.638,-1.01+j*.614,.109,.472,.452,.079,.039)
  }
  const tick=group(face,-.634,.218,.173)
  pipe(tick,snow,.041,[-.145,0,0],[-.038,-.094,0],[.154,.128,0])
}
function connect(root){
  plinth(root)
  calendar(root,-1.06,.421,-.732)
  const letter=group(root,1.27,.435,1.08,.03)
  box(letter,teal,0,1.015,0,3.09,2.009,.44,.128)
  const flap=new T.Shape()
  flap.moveTo(-1.48,1.892)
  flap.lineTo(-.13,.86)
  flap.quadraticCurveTo(0,.77,.13,.86)
  flap.lineTo(1.48,1.892)
  flap.quadraticCurveTo(1.48,1.989,1.375,1.989)
  flap.lineTo(-1.375,1.989)
  flap.quadraticCurveTo(-1.48,1.989,-1.48,1.892)
  shape(letter,aqua,0,0,.155,flap,.085,.039)
  const seal=drum(letter,brass,0,.824,.323,.222,.12)
  seal.rotation.x=pi/2
  const chat=group(root,1.526,3.553,-.352,.12)
  box(chat,navy,0,.123,0,2.263,1.251,.583,.273)
  for(let i=-1;i<2;i++)globe(chat,ivory,i*.45,.153,.306,.105)
  const wedge=new T.Shape()
  wedge.moveTo(-.69,0);wedge.lineTo(-.69,-.86);wedge.lineTo(.318,0);wedge.lineTo(-.69,0)
  shape(chat,navy,0,0,-.13,wedge,.26,.047)
  pot(root,-2.089,.42,1.07,1.56)
  pot(root,-1.295,.42,1.366,.84)
  return {target:2.1,span:9.1,azimuth:.47,tilt:.38}
}
function plan(root){
  plinth(root)
  const binder=group(root,-.54,2.146,-.62,-.09)
  binder.rotation.x=-.344
  box(binder,deep,0,0,0,3.59,3.966,.232,.092)
  for (let i=0;i<4;i++)box(binder,i===3?snow:stone,0,-.02,.113+i*.047,3.32,3.646,.04,.02)
  for (let i=0;i<4;i++){
    const y=1.061-i*.647
    box(binder,i>1?foam:teal,-1.085,y,.311,.412,.412,.065,.025)
    if(i<2)pipe(binder,snow,.042,[-1.208,y,.365],[-1.12,y-.074,.365],[-.96,y+.121,.365])
    box(binder,navy,.244,y+.086,.319,1.83,.086,.039,.018)
    box(binder,i===2?brass:foam,.022,y-.102,.319,1.386,.058,.038,.019)
  }
  box(binder,brass,0,1.862,.18,1.473,.467,.316,.094)
  ring(binder,brass,0,2.121,.147,.223,.09)
  box(binder,navy,0,1.726,.317,1.36,.116,.077,.02)
  // Lacquered hexagonal pencil in a brass rest.
  const pencil=group(root,1.94,2.175,-.291,.127)
  pencil.rotation.z=-.318
  mesh(pencil,new T.CylinderGeometry(.176,.176,2.81,6),teal,0,.156,0)
  drum(pencil,wood,0,-1.438,0,.166,.429,.047)
  drum(pencil,navy,0,-1.71,0,.06,.144,.003)
  for (let i=0;i<4;i++)drum(pencil,brass,0,1.595+i*.074,0,.193,.069)
  drum(pencil,0xd38367,0,1.943,0,.178,.237)
  drum(root,brass,1.379,.479,-.211,.284,.103)
  // A folded rule and a roll of plans.
  const rule=group(root,.21,.465,1.54,.041)
  box(rule,brass,0,0,0,4.11,.082,.583,.033)
  for(let i=0;i<39;i++){
    const big=i%5===0
    box(rule,navy,-1.91+.1*i,.046,big?-.064:-.144,.024,.012,big?.395:.211)
  }
  const roll=group(root,-2.526,.777,.36,.23)
  drum(roll,ivory,0,0,0,.364,2.93).rotation.x=pi/2
  for(let i=0;i<6;i++)ring(roll,0xd4ccaf,0,0,1.473,.1+i*.046,.008)
  drum(roll,0x918972,0,0,1.476,.095,.014).rotation.x=pi/2
  drum(roll,teal,0,0,0,.38,.535).rotation.x=pi/2
  return {target:2.133,span:9.5,azimuth:.438,tilt:.461}
}
function bridge(root){
  plinth(root)
  box(root,0x4eb7c7,0,.43,0,6.547,.058,4.698,.025)
  for(let i=0;i<31;i++){
    const x=Math.sin(i*8.632)*1.65
    box(root,foam,x,.465,Math.cos(i*4.63)*2.15,.205+.275*(1+Math.cos(i*15)),.015,.023,.007)
  }
  for(const side of [-1,1]){
    box(root,stone,side*2.656,.62,0,1.328,.41,4.7,.081)
    for(let i=0;i<6;i++){
      const x=side*(2.536-.197*i)
      box(root,ivory,x,.891+i*.064,0,.31,.13+i*.128,1.432,.023)
    }
    for(const z of [-.77,.77]){
      const post=group(root,side*1.543,0,z)
      box(post,navy,0,.918,0,.307,.933,.307,.04)
      box(post,teal,0,2.409,0,.251,2.411,.251,.03)
      box(post,brass,0,3.599,0,.302,.101,.3,.031)
      globe(post,brass,0,3.756,0,.128)
      pipe(root,brass,.032,[side*1.527,3.58,z],[side*2.273,2.09,z],[side*3.06,.856,z])
      for(let i=0;i<4;i++){
        const x=.353*i+.149,y=2.286+.547*x*x
        drum(root,deep,x*side,(y+1.41)*.5,z,.019,y-1.41)
      }
    }
    box(root,teal,side*1.542,3.32,0,.208,.218,1.567,.037)
    pot(root,side*2.65,.853,side*1.465,1.35)
    pot(root,side*2.587,.853,-side*1.656,.852)
  }
  box(root,navy,0,1.418,0,3.261,.255,1.648,.037)
  for(let i=0;i<21;i++){
    box(root,i%3?ivory:0xd7be9c,-1.38+.138*i,1.55,0,.12,.086,1.347,.014)
  }
  for(const z of [-.77,.77]){
    pipe(root,brass,.046,...Array.from({length:17},(_,i)=>(i-8)*.193).map(x=>[x,2.286+.547*x*x,z]))
    box(root,teal,0,1.882,z,3.075,.09,.09,.018)
  }
  return {target:1.69,span:9.516,azimuth:-.531,tilt:.45}
}
// A sample garment, a second colourway and the first packed order.
function start(root){
  plinth(root)
  const rack=group(root,-.12,.42,-.68)
  for(const x of [-2.64,2.64]){
    box(rack,deep,x,.09,0,.28,.18,1.92,.08)
    drum(rack,brass,x,.22,0,.13,.14)
    drum(rack,deep,x,2.27,0,.077,4.14)
    globe(rack,brass,x,4.33,0,.116)
  }
  drum(rack,brass,0,4.33,0,.081,5.24).rotation.z=pi/2
  for(const [offset,cloth,trim] of [[-1.25,teal,deep],[1.23,0xffb554,0xce6c31]]){
    const garment=group(rack,offset,.77,0,-.12)
    pipe(garment,brass,.032,[0,2.84,0],[0,3.36,0],[-.16,3.55,0],[0,3.74,0],[.16,3.59,0])
    pipe(garment,wood,.06,[-.74,2.3,0],[0,2.65,0],[.74,2.3,0])
    box(garment,cloth,0,1.34,0,1.51,2.15,.44,.21)
    box(garment,trim,0,.28,0,1.38,.21,.37,.075)
    for(const side of [-1,1]){
      const sleeve=group(garment,side*.61,2.19,0)
      sleeve.rotation.z=side*.21
      box(sleeve,cloth,side*.02,-.68,0,.52,1.78,.42,.205)
      box(sleeve,trim,side*.02,-1.62,0,.382,.21,.33,.065)
    }
    globe(garment,cloth,0,2.52,-.025,.58,.57,.3)
    globe(garment,trim,0,2.55,.112,.467,.413,.145)
    globe(garment,cloth===teal?navy:0x834224,0,2.54,.19,.4,.348,.093)
    box(garment,ivory,0,2.38,.283,.177,.09,.018,.009)
    pipe(garment,cloth,.079,[0,2.02,.27],[-.41,2.33,.26],[-.46,2.66,.19],[0,2.98,.135],[.46,2.66,.19],[.41,2.33,.26],[0,2.02,.27])
    for(const side of [-1,1]){
      const y=1.56+side*.067
      pipe(garment,ivory,.02,[side*.116,2.17,.337],[side*.121,1.91,.285],[side*.173,y,.26])
      drum(garment,brass,side*.173,y,.26,.029,.10)
    }
    const pocket=new T.Shape()
    pocket.moveTo(-.51,.54)
    pocket.lineTo(-.51,.71)
    pocket.quadraticCurveTo(-.34,.86,-.286,1.1)
    pocket.lineTo(.286,1.1)
    pocket.quadraticCurveTo(.34,.86,.51,.71)
    pocket.lineTo(.51,.54)
    shape(garment,cloth,0,0,.213,pocket,.066,.032)
  }
  const order=group(root,1.42,.42,1.23,-.17)
  box(order,0xd79758,0,.43,0,2.06,.85,1.42,.053)
  box(order,0xefbc82,0,.79,0,2.12,.24,1.46,.039)
  box(order,teal,0,.46,0,.28,.93,1.48,.023)
  box(order,snow,.56,.92,.1,.6,.026,.46,.012)
  for(let i=0;i<8;i++)box(order,navy,.365+i*.055,.935,.18,i%3?.018:.041,.01,.19)
  pot(root,-2.56,.421,1.12,1.13)
  for(let i=0;i<3;i++){
    const folded=group(root,-.81,.555+i*.264,1.24,.15-i*.064)
    box(folded,[navy,ivory,teal][i],0,0,0,1.66,.28,1.19,.126)
    box(folded,stone,.41,0,.597,.17,.094,.017,.008)
  }
  return {target:2.32,span:9.13,azimuth:.365,tilt:.32}
}
function consulting(root){
  plinth(root)
  // A shipping label under a brass inspection lens.
  function parcel(x,y,z,w,h,d,color,tape){
    const p=group(root,x,y,z)
    box(p,color,0,h/2,0,w,h,d,.065)
    box(p,tape,-w*.26,h/2,0,w*.16,h+.018,d+.018,.047)
    box(p,navy,0,h+.006,0,w-.14,.012,.018)
    return p
  }
  const carton=parcel(-1.15,.42,-.47,3.55,3.21,2.67,teal,deep)
  const label=group(carton,.465,1.57,1.22)
  box(label,ivory,0,0,.13,1.98,1.62,.06,.03)
  for(const [y,w] of [[.51,1.18],[.29,1.53],[.07,.88]])
    box(label,navy,w/2-.77,y,.17,w,.077,.02,.009)
  for(let i=0;i<19;i++)box(label,navy,-.745+i*.082,-.32,.17,i%3?.031:.066,.44,.02)
  parcel(1.83,.42,-.74,2.16,1.38,2.22,0xd49052,ivory)
  parcel(1.85,1.8,-.82,1.95,1.02,1.97,0xffbd6a,deep).rotation.y=-.14
  const lens=group(root,-.69,1.93,1.51,.11)
  lens.rotation.x=-.22
  ring(lens,brass,0,0,0,1.42,.13)
  ring(lens,navy,0,0,.03,1.304,.054)
  const glass=new T.MeshPhysicalMaterial({color:0x8befff,transparent:true,opacity:.19,roughness:.1})
  globe(lens,glass,0,0,0,1.31,1.31,.11).castShadow=false
  for(const [angle,arc] of [[1.9,.71],[2.74,.14]])
    mesh(lens,new T.TorusGeometry(1.09,.035,12,40,arc),snow,0,0,.077).rotation.z=angle
  const grip=group(lens)
  grip.rotation.z=1.204
  drum(grip,brass,0,-1.76,0,.174,.57)
  drum(grip,navy,0,-2.76,0,.265,1.65)
  for(const y of [-1.99,-2.16,-3.55])drum(grip,brass,0,y,0,.277,.091)
  return {target:1.86,span:9.2,azimuth:.37,tilt:.38}
}

function answers(root){
  // Open handbook with bowed paper, a cloth spine and a ribbon marker.
  box(root,deep,0,.21,0,6.45,.32,4.23,.14)
  box(root,navy,0,.23,0,.52,.42,4.26,.18)
  for(const side of [-1,1]){
    const leaf=group(root)
    leaf.scale.x=side
    for(let i=0;i<8;i++){
      const edge=new T.Shape()
      edge.moveTo(0,0)
      edge.bezierCurveTo(.88,.45,2.16,.23,3.06,.02)
      edge.lineTo(3.06,.076)
      edge.bezierCurveTo(2.16,.286,.88,.506,0,.056)
      edge.closePath()
      shape(leaf,i===7?snow:i%2?ivory:0xe4d9bf,0,.38+i*.072,-1.99,edge,3.98,.012)
    }
  }
  const ribbon=new T.Shape()
  ribbon.moveTo(0,1.13)
  ribbon.lineTo(.39,1.13)
  ribbon.lineTo(.39,.1)
  ribbon.lineTo(.195,.29)
  ribbon.lineTo(0,.1)
  ribbon.closePath()
  shape(root,brass,1.62,0,2.025,ribbon,.05,.01)
  box(root,brass,1.815,1.128,1.78,.4,.04,.56,.018)
  const bubble=(x,y,z,angle,color,side)=>{
    const node=group(root,x,y,z,angle)
    const outline=new T.Shape()
    outline.moveTo(-1,-1.18)
    outline.lineTo(-.94,-1.86)
    outline.lineTo(-.13,-1.18)
    outline.lineTo(1.06,-1.18)
    outline.quadraticCurveTo(1.68,-1.18,1.68,-.56)
    outline.lineTo(1.68,.56)
    outline.quadraticCurveTo(1.68,1.18,1.06,1.18)
    outline.lineTo(-1.06,1.18)
    outline.quadraticCurveTo(-1.68,1.18,-1.68,.56)
    outline.lineTo(-1.68,-.56)
    outline.quadraticCurveTo(-1.68,-1.18,-1,-1.18)
    shape(node,color,0,0,-.22,outline,.44,.12).scale.x=side
    return node
  }
  const ask=bubble(-1.12,3.52,-.66,.03,teal,1)
  pipe(ask,ivory,.155,[-.57,.32,.37],[-.45,.64,.37],[0,.79,.37],[.47,.62,.37],[.54,.26,.37],[.29,.01,.37],[.05,-.15,.37],[0,-.31,.37])
  for(const [x,y,r] of [[-.57,.32,.155],[0,-.31,.155],[0,-.8,.19]])globe(ask,ivory,x,y,.37,r)
  const reply=bubble(1.32,2.65,.72,-.64,ivory,-1)
  reply.scale.setScalar(.71)
  for(const x of [-.8,0,.8])globe(reply,deep,x,0,.36,.23)
  for(const [x,y,r] of [[1.26,4.56,.39],[2.04,4.17,.21],[-2.78,2.15,.21]]){
    const star=group(root,x,y,0,-.32)
    const sparkle=new T.Shape()
    sparkle.moveTo(0,r)
    sparkle.quadraticCurveTo(.08*r,.08*r,r,0)
    sparkle.quadraticCurveTo(.08*r,-.08*r,0,-r)
    sparkle.quadraticCurveTo(-.08*r,-.08*r,-r,0)
    sparkle.quadraticCurveTo(-.08*r,.08*r,0,r)
    shape(star,brass,0,0,0,sparkle,.07,.028)
  }
  return {target:2.1,span:8.42,azimuth:-.33,tilt:.32}
}

function letter(root){
  const e=group(root,0,1.75,0)
  e.rotation.x=-.16
  box(e,deep,0,0,0,5.1,3.42,.85,.21)
  const sheet=group(e,-.1,1,0)
  sheet.rotation.z=.14
  box(sheet,ivory,0,0,0,4.22,3.42,.13,.06)
  for(let i=0;i<4;i++)box(sheet,i?foam:brass,-.4,1.22-i*.36,.07,i?2.5:1.8,.11,.04,.02)
  for(const side of [-1,1]){
    const flap=new T.Shape()
    flap.moveTo(-2.41,1.47)
    flap.lineTo(1.66,-1.58)
    flap.lineTo(-2.41,-1.58)
    flap.closePath()
    shape(e,side<0?teal:aqua,0,0,.44,flap,.04,.075).scale.x=side
  }
  const seal=group(e,1.42,-.64,.97,.26)
  ring(seal,brass,0,.87,0,.55,.15)
  box(seal,brass,0,0,0,1.96,1.7,.8,.24)
  globe(seal,navy,0,.15,.4,.21,.21,.04)
  box(seal,navy,0,-.11,.4,.18,.5,.075,.035)
  return {target:2.22,span:7.35,azimuth:.38,tilt:.29}
}

function agreement(root){
  const pad=group(root,-.36,.32,0,-.19)
  box(pad,deep,0,0,0,4.38,.45,5.72,.2)
  for(let i=0;i<4;i++)box(pad,i%2?ivory:stone,0,.25+i*.06,0,3.98,.06,5.31,.03)
  box(pad,brass,0,.61,-2.41,2.23,.25,.72,.11)
  box(pad,navy,0,.72,-2.44,1.7,.12,.21,.04)
  for(let i=0;i<5;i++)box(pad,i?foam:deep,i===0?-.63:0,.49,-1.37+i*.46,i===0?1.85:3.11,.05,.16,.025)
  pipe(pad,teal,.056,[-1.45,.54,1.96],[-.9,.54,1.27],[-1,.54,1.93],[-.57,.54,1.55],[-.53,.54,1.83],[.42,.54,1.68])
  const pen=group(root,1.93,1.37,.14,.46)
  pen.rotation.x=-1.2
  drum(pen,teal,0,.16,0,.29,3.86)
  for(const y of [-1.7,.68,2.06])drum(pen,brass,0,y,0,.315,.13)
  drum(pen,brass,0,-2.1,0,.28,.75,.03)
  box(pen,brass,-.31,1.4,0,.14,1.28,.16,.07)
  return {target:.83,span:8.1,azimuth:.35,tilt:.78}
}

function reading(root){
  for(let i=0;i<3;i++){
    const book=group(root,0,.38+.73*i,0,[.16,-.14,.05][i])
    box(book,ivory,0,0,0,4.94,.52,3.38,.05)
    const cover=[deep,brass,teal][i]
    for(const y of [-.31,.31])box(book,cover,0,y,0,5.25,.12,3.61,.05)
    box(book,cover,-2.45,0,0,.46,.74,3.61,.19)
  }
  const glasses=group(root,0,2.31,.67,-.28)
  glasses.rotation.x=-.14
  for(const s of [-1,1]){
    ring(glasses,navy,s*1.28,.94,0,.94,.115)
    pipe(glasses,brass,.078,[s*2.19,1.17,0],[s*2.19,1.14,-1.6],[s*2.04,.83,-2.32],[s*1.84,.53,-2.46])
    globe(glasses,brass,s*2.22,1.19,0,.14)
  }
  pipe(glasses,brass,.095,[-.4,1.25,0],[0,1.44,0],[.4,1.25,0])
  return {target:1.99,span:7.63,azimuth:-.1,tilt:.38}
}

function atlas(root){
  for(let i=0;i<3;i++){
    const panel=group(root,(i-1)*1.91,.47,0)
    panel.rotation.z=i===1?-.32:.32
    box(panel,ivory,0,0,0,2.03,.15,4.04,.065)
    for(let j=0;j<3;j++)for(let k=0;k<2;k++){
      box(panel,[foam,stone,0x94bf90,0xf1ca88][(i+k+j*2)%4],k-.5,.085,(j-1)*1.27,.81,.052,1.06,.025)
    }
  }
  pin(root,.94,1.24,-.6,1.37)
  for(let i=0;i<8;i++){
    const x=-2.61+i*.48
    globe(root,deep,x,.63+(i<2?i*.15:i<6?(4-i)*.15:(i-8)*.15),1+.51*Math.sin(i*.74),.121)
  }
  return {target:1.85,span:8.35,azimuth:-.36,tilt:.45}
}

const makers={address,catalogue,connect,plan,bridge,start,consulting,answers,letter,agreement,reading,atlas}

export async function render(name,width,count){
  const root=group(scene)
  const {target,span,azimuth,tilt}=makers[name](root)
  const height=Math.round(width*.84)
  const camera=new T.OrthographicCamera(-span/2,span/2,.42*span,-.42*span,.1,100)
  const centre=point(0,target,0)
  camera.position.set(30*Math.sin(azimuth)*Math.cos(tilt),30*Math.sin(tilt)+target,30*Math.cos(azimuth)*Math.cos(tilt))
  camera.lookAt(centre)
  scene.background=new T.Color(0xffffff)
  const shadow=new T.ShadowMaterial({opacity:.24,color:0x083449})
  shadow.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec2 planeXZ;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nplaneXZ=position.xy;')
    const shade=`
    vec2 uv=gl_FragCoord.xy/vec2(${width}.,${height}.);
    vec2 edges=min(uv,1.-uv);
    float outside=length(max(vec2(0.),abs(planeXZ)-vec2(3.32,2.47)));
    float occlusion=.34*exp(-2.8*outside);
    gl_FragColor.a=(occlusion+gl_FragColor.a*.8*exp(-.92*outside))*smoothstep(.006,.109,min(edges.x,edges.y));
    #include <tonemapping_fragment>
    `
    shader.fragmentShader='varying vec2 planeXZ;\n'+shader.fragmentShader.replace('#include <tonemapping_fragment>',shade)
  }
  const plane=mesh(scene,new T.PlaneGeometry(200,200),shadow,0,0,0)
  plane.rotation.x=-pi/2
  plane.castShadow=false
  const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
  renderer.setSize(width,height)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  const light=(color,power)=>{
    const l=new T.DirectionalLight(color,power)
    l.target.position.y=1
    scene.add(l.target,l)
    l.castShadow=true
    l.shadow.mapSize.setScalar(count>8?2048:1024)
    Object.assign(l.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.2,far:36})
    l.shadow.normalBias=.011
    l.shadow.bias=-.0001
    return l
  }
  scene.add(new T.HemisphereLight(0xe8f6ff,0xb7e0f6,.94))
  const key=light(0xfff1d1,2.42),fill=light(0xd7f1ff,2.45)
  const rim=new T.DirectionalLight(0xfff3dc,1.5)
  rim.position.set(1,4,-6)
  scene.add(rim)
  const out=document.createElement('canvas')
  out.width=width
  out.height=height
  const ctx=out.getContext('2d')
  for(let i=0;i<count;i++){
    const a=i*2.39996,t=(i+.5)/count,r=Math.sqrt(t),phi=Math.acos(1-t)
    key.position.set(-5+Math.cos(a)*r*4.6,9,5+Math.sin(a)*r*4.6)
    fill.position.set(11*Math.sin(phi)*Math.sin(a+1.2),11*Math.cos(phi)+1,11*Math.sin(phi)*Math.cos(a+1.2))
    renderer.render(scene,camera)
    ctx.globalAlpha=1/(i+1)
    ctx.drawImage(renderer.domElement,0,0)
  }
  renderer.dispose()
  return out.toDataURL()
}
