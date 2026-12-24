import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import { profile } from '../data'

const OrbitScene = lazy(() => import('../OrbitScene'))
const roles = ['AI', 'Full-stack', 'Backend']
const smooth = (a,b,x) => { const t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t) }

class OrbitBoundary extends React.Component {
  constructor(props) { super(props); this.state={failed:false} }
  static getDerivedStateFromError() { return {failed:true} }
  componentDidCatch() { this.props.onFailure() }
  render() { return this.state.failed ? null : this.props.children }
}

function Actions() {
  return <div className="cinematic-actions">
    <a className="btn btn-primary" href="#projects">View my projects <ArrowUpRight size={17}/></a>
    <a className="btn btn-outline" href={profile.resume} download="Saurabh-Kumar-Yadav-CV.pdf">Download resume <Download size={17}/></a>
  </div>
}

export default function Hero() {
  const track=useRef(null)
  const progress=useRef(0)
  const [frame,setFrame]=useState(0)
  const [ready,setReady]=useState(false)
  const [active,setActive]=useState(true)
  const [motion,setMotion]=useState(()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [failed,setFailed]=useState(false)
  const markReady=useCallback(()=>setReady(true),[])
  const enabled=motion && !failed
  useEffect(()=>{
    const media=window.matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>setMotion(!media.matches)
    media.addEventListener('change',change)
    return ()=>media.removeEventListener('change',change)
  },[])
  useEffect(()=>{
    if (!motion) { setFrame(3); return }
    let i=0
    const timer=window.setInterval(()=>{i++;setFrame(i);if(i===3)window.clearInterval(timer)},1350)
    return ()=>window.clearInterval(timer)
  },[motion])
  useEffect(()=>{
    if (!enabled) return
    let raf=0
    const update=()=>{
      raf=0
      const el=track.current
      if(!el)return
      const rect=el.getBoundingClientRect()
      const p=Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height-window.innerHeight)))
      progress.current=p
      const scene=ready ? smooth(.22,.42,p) : 0
      const intro=ready ? smooth(.52,.66,p)*(1-smooth(.84,1,p)) : 0
      const opening=ready ? 1-smooth(.26,.40,p) : 1
      el.style.setProperty('--scene-opacity',String(scene))
      el.style.setProperty('--opening-opacity',String(opening))
      el.style.setProperty('--intro-opacity',String(intro))
      el.style.setProperty('--orbit-progress',String(p))
      el.dataset.phase=intro>.5?'intro':opening>.5?'opening':'transition'
    }
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(update)}
    const observer=new IntersectionObserver(entries=>setActive(entries[0].isIntersecting),{rootMargin:'100px'})
    observer.observe(track.current)
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    update()
    return ()=>{observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(raf)}
  },[enabled,ready])
  function fail() { setFailed(true); setReady(false) }
  return <section id="home" ref={track} className={'hero-track'+(enabled?' orbit-enabled':' orbit-static')+(ready?' orbit-ready':'')} aria-labelledby="hero-title" data-phase="opening">
    <div className="cinematic-hero orbit-stage">
      <h1 id="hero-title" className="sr-only">Saurabh Kumar Yadav, Full-stack Developer</h1>
      {enabled && <div className="orbit-canvas" aria-hidden="true">
        <OrbitBoundary onFailure={fail}><Suspense fallback={null}>
          <OrbitScene progress={progress} active={active} onReady={markReady}/>
        </Suspense></OrbitBoundary>
      </div>}
      <div className="cinematic-art orbit-art" aria-hidden="true"><img src="/assets/saurabh-hero.webp" alt=""/></div>
      <div className="cinematic-shade orbit-shade" aria-hidden="true"/>
      <div className="cinematic-content orbit-opening">
        {frame<3 ? <div className="hero-sequence" key={'role-'+frame}>
          <p className="cinematic-role"><span>{roles[frame]}</span><br/>Developer</p><span className="cinematic-line"/>
        </div> : <div className="hero-sequence" key="hello">
          <p className="cinematic-hello">HELLO</p><p className="cinematic-name">I’M SAURABH YADAV</p><span className="cinematic-line"/>
          <p className="cinematic-description">A full-stack developer based in Biratnagar, Nepal, building web applications and exploring AI integrations.</p>
        </div>}
        <Actions/>
      </div>
      {frame<3 && <aside className="cinematic-intro orbit-aside"><p className="eyebrow">INTRODUCTION</p><p>Full-stack developer focused on web applications and AI integrations.</p></aside>}
      <div className="cinematic-content orbit-introduction">
        <p className="cinematic-hello">HELLO</p><p className="cinematic-name">I’M SAURABH YADAV</p><span className="cinematic-line"/>
        <p className="cinematic-description">A full-stack developer based in Biratnagar, Nepal, building web applications and exploring AI integrations.</p>
        <Actions/>
      </div>
      <div className="cinematic-bottom">
        <div className="hero-socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={13}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={13}/></a>
        </div>
        <div className="cinematic-tools"><span className="orbit-hint"><ArrowDown size={15}/> Scroll to orbit</span><a href="#about">Skip intro</a></div>
      </div>
      <div className="orbit-indicator" aria-hidden="true"><span/></div>
    </div>
  </section>
}

