// Shafol's door, flooded stone steps and reflected daylight. All distances are in metres.
// The same camera renders the still posters and the interactive scene.
const fragment = `#version 300 es
precision highp float;
uniform vec2 size;
uniform float elapsed, opening;
uniform sampler2D coast, grain;
out vec4 pixel;
const float horizon=.403;
const float lens=1.215;
const float seaStep=.164;
const vec3 sunColour=vec3(1.,.81,.48);
vec3 eye, light;
float sideSpan, yaw;
mat2 hinge;
float sat(float x) {return clamp(x,0.,1.);}
float noise(vec2 p){return textureLod(grain,p/256.,0.).x;}
float pattern(vec2 p){
  return noise(p)*.48+noise(p*2.19)*.28+noise(p*5.271)*.16+noise(p*12.51)*.08;
}
vec3 sky(vec3 d){
  vec2 uv=d.xy*lens/max(-d.z,.28);
  uv.x-=yaw;
  vec3 haze=textureLod(coast,vec2(uv.x*sideSpan*.25+.5,1.-max(uv.y,0.)/.75),0.).rgb;
  float r=length(uv-vec2(-.036,.061));
  haze+=vec3(.104,.044,.005)*exp(-4.6*r);
  haze=mix(haze,vec3(1.,.735,.396),.55*exp(-7.*r));
  haze=mix(haze,vec3(1.28,1.10,.91),1.-smoothstep(.025,.0274,r));
  return mix(haze,vec3(.92157,.97255,.98824),smoothstep(.4,.595,uv.y));
}

struct Hit{float t;vec3 n;vec3 p;vec3 halfBox;int id;};
void block(inout Hit hit,vec3 ro,vec3 rd,vec3 halfBox,int material){
  vec3 inv=1./rd, o=ro*inv,h=abs(inv)*halfBox;
  vec3 lo=-o-h,hi=-o+h;
  float a=max(lo.x,max(lo.y,lo.z)), b=min(hi.x,min(hi.y,hi.z));
  if(a>.0001 && a<hit.t && a<b){
    vec3 n=-sign(rd)*step(lo.yzx,lo)*step(lo.zxy,lo);
    hit=Hit(a,n,ro+rd*a,halfBox,material);
  }
}
Hit architecture(vec3 ro,vec3 rd) {
  Hit h=Hit(1e4,vec3(0.),vec3(0.),vec3(0.),0);
  // Five stone treads with set-back risers.
  for(int i=0;i<5;i++){
    float k=float(i);
    vec3 halfBox=vec3(2.17-k*.225,seaStep*.5,1.94-k*.24);
    block(h,ro-vec3(0.,seaStep*(k+.5),.37),rd,halfBox,1);
  }
  vec3 a=ro-vec3(0.,.82,0.);
  block(h,a-vec3(-.948,1.616,0.),rd,vec3(.092,1.616,.175),2);
  block(h,a-vec3(.948,1.616,0.),rd,vec3(.092,1.616,.175),2);
  block(h,a-vec3(0.,3.321,0.),rd,vec3(1.04,.089,.175),2);
  // Transform the camera ray into the rotating door's frame.
  vec3 q=a-vec3(.852,1.624,.184),v=rd;
  q.xz=hinge*q.xz;
  v.xz=hinge*v.xz;
  block(h,q+vec3(.851,0.,0.),v,vec3(.849,1.60,.052),3);
  block(h,q+vec3(1.489,.044,-.113),v,vec3(.026,.242,.022),4);
  block(h,q+vec3(1.489,.24,-.080),v,vec3(.021,.022,.048),4);
  block(h,q+vec3(1.489,-.15,-.080),v,vec3(.021,.022,.048),4);
  return h;
}

vec3 shade(Hit h, vec3 pos) {
  vec3 c;
  vec3 edge=h.halfBox-abs(h.p)+abs(h.n)*10.;
  float rim=min(min(edge.x,edge.y),edge.z);
  vec2 p=vec2(h.p.x+h.p.z,h.p.y);
  if(h.id==1){
    float sunLine=pos.x-.12*pos.z;
    float softness=.018+abs(pos.z)*.025;
    float visible=1.-smoothstep(.515-softness,.515+softness,abs(sunLine+.325));
    float below=smoothstep(.08,.70,pos.y);
    float stone=pattern((pos.xz+pos.y*vec2(.57,4.2))*vec2(3.,21.));
    float lightness=visible*(.82+.18*below);
    vec3 top=mix(vec3(.47,.655,.718),vec3(1.15,.977,.765),lightness);
    top+=vec3(.47,.31,.18)*smoothstep(1.13,1.36,abs(sunLine));
    top*=.8+.2*smoothstep(0.,.19,min(abs(h.p.z+h.halfBox.z-.238),.22));
    vec3 side=mix(vec3(.065,.211,.31),vec3(.638,.79,.83),.24+.55*below);
    side+=vec3(.071,.052,.008)*lightness;
    side*=.68+.32*smoothstep(.002,.111,edge.y);
    side+=vec3(.65,.66,.55)*(1.-smoothstep(.005,.024,h.halfBox.y-h.p.y));
    c=mix(side,top,abs(h.n.y));
    c+=.077*(stone-.5);
  } else if(h.id==2){
    // Anodised turquoise extrusion, inset polished edges.
    float t=sat((pos.y-.8)*.31);
    float vertical=step(.5,h.halfBox.y);
    c=mix(vec3(.014,.28,.41),vec3(.018,.71,.802),t);
    float channel=vertical*(.5+.5*cos(h.p.x*54.));
    c*=.85+.175*channel;
    c=mix(c,vec3(.043,.202,.275),abs(h.n.x)*.64);
    c+=abs(h.n.y)*vec3(.015,.12,.091);
    float glow=1.-smoothstep(.003,.013,rim);
    c+=mix(vec3(.24,.39,.39),vec3(.85,.91,.74),step(0.,-pos.x))*glow;
    c+=vec3(.03,.14,.16)*(1.-smoothstep(.003,.008,abs(rim-.027)));
    c+=vec3(.76,.77,.48)*smoothstep(.05,.13,-h.p.z)*abs(h.n.x);
    c*=.61+.39*smoothstep(.81,1.05,pos.y);
  } else if(h.id==3){
    float t=(h.p.y+1.6)/3.2;
    float rib=cos(p.x*104.+.5);
    float facing=1.-smoothstep(.79,.849,abs(h.p.x));
    float sheen=.5+.5*cos(2.*p.x+4.*t-1.1);
    c=mix(vec3(.012,.19,.307),vec3(.0,.696,.794),t*.92+.24*sheen);
    c+=vec3(.006,.026,.033)*rib*facing;
    c*=.85+.15*smoothstep(-.85,.67,h.p.x);
    c*=.58+.42*smoothstep(.0,.12,.849-h.p.x);
    c+=vec3(.03,.07,.08)*smoothstep(.67,.78,-h.p.x);
    c=mix(c,vec3(.013,.178,.238),abs(h.n.x));
    c+=vec3(.232,.396,.40)*(1.-smoothstep(.002,.013,rim));
    c+=sunColour*.46*(1.-smoothstep(.003,.012,h.p.x+.849));
  } else {
    c=mix(vec3(.54,.34,.15),vec3(1.,.915,.67),abs(h.n.z));
    c+=.12*sin(pos.y*12.);
  }
  return c;
}
// Travelling gravity waves. Each octave has its own direction, wavelength and speed.
vec3 ripples(vec2 p,float dist){
  vec2 slope=vec2(0.);
  float reach=pow(sat(10./dist),.95);
  float amp=.045, w=2.07, speed=1.34;
  vec2 dir=vec2(.41,.912);
  for (int i=0;i<8;i++){
    float phase=dot(p,dir)*w+elapsed*speed+float(i)*1.3+sin(p.x*.72+p.y*.35)*1.3;
    float v=cos(phase);
    float fine=1.-smoothstep(.64,2.35,w*dist*dist/1850.);
    slope+=dir*amp*v*(.88+.52*sin(phase))*mix(.26,1.,fine);
    p+=dir*.29*v/w;
    dir=mat2(-.807,.590,-.590,-.807)*dir;
    w*=1.926; speed*=1.325; amp*=.902;
  }
  vec2 q=p*vec2(5.1,14.3);
  slope+=.042*(textureLod(grain,(q+vec2(.0,elapsed*.71))/256.,0.).rg-.5);
  slope+=.026*(textureLod(grain,(q*2.73-vec2(.19,elapsed*.88))/256.,0.).rb-.5);
  return normalize(vec3(slope.x*reach*.65,1.,slope.y*reach));
}

vec3 ocean(vec3 rd,vec2 uv) {
  float t=-eye.y/rd.y;
  vec3 pos=eye+rd*t;
  vec3 n=ripples(pos.xz,t);
  vec3 r=reflect(rd,n);
  r.y=max(r.y,.001);
  vec3 mir=sky(r);
  bool nearby=abs(pos.x)<4.7 && pos.z>1.1;
  if(nearby){
    Hit h=architecture(pos+vec3(0.,.003,0.),r);
    if(h.id>0)mir=shade(h,pos+h.t*r)*.87;
  }
  float fresnel=.115+.83*pow(1.-sat(-dot(rd,n)),4.1);
  float near=smoothstep(.0,.32,-rd.y);
  float shadow=1.-smoothstep(.0,1.6,length(max(abs(pos.xz-vec2(.0,.37))-vec2(2.1,1.92),0.)));
  float deep=sat(.54-1.25*n.z+.17*sin(pos.z*1.8+elapsed*.43)+.19*(pattern(pos.xz)-.5));
  vec3 water=mix(vec3(.0,.239,.433),vec3(.0,.704,.761),deep);
  water*=.49+.51*smoothstep(-.12,.055,n.z);
  water=mix(vec3(.01,.48,.621),water,near);
  water*=1.-.69*shadow;
  vec3 c=mix(water,mir,fresnel);
  c=mix(c,vec3(.0,.421,.605),.14*near);
  c*=1.-.19*sat(abs(uv.x)-.4)*near-.075*near;
  float glitter=distance(r,light);
  float a=1.-smoothstep(.017,.032,glitter);
  float gold=a*.68+.40*exp(-glitter*9.);
  c+=vec3(1.,.607,.206)*gold*(1.-shadow);
  c+=vec3(.055,.066,.046)*smoothstep(.069,.174,n.z);
  return mix(mir,c,smoothstep(.0,.006,-rd.y));
}
void main(){
  vec2 st=gl_FragCoord.xy/size;
  float aspect=size.x/size.y;
  // Leave space in the foreground for the motion control on narrow screens.
  float portrait=1.-smoothstep(1.2,1.9,aspect);
  vec2 uv=(st-vec2(.5,horizon+.056*portrait))*vec2(aspect,1.)*(1.+.135*portrait);
  sideSpan=clamp(2.8/aspect,.70,1.93);
  eye=vec3(.87,1.49,9.2);
  yaw=-lens*eye.x/eye.z;
  float angle=1.155+opening*.235;
  hinge=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  vec3 rd=normalize(vec3(uv.x+yaw,uv.y,-lens));
  light=normalize(vec3(yaw-.036,.061,-lens));
  vec3 colour;
  bool seen=false;
  if (abs(uv.x)<.46 && st.y<.89) {
    Hit h=architecture(eye,rd);
    if(h.id!=0) {
      colour=shade(h,eye+h.t*rd);
      seen=true;
    }
  }
  if(!seen){
    if(rd.y>=-.0005) colour=sky(rd);
    else colour=ocean(rd,uv);
  }
  float halo=length(uv-vec2(-.036,.061));
  colour+=sunColour*.033*exp(-4.1*halo)+sunColour*.129*exp(-14.*halo);
  colour+=.008*(texelFetch(grain,ivec2(gl_FragCoord.xy)%256,0).r-.5);
  pixel=vec4(colour,1.);
}
`
const vertex=`#version 300 es
void main(){
  vec2 xy=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(2.*xy-1.,0.,1.);
}`

export function createView(canvas,landscape,{poster=false}={}){
  const gl=canvas.getContext('webgl2',{
    alpha:false, antialias:false, depth:false, stencil:false, powerPreference:'low-power',
    preserveDrawingBuffer:poster, failIfMajorPerformanceCaveat:!poster
  })
  if(!gl)return null
  const program=gl.createProgram()
  for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
    const shader=gl.createShader(type)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS)){
    throw Error(gl.getAttachedShaders(program).map(s=>gl.getShaderInfoLog(s)).join(' ')+gl.getProgramInfoLog(program))
  }
  gl.useProgram(program)
  const at=key=>gl.getUniformLocation(program,key)
  const resolution=at('size'),time=at('elapsed'),angle=at('opening')
  let seed=48651
  const grain=Uint8Array.from({length:256*256*4},()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>24))
  for(const [i,key] of ['coast','grain'].entries()){
    gl.activeTexture(gl.TEXTURE0+i)
    const t=gl.TEXTURE_2D
    gl.bindTexture(t,gl.createTexture())
    gl.texParameteri(t,gl.TEXTURE_WRAP_S,i?gl.REPEAT:gl.CLAMP_TO_EDGE)
    gl.texParameteri(t,gl.TEXTURE_WRAP_T,i?gl.REPEAT:gl.CLAMP_TO_EDGE)
    gl.texParameteri(t,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
    gl.texParameteri(t,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
    if(i)gl.texImage2D(t,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,grain)
    else gl.texImage2D(t,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,landscape)
    gl.uniform1i(at(key),i)
  }
  return (elapsed,opening)=>{
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.uniform2f(resolution,canvas.width,canvas.height)
    gl.uniform1f(time,elapsed)
    gl.uniform1f(angle,opening)
    gl.drawArrays(gl.TRIANGLES,0,3)
  }
}
