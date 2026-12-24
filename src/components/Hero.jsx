import React, { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import { profile } from '../data'
import CinematicWorkspace from './CinematicWorkspace'
import PortraitBlink from './PortraitBlink'
import PortraitGaze from './PortraitGaze'

const ease = (a,b,x) => {
  const t=Math.min(1,Math.max(0,(x-a)/(b-a)))
  return t*t*(3-2*t)
}

export default function Hero() {
  const track=useRef(null)
  const [reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)')
    const change=()=>setReduced(query.matches)
    query.addEventListener('change',change)
    return ()=>query.removeEventListener('change',change)
  },[])
  useEffect(()=>{
    const el=track.current
    let raf=0
    const update=()=>{
      raf=0
      const rect=el.getBoundingClientRect()
      const p=reduced ? 0 : Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height-window.innerHeight)))
      const pull=ease(.03,.43,p)
      const rear=ease(.48,.70,p)
      const leave=ease(.88,1,p)
      const vars={ '--pull':pull, '--rear':rear, '--leave':leave, '--progress':p,
        '--role':1-ease(.17,.32,p), '--hello':ease(.30,.43,p)*(1-leave) }
      Object.entries(vars).forEach(([key,value])=>el.style.setProperty(key,String(value)))
      el.dataset.copy=p<.25?'role':p<.39?'between':'hello'
    }
    const schedule=()=>{if(!raf)raf=requestAnimationFrame(update)}
    update()
    window.addEventListener('scroll',schedule,{passive:true})
    window.addEventListener('resize',schedule)
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule)}
  },[reduced])
  return <section id="home" ref={track} className={'film-track'+(reduced?' film-reduced':'')} aria-labelledby="hero-title" data-copy="role">
    <div className="film-stage">
      <h1 id="hero-title" className="sr-only">Saurabh Kumar Yadav — Full-stack Developer</h1>
      <div className="film-front" aria-hidden="true"><div className="film-portrait-plane"><img src="/assets/saurabh-hero.webp" alt="" fetchPriority="high"/><PortraitGaze reduced={reduced}/><PortraitBlink reduced={reduced}/></div></div>
      <CinematicWorkspace/>
      <div className="film-vignette" aria-hidden="true"/>
      <div className="film-role">
        <p className="film-kicker"><span/> SAURABH KUMAR YADAV</p>
        <p className="film-title"><span>Full-stack</span><br/>Developer</p>
        <span className="film-rule"/>
      </div>
      <aside className="film-aside">
        <span className="film-rule"/>
        <p className="film-aside-title">Building for the web.<br/>Exploring AI.</p>
        <p>Full-stack development, thoughtful interfaces and practical software.</p>
      </aside>
      <div className="film-hello">
        <p className="film-kicker"><span/> THE DEVELOPER</p>
        <p className="film-hello-title">Hello<span>.</span></p>
        <p className="film-name">I’m Saurabh Yadav</p>
        <p className="film-summary">A full-stack developer based in Biratnagar, Nepal, interested in building useful web applications and exploring AI integrations.</p>
        <a className="btn btn-primary" href="#projects">View my projects <ArrowUpRight size={17}/></a>
      </div>
      <div className="film-bottom">
        <div className="film-socials">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
          <a href={profile.resume} download="Saurabh-Kumar-Yadav-CV.pdf" aria-label="Download resume"><Download size={18}/></a>
        </div>
        <div className="film-scroll"><ArrowDown size={15}/> <span>Scroll to explore</span></div>
      </div>
      <div className="film-progress" aria-hidden="true"><span/></div>
    </div>
  </section>
}



