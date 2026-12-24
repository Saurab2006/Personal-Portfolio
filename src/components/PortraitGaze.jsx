import React, { useEffect, useRef } from 'react'

// Coordinates are in the original portrait's 1672 × 941 pixel space.
const eyes = [
  {
    upper:[[740,300],[750,296],[760,290],[770,284],[780,280],[790,279],[800,280],[810,283],[820,287],[826,290]],
    lower:[[740,300],[750,298],[760,299],[770,301],[780,301],[790,300],[800,298],[810,295],[820,292],[826,290]]
  },
  {
    upper:[[897,294],[907,288],[917,285],[927,283],[937,284],[947,287],[957,292],[967,297],[978,302]],
    lower:[[897,294],[907,298],[917,301],[927,304],[937,305],[947,305],[957,304],[967,302],[978,302]]
  }
]
const box={x:730,y:270,w:260,h:42}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)}
function boundary(points,x) {
  if(x<=points[0][0]) return points[0][1]
  for(let i=1;i<points.length;i++){
    const [bx,by]=points[i], [ax,ay]=points[i-1]
    if(x<=bx) return ay+(by-ay)*(x-ax)/(bx-ax)
  }
  return points[points.length-1][1]
}

export default function PortraitGaze({ reduced }) {
  const canvas=useRef(null)
  useEffect(()=>{
    if(reduced || !canvas.current) return
    const element=canvas.current
    const ctx=element.getContext('2d')
    if(!ctx) return
    const image=new Image()
    let raf=0, ready=false, visible=true, disposed=false
    let x=0,y=0,tx=0,ty=0,source,output,weights
    const render=()=>{
      raf=0
      if(!ready || !visible || document.hidden || disposed) return
      x+=(tx-x)*.16
      y+=(ty-y)*.16
      if(Math.abs(x)+Math.abs(y)<.004 && tx===0 && ty===0){
        x=0;y=0
        ctx.clearRect(box.x,box.y,box.w,box.h)
        return
      }
      const data=output.data, original=source.data
      data.fill(0)
      for(const {px,py,weight,upper,lower} of weights){
        const sx=clamp(px-x*3.6*weight,upper[0][0]+.5,upper[upper.length-1][0]-.5)
        const top=boundary(upper,sx), bottom=boundary(lower,sx)
        const sy=clamp(py-y*1.7*weight,top+.15,Math.max(top+.15,bottom-.15))
        const fx=sx-box.x, fy=sy-box.y
        const ix=Math.floor(fx), iy=Math.floor(fy), dx=fx-ix, dy=fy-iy
        const dest=((py-box.y)*box.w+px-box.x)*4
        const src=(iy*box.w+ix)*4
        for(let c=0;c<3;c++){
          const a=original[src+c]*(1-dx)+original[src+4+c]*dx
          const b=original[src+box.w*4+c]*(1-dx)+original[src+box.w*4+4+c]*dx
          data[dest+c]=a*(1-dy)+b*dy
        }
        data[dest+3]=Math.round(255*weight)
      }
      ctx.putImageData(output,box.x,box.y)
      if(Math.abs(tx-x)+Math.abs(ty-y)>.001) raf=requestAnimationFrame(render)
    }
    const schedule=()=>{
      if(!raf && ready && visible && !document.hidden && !disposed) raf=requestAnimationFrame(render)
    }
    image.onload=()=>{
      if(disposed) return
      const scratch=document.createElement('canvas')
      scratch.width=box.w;scratch.height=box.h
      const c=scratch.getContext('2d',{willReadFrequently:true})
      if(!c) return
      c.drawImage(image,-box.x,-box.y)
      source=c.getImageData(0,0,box.w,box.h)
      output=ctx.createImageData(box.w,box.h)
      weights=[]
      for(const {upper,lower} of eyes){
        const left=upper[0][0], right=upper[upper.length-1][0]
        for(let px=left+1;px<right;px++){
          const top=boundary(upper,px), bottom=boundary(lower,px)
          for(let py=Math.ceil(top+1);py<bottom-1;py++){
            const weight=smooth(0,3,px-left)*smooth(0,3,right-px)*
              smooth(0,2,py-top)*smooth(0,2,bottom-py)
            if(weight>0) weights.push({px,py,weight,upper,lower})
          }
        }
      }
      ready=true
      schedule()
    }
    image.src='/assets/saurabh-hero.webp'
    const move=event=>{
      if(event.pointerType==='touch') return
      const rect=element.closest('.film-front')?.getBoundingClientRect()
      if(!rect) return
      tx=clamp((event.clientX-rect.left-rect.width*.5)/(rect.width*.5),-1,1)
      ty=clamp((event.clientY-rect.top-rect.height*.34)/(rect.height*.5),-1,1)
      schedule()
    }
    const reset=()=>{tx=0;ty=0;schedule()}
    const observer=new IntersectionObserver(entries=>{
      visible=entries[0].isIntersecting
      if(visible) schedule()
    })
    observer.observe(element)
    window.addEventListener('pointermove',move,{passive:true})
    window.addEventListener('blur',reset)
    document.documentElement.addEventListener('pointerleave',reset)
    document.addEventListener('visibilitychange',schedule)
    return ()=>{
      disposed=true
      image.onload=null
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('pointermove',move)
      window.removeEventListener('blur',reset)
      document.documentElement.removeEventListener('pointerleave',reset)
      document.removeEventListener('visibilitychange',schedule)
      ctx.clearRect(box.x,box.y,box.w,box.h)
    }
  },[reduced])
  return <canvas ref={canvas} className="blink-overlay gaze-overlay" width={1672} height={941} aria-hidden="true"/>
}
