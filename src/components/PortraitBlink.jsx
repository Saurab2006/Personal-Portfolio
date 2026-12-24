import React, { useEffect, useRef } from 'react'

const frames = 24
const origin = [730,266]
const width = 1672
const height = 941

// The portrait stays static. Only the small eyelid patches are painted.
export default function PortraitBlink({ reduced }) {
  const canvas = useRef(null)
  useEffect(() => {
    if (reduced || !canvas.current) return
    const element = canvas.current
    const ctx = element.getContext('2d')
    if (!ctx) return
    let stopped = false, raf = 0, timer = 0, last = 0, visible = true
    const images = []
    const clear = () => {
      ctx.clearRect(0,0,width,height)
      last = 0
    }
    const schedule = () => {
      if (stopped) return
      timer = window.setTimeout(blink, 4200 + Math.random()*2800)
    }
    function blink() {
      if (stopped) return
      if (document.hidden || !visible) { clear(); schedule(); return }
      const start = performance.now()
      function tick(now) {
        if (stopped || document.hidden || !visible) { clear(); schedule(); return }
        const t = (now-start)/1000
        let amount = 0
        if (t < .24) {
          const u=t/.24
          amount = u*u*(3-2*u)
        } else if (t < .32) amount=1
        else if (t < .64) {
          const u=(t-.32)/.32
          amount = 1-u*u*(3-2*u)
        } else { clear(); schedule(); return }
        const frame = Math.round(amount*frames)
        if (frame !== last) {
          clear()
          if (frame && images[frame]) ctx.drawImage(images[frame],...origin)
          last=frame
        }
        raf=requestAnimationFrame(tick)
      }
      raf=requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(entries => {
      visible=entries[0].isIntersecting
    })
    observer.observe(element)
    const loads=Array.from({length:frames},(_,i)=>new Promise(resolve=>{
      const image=new Image()
      images[i+1]=image
      image.onload=()=>resolve(true)
      image.onerror=()=>resolve(false)
      image.src='/assets/blink/'+String(i+1).padStart(2,'0')+'.webp'
    }))
    Promise.all(loads).then(results=>{
      if (!stopped && results.every(Boolean)) timer=window.setTimeout(blink,2600)
    })
    return ()=>{
      stopped=true
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      observer.disconnect()
      clear()
    }
  },[reduced])
  return <canvas ref={canvas} className="blink-overlay" width={width} height={height} aria-hidden="true"/>
}
