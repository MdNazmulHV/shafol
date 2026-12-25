// Authoring only. The panorama is computed once and shipped as a single small texture.
// Run from website-flagship with the optional art tools described in README.md.
import sharp from '../../.preview/node_modules/sharp/lib/index.js'
import {mkdir} from 'node:fs/promises'

const W=4096, H=768, size=1024, pixels=Buffer.alloc(W*H*3)
let seed=395483
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296
const values=Float32Array.from({length:256*256},rand)
const mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>Math.max(0,Math.min(1,x))
const smooth=x=>x*x*(3-2*x)
function noise(x,y) {
  const i=Math.floor(x),j=Math.floor(y), u=smooth(x-i), v=smooth(y-j)
  const a=i&255,b=(i+1)&255,c=(j&255)*256,d=((j+1)&255)*256
  return mix(mix(values[a+c],values[b+c],u),mix(values[a+d],values[b+d],u),v)
}
function fbm(x,y,n) {
  let res=0,amp=.54
  for(let k=0;k<n;k++){
    res+=amp*noise(x,y)
    const t=x*1.72+y*1.19+46
    y=y*1.72-x*1.19+24
    x=t
    amp*=.486
  }
  return res
}
function rgb(a,b,t){return a.map((c,j)=>mix(c,b[j],clamp(t)))}
const write=(idx,c,v=0)=>{
  for(let k=0;k<3;k++)pixels[idx+k]=Math.max(0,Math.min(255,Math.round(c[k]+v)))
}
for(let j=0;j<H;j++) {
  const y=(H-j)/size
  const near=rgb([255,236,204],[105,197,239],1-Math.exp(-y*7.3))
  const blue=rgb(near,[235,248,252],smooth(clamp((y-.135)/.455)))
  for(let i=0;i<W;i++){
    const x=(i-W/2)/size
    const idx=(j*W+i)*3
    const haze= Math.exp(-x*x*1.55-y*y*7)
    const light=Math.exp(-x*x*6-y*y*51)
    let c=rgb(blue,[228,247,253],haze*.7+.09)
    c=rgb(c,[255,215,159],light*.9)
    if(y<.56) {
      const layer=y+.119
      const u=x/layer*1.27+5.2,v=1.94/layer+21
      const body=fbm(u,v,7)*.72+fbm(u*.67,v*.78,5)*.25
      const density=smooth(clamp((body-.46)*4.8))*clamp((.53-y)*3.5)
      const cumulus=fbm(x*4.1+130,y*9.2-18,7)
      const bank=smooth(clamp((cumulus-.40-y*.52)*5.7))*clamp((.34-y)*4.5)
      const cirrus=smooth(clamp((fbm(x*1.84+11,y*27+x*.74,5)-.49)*3.6))*clamp((.55-y)*3)
      const shadow=(1-smooth(clamp((body-.5)*6)))*bank*.3
      const clouds=rgb(rgb([255,254,245],[255,222,183],light),[128,178,205],shadow)
      c=rgb(c,clouds,Math.max(bank*.97,density*.92,cirrus*.42))
    }
    write(idx,c,(rand()-.5)*1.7)
  }
}

// Receding layers of flooded terrain. Each ridge is a height field with directional
// sunlight, atmospheric scattering and a thin bank of mist at the waterline.
const layers=[
  [.015,.08,.093,.115,[146,181,197],17],
  [.13,.235,.157,.17,[108,166,191],36],
  [.42,.322,.181,.22,[57,142,176],86],
  [.59,.685,.223,.216,[20,114,150],50],
  [.83,.854,.178,.164,[7,88,109],108],
  [1.097,1.18,.136,.19,[7,62,82],204]
]
for(let l=0;l<layers.length;l++){
  const row=layers[l]
  for(const side of [-1,1]){
    const start=row[side===1?1:0],height=row[side===1?3:2], s=row[5]+side*11.4
    const previous=new Float32Array(W/2)
    const filled=new Uint16Array(W/2).fill(H)
    for(let z=168;z>=0;z--){
      const depth=z/168
      let prev=0
      for(let i=0;i<W/2;i++){
        const x=i/size
        if (x<start-.05) continue
        let u=x-start-.21*depth
        const envelope=smooth(clamp((u+.04)/(.68-l*.043)))
        const base=fbm(x*3.5+s,depth*1.55+s,6)
        const ridge=Math.abs(.51-fbm(x*6.6+depth*.7+s,depth*1.61+s+52,5))
        const noiseHeight=base*.84+ridge*.45+noise(x*1.4,s)*.24
        const h=height*(envelope*.69+Math.min(Math.max(u,0)*2,.44))*(.25+noiseHeight*1.31)
                 +height*(.145*noise(x*11,s+depth*2)+.067*noise(x*32,s+depth*6))*clamp(u*11)
                 -height*(depth**1.7)*1.38-.009
        const slope=(h-prev)*size
        const normal=(previous[i]-h)*168
        prev=h;previous[i]=h
        const j0=H-h*size|0, j1=filled[i]
        if (j0>=j1)continue
        filled[i]=j0
        const sun=clamp(.27+slope*.28+normal*.43)
        const scatter=clamp(1.11-x*.76)*.7
        const front=rgb(row[4],[4,47,67],depth*.46)
        const lit=rgb(front,[224,217,170],sun*.20)
        const baseTone=rgb(lit,[253,234,207],scatter)
        const col=W/2+(side===1?i:-i-1)
        for(let j=j0;j<j1;j++){
          if(j>=H)break
          const idx=(j*W+col)*3,alt=(H-j)/size
          const fog=(1-smooth(clamp(alt*10)))*(.61-.092*l)
          const mist=clamp(fog+.08*(1-depth)+.4*clamp(1-x*2.55))
          const tone=((rand()-.5)*7+(noise(x*210+alt*64,alt*63)-.5)*11)*(1-mist)
          for(let k=0;k<3;k++)pixels[idx+k]=Math.max(0,Math.min(255,Math.round(
            mix(baseTone[k],(k===0?196:k===1?224:227),mist)+tone
          )))
        }
      }
    }
  }
}
await mkdir('flagship/media',{recursive:true})
await sharp(pixels,{raw:{width:W,height:H,channels:3}}).resize(3600).webp({quality:93}).toFile('flagship/media/horizon.webp')
