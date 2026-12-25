// The picture remains visible until a full frame is ready. No remote media or tracking.
const stage=document.querySelector('.scene')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const poster=stage.querySelector('img')
const control=stage.querySelector('button')
const canvas=stage.querySelector('canvas')

async function enhance(){
  if(motion.matches||navigator.connection?.saveData||!window.WebGL2RenderingContext)return
  await poster.decode()
  const landscape=new Image()
  landscape.src='/media/horizon.webp'
  const [{createView}]=await Promise.all([import('./cove.js'),landscape.decode()])
  const draw=createView(canvas,landscape)
  if(!draw||motion.matches)return
  let paused=false,visible=false,broken=false,last=0,frame=0,clock=0,progress=0,slow=0
  const hide=()=>{
    cancelAnimationFrame(frame)
    stage.classList.remove('moving')
    control.hidden=true
  }
  const stop=()=>{broken=true;hide()}
  const animate=now=>{
    if(broken||motion.matches||!visible||paused||document.hidden)return
    frame=requestAnimationFrame(animate)
    const dt=last ? now-last : 0
    if(dt&&dt<32)return
    // Keep the sharp still on low-power devices that struggle to draw the scene.
    slow=dt>92?slow+1:0
    if(slow>7)return stop()
    last=now
    clock+=Math.min(64,dt)*.00062
    const target=Math.min(1,scrollY/(innerHeight*.68))
    progress+=(target-progress)*.13
    draw(clock,progress)
    stage.classList.add('moving')
    control.hidden=false
  }
  const resume=()=>{
    cancelAnimationFrame(frame)
    last=0
    if(motion.matches||broken)return hide()
    if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(animate)
  }
  const resize=()=>{
    const {width:w,height:h}=canvas.getBoundingClientRect()
    const scale=Math.min(devicePixelRatio,2,Math.sqrt(1540000/(w*h)))
    canvas.width=Math.round(scale*w)
    canvas.height=Math.round(scale*h)
    if(paused)draw(clock,progress)
    resume()
  }
  new ResizeObserver(resize).observe(canvas)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume()}).observe(stage)
  document.addEventListener('visibilitychange',resume)
  motion.addEventListener('change',resume)
  canvas.addEventListener('webglcontextlost',stop)
  control.addEventListener('click',()=>{
    paused=!paused
    control.querySelector('span').textContent=paused?'Play motion':'Pause motion'
    control.classList.toggle('paused',paused)
    resume()
  })
}
enhance().catch(()=>{control.hidden=true;stage.classList.remove('moving')})
