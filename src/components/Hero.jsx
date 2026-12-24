import React, { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, MapPin, Box, X } from 'lucide-react'
import { profile } from '../data'

const HeroScene = lazy(() => import('../HeroScene'))
const roles = ['AI', 'Full-stack', 'Backend']
class SceneBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false } }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? <p>3D is unavailable on this device.</p> : this.props.children }
}

export default function Hero() {
  const [frame, setFrame] = useState(0)
  const [sceneOpen, setSceneOpen] = useState(false)
  const stage = useRef(null)
  const dialog = useRef(null)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (media.matches) { setFrame(3); return }
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setFrame(index)
      if (index === 3) window.clearInterval(timer)
    }, 1350)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    if (sceneOpen && !dialog.current.open) dialog.current.showModal()
  }, [sceneOpen])
  function move(event) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || event.pointerType === 'touch') return
    const box = event.currentTarget.getBoundingClientRect()
    stage.current?.style.setProperty('--shift-x', ((event.clientX - box.left) / box.width - .5) * 12 + 'px')
    stage.current?.style.setProperty('--shift-y', ((event.clientY - box.top) / box.height - .5) * 8 + 'px')
  }
  function reset() {
    stage.current?.style.setProperty('--shift-x', '0px')
    stage.current?.style.setProperty('--shift-y', '0px')
  }
  return <section className="cinematic-hero" id="home" aria-labelledby="hero-title" onPointerMove={move} onPointerLeave={reset}>
    <div className="cinematic-art" ref={stage} aria-hidden="true"><img src="/assets/saurabh-hero.webp" alt=""/></div>
    <div className="cinematic-shade" aria-hidden="true"/>
    <div className="cinematic-content">
      <h1 id="hero-title" className="sr-only">Saurabh Kumar Yadav, Full-stack Developer</h1>
      {frame < 3 ? <div className="hero-sequence" key={'role-' + frame}>
        <p className="cinematic-role"><span>{roles[frame]}</span><br/>Developer</p>
        <span className="cinematic-line"/>
      </div> : <div className="hero-sequence" key="intro">
        <p className="cinematic-hello">HELLO</p>
        <p className="cinematic-name">I’M SAURABH YADAV</p>
        <span className="cinematic-line"/>
        <p className="cinematic-description">A full-stack developer based in Biratnagar, Nepal, building web applications and exploring AI integrations.</p>
      </div>}
      <div className="cinematic-actions">
        <a className="btn btn-primary" href="#projects">View my projects <ArrowUpRight size={17}/></a>
        <a className="btn btn-outline" href={profile.resume} download="Saurabh-Kumar-Yadav-CV.pdf">Download resume <Download size={17}/></a>
      </div>
    </div>
    {frame < 3 && <aside className="cinematic-intro">
      <p className="eyebrow">INTRODUCTION</p>
      <p>Full-stack developer focused on web applications and AI integrations.</p>
    </aside>}
    <div className="cinematic-bottom">
      <div className="hero-socials">
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={13}/></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={13}/></a>
      </div>
      <div className="cinematic-tools">
        <button type="button" onClick={() => setSceneOpen(true)}><Box size={16}/> 3D view</button>
        <a href="#about"><ArrowDown size={16}/> Explore</a>
      </div>
    </div>
    <dialog className="scene-dialog" ref={dialog} onClose={() => setSceneOpen(false)}>
      <button className="dialog-close" aria-label="Close 3D view" onClick={() => dialog.current.close()}><X size={20}/></button>
      <h2>Interactive 3D view</h2>
      {sceneOpen && <div className="scene-dialog-canvas"><SceneBoundary><Suspense fallback={<p>Loading 3D view…</p>}><HeroScene/></Suspense></SceneBoundary></div>}
    </dialog>
    <span className="hero-location"><MapPin size={14}/> {profile.location}</span>
  </section>
}
