// The center sheet leads the reading order when the ribbon unfolds.
// If the GPU or scripts are unavailable, the same images stay visible in HTML.
const reel=document.querySelector('.reel')
const canvas=reel.querySelector('canvas')
const sweep=reel.querySelector('.sweep')
const copy=document.querySelector('.hero-copy')
const title=copy.querySelector('h1')
const exhibit=reel.querySelector('.exhibit')
const wall=[...reel.querySelectorAll('.demo-wall img')]
const images=[5,3,1,0,2,4,6].map(index=>wall[index])
const motion=matchMedia('(prefers-reduced-motion:no-preference)')
const mobile=matchMedia('(max-width:760px)')
const clamp=x=>Math.max(0,Math.min(x,1))
const smooth=x=>clamp(x)**2*(3-2*clamp(x))
const mix=(a,b,t)=>a+(b-a)*t
const rotation=p=>2*Math.PI*smooth((p-.155)/.64)
const tilt=p=>-.25*Math.sin(rotation(p))

// Pairs of top and bottom paper edges and their distances from the lens.
// Control points are in fractions of the available stage, from far left to far right.
const desktop=[
  [.15,.063,.16,.243,1.82],[.021,.249,-.032,.51,1.36],
  [.161,.36,.10,.736,1.12],[.332,.417,.265,.915,.90],
  [.645,.386,.704,.933,.86],[.826,.36,.885,.742,1.11],
  [.967,.259,.991,.517,1.39],[.838,.057,.832,.25,1.82]
]
const phone=[
  [.156,.095,.17,.235,1.86],[.014,.13,-.02,.305,1.6],
  [-.083,.21,-.22,.55,1.3],[.19,.34,.085,.785,.98],
  [.814,.30,.92,.84,.87],[1.09,.211,1.2,.59,1.29],
  [.985,.143,1.02,.325,1.54],[.846,.08,.837,.224,1.86]
]
function point(track,i,col,t){
  const a=track[Math.max(0,i-1)][col], b=track[i][col]
  const c=track[i+1][col], d=track[Math.min(i+2,track.length-1)][col]
  return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
}

function renderer(gl){
  const program=gl.createProgram()
  for(const [kind,source] of [
    [gl.VERTEX_SHADER,`#version 300 es
      layout(location=0) in vec3 position;
      layout(location=1) in vec2 uv;
      layout(location=2) in float light;
      out vec2 coord;
      out float shade;
      void main(){
        float w=position.z;
        gl_Position=vec4(position.xy*w, w-.8, w);
        coord=uv;
        shade=light;
      }`],
    [gl.FRAGMENT_SHADER,`#version 300 es
      precision highp float;
      uniform sampler2D sheet;
      in vec2 coord;
      in float shade;
      out vec4 color;
      void main(){
        vec2 uv=gl_FrontFacing?coord:vec2(1.-coord.x,coord.y);
        vec3 rgb=texture(sheet, uv).rgb;
        color=vec4(rgb*min(shade,1.)+max(shade-1.,0.),1.);
      }`]
  ]){
    const shader=gl.createShader(kind)
    gl.shaderSource(shader,source)
    gl.compileShader(shader)
    gl.attachShader(program,shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Ribbon renderer unavailable')
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  const textures=images.map(img=>{
    const texture=gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,texture)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img)
    for(const side of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,side,gl.CLAMP_TO_EDGE)
    gl.generateMipmap(gl.TEXTURE_2D)
    return texture
  })
  const columns=36,rows=8
  const mesh=new Float32Array((columns+1)*(rows+1)*6)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER,mesh.byteLength,gl.DYNAMIC_DRAW)
  for(const [index,count,offset] of [[0,3,0],[1,2,12],[2,1,20]]){
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index,count,gl.FLOAT,false,24,offset)
  }
  const triangles=[]
  for(let y=0;y<rows;y++)for(let x=0;x<columns;x++){
    const a=y*(columns+1)+x,b=a+columns+1
    triangles.push(a,b,a+1,b,b+1,a+1)
  }
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer())
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(triangles),gl.STATIC_DRAW)

  return ({w,h,band,targets,top},p,scroll,drift,lift,intro)=>{
    const track=mobile.matches?phone:desktop
    // Project a ribbon around a tilted cylinder. One turn returns each sheet
    // to its starting longitude before it separates into the HTML grid.
    const open=smooth(p/.26)
    const closeGap=smooth((p-.13)/.14)
    const turn=rotation(p)
    const bank=tilt(p)
    const cos=Math.cos(bank),sin=Math.sin(bank)
    const radius=Math.min(w*(mobile.matches ? .54 : .46),h*.86)
    const ringHeight=Math.min(h*.307,w*.49)
    const sheetHeight=Math.min(h*.228,w*.31)
    gl.viewport(0,0,canvas.width,canvas.height)
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
    for(let i=0;i<images.length;i++){
      const target=targets[i]
      const t=smooth((p-.68-.012*Math.abs(3-i))/.27)
      const orbit=open*(1-t)
      for(let x=0;x<=columns;x++){
        const u=x/columns,edge=.009+.982*u
        const topX=point(track,i,0,edge),botX=point(track,i,2,edge)
        const topY=point(track,i,1,edge),botY=point(track,i,3,edge)
        const distance=point(track,i,4,edge)
        const phase=(i+u)*1.64+drift*1.7
        const wave=Math.sin(phase)
        const angle=turn+(i+edge-3.5)*(1.41+.59*closeGap)*Math.PI/images.length
        const near=Math.cos(angle),side=Math.sin(angle)
        const lens=1-.26*near
        const lighting=.94+.08*near+.085*Math.cos(angle*2+turn)
        for(let y=0;y<=rows;y++){
          const v=y/rows
          const bow=4*v*(1-v)
          const depth=distance-.045*bow
          const sx=mix(topX,botX,v)+(.02*drift+.009*bow*wave)/depth+intro*.07
          const sy=mix(topY,botY,v)+.014*wave+.02*lift+intro*(.28+.06*wave)
          const rx=radius*side*(.94+.13*(v-.5))/lens
          const ry=(ringHeight*(near-.26)+sheetHeight*(v-.5))/lens
          const ringX=w*.5+rx*cos-ry*sin
          const ringY=h*(mobile.matches ? .46 : .5)+ry*cos+rx*sin
          const px=mix(mix(sx*w,ringX,open),target.x+u*target.width,t)
          const py=mix(mix(sy*band+top-scroll*.29,ringY,open),target.y+v*target.height-scroll,t)
          const n=(y*(columns+1)+x)*6
          mesh[n]=px*2/w-1
          mesh[n+1]=1-py*2/h
          mesh[n+2]=mix(mix(depth,lens,open),1,t)+Math.abs(i-3)*.15*Math.sin(Math.PI*t)
          mesh[n+3]=u
          mesh[n+4]=v
          const shade=.985+.035*Math.cos(phase)-.07*bow*(distance-1)+.22*Math.max(0,distance-1.32)
          mesh[n+5]=mix(shade,1,t)+orbit*(lighting-shade)
        }
      }
      gl.bindTexture(gl.TEXTURE_2D,textures[i])
      gl.bufferSubData(gl.ARRAY_BUFFER,0,mesh)
      gl.drawElements(gl.TRIANGLES,triangles.length,gl.UNSIGNED_SHORT,0)
    }
  }
}

async function start(){
  if(wall.length!==7)return
  await Promise.all(images.map(img=>img.decode()))
  const gl=canvas.getContext('webgl2',{antialias:true,alpha:true})
  if(!gl)return
  const draw=renderer(gl)
  reel.classList.add('enhanced')
  let bounds,frame=0,active=true,from=performance.now()
  let dx=0,dy=0,ax=0,ay=0
  function measure(){
    const box=reel.getBoundingClientRect()
    const top=box.top+scrollY
    const w=box.width,band=sweep.offsetHeight
    const h=motion.matches?innerHeight:Math.max(innerHeight,top+band)
    const end=Math.floor(exhibit.getBoundingClientRect().top+scrollY-h*.04)
    const titleCenter=title.offsetTop+title.offsetHeight/2
    // The copy itself is transformed while scrolling. Measure its flow position from the hero.
    const copyTop=copy.parentElement.getBoundingClientRect().top+scrollY
    copy.style.transformOrigin='50% '+titleCenter+'px'
    const ratio=Math.min(devicePixelRatio,1.65,Math.sqrt(4300000/(w*h)),4096/h,4096/w)
    const targets=images.map(img=>{
      const r=img.parentElement.getBoundingClientRect()
      return {x:r.x-box.x,y:r.y+scrollY,width:r.width,height:img.offsetHeight}
    })
    bounds={w,h,band,targets,top,end,center:copyTop+titleCenter}
    canvas.style.height=h+'px'
    if(canvas.width!==Math.round(w*ratio))canvas.width=Math.round(w*ratio)
    if(canvas.height!==Math.round(h*ratio))canvas.height=Math.round(h*ratio)
    request()
  }
  function request(){
    if(!frame&&active&&!document.hidden)frame=requestAnimationFrame(render)
  }
  function render(now){
    frame=0
    if(!active||gl.isContextLost())return
    const {top,h,end,center}=bounds
    const still=!motion.matches
    const scroll=still?0:Math.max(0,scrollY)
    const p=clamp(scroll/end)
    const intro=motion.matches?(1-clamp((now-from)/1200))**4:0
    ax+=(dx-ax)*.10
    ay+=(dy-ay)*.10
    const landed=smooth((p-.975)/.025)
    const retreat=smooth(p/.235)
    const exit=smooth((p-.59)/.16)
    const travel=scroll+(h*(mobile.matches ? .46 : .5)-center)*retreat
    copy.classList.toggle('in-flight',p>0)
    copy.classList.toggle('receded',p>.09)
    copy.style.setProperty('--travel',Math.min(travel,end)+'px')
    copy.style.setProperty('--turn',tilt(p)*.77+'rad')
    copy.style.setProperty('--scale',(1-.49*smooth(p/.185))*(1-.6*exit))
    copy.style.setProperty('--detail',1-smooth(p/.095))
    copy.style.setProperty('--title',1-exit)
    reel.style.setProperty('--curve',1-smooth(p*5))
    reel.style.setProperty('--landed',still?1:landed)
    const captionStart=mobile.matches ? .81 : .87
    reel.style.setProperty('--caption',still?1:smooth((p-captionStart)/.115))
    reel.style.setProperty('--labels',still?1:smooth((p-.92)/.07))
    reel.classList.toggle('moving',!still&&landed<1)
    reel.classList.toggle('opening',!still&&p<=captionStart)
    canvas.hidden=landed>=1
    if(!canvas.hidden){
      canvas.style.transform='translate3d(0,'+(scroll-top)+'px,0)'
      draw(bounds,p,scroll,still?0:ax,still?0:ay,intro)
      canvas.style.opacity=1-landed
    }
    if(motion.matches&&p<1&&(intro>0||Math.abs(dx-ax)+Math.abs(dy-ay)>.002))request()
  }
  const observer=new IntersectionObserver(([entry])=>{active=entry.isIntersecting;request()},{rootMargin:'160px'})
  observer.observe(reel.parentElement)
  const sizes=new ResizeObserver(measure)
  sizes.observe(reel)
  sizes.observe(copy)
  addEventListener('resize',measure)
  addEventListener('scroll',()=>{if(motion.matches)request()},{passive:true})
  addEventListener('pageshow',measure)
  document.addEventListener('visibilitychange',request)
  motion.addEventListener('change',measure)
  document.querySelector('.hero').addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!motion.matches||scrollY>bounds.top+bounds.band)return
    dx=e.clientX/innerWidth*2-1
    dy=e.clientY/innerHeight*2-1
    request()
  })
  canvas.addEventListener('webglcontextlost',fallback)
  measure()
}
for(const image of wall){
  const link=image.parentElement
  link.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!motion.matches)return
    const r=link.getBoundingClientRect()
    link.style.setProperty('--tiltY',((e.clientX-r.x)/r.width-.5)*18+'deg')
    link.style.setProperty('--tiltX',(.5-(e.clientY-r.y)/r.height)*15+'deg')
  })
}
function fallback(){
  reel.classList.remove('enhanced')
  copy.classList.remove('in-flight','receded')
  canvas.hidden=true
}
start().catch(fallback)
