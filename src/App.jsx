import React, { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight, Github, Linkedin, GraduationCap, BriefcaseBusiness, MapPin } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectGallery from './components/ProjectGallery'
import Contact from './components/Contact'
import Highlights from './components/Highlights'
import Skills from './components/Skills'
import { profile, navigation, journey, projects } from './data'
import './style.css'

function currentProject() {
  const match = window.location.hash.match(/^#project\/([^/]+)$/)
  return match ? projects.find(p => p.slug === match[1]) || null : null
}

export default function App() {
  const [active, setActive] = useState('home')
  const [selected, setSelected] = useState(currentProject)
  useEffect(() => {
    const hash = event => { if (currentProject() && event.oldURL && !new URL(event.oldURL).hash.startsWith('#project/')) window.history.replaceState({ portfolioProject: true }, '', window.location.href); setSelected(currentProject()) }
    let frame = 0
    const update = () => {
      frame = 0
      let current = 'home'
      for (const [id] of navigation) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= 180) current = id
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) current = 'contact'
      setActive(current)
    }
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('hashchange', hash)
    window.addEventListener('scroll', scroll, { passive: true })
    window.addEventListener('resize', scroll)
    update()
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('entered'); observer.unobserve(entry.target) }
    }), { threshold: .08 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => {
      window.removeEventListener('hashchange', hash)
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('resize', scroll)
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])
  function closeProject() {
    if (window.history.state?.portfolioProject) { window.history.back(); return }
    window.history.replaceState(null, '', '#projects')
    setSelected(null)
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header active={active}/>
    <main id="main" tabIndex="-1">
      <Hero/>
      <section id="about" className="section about-section">
        <div className="wrap about-layout">
          <div className="reveal"><p className="eyebrow"><span className="line-mark"/> 01 / ABOUT</p><h2>About me<span>.</span></h2></div>
          <div className="about-copy reveal">
            <p className="lead">I’m a full-stack developer with a background in computer science, based in Biratnagar, Nepal.</p>
            <p>My work spans React interfaces, backend APIs and databases. During my internship at Biratnagar International College, I worked with a team on college software and connected APIs to frontend applications using JSON.</p>
            <p>I’m interested in building useful software, exploring AI integrations and improving the way applications handle information.</p>
            <div className="location-line"><MapPin size={16}/> Biratnagar, Nepal</div>
          </div>
        </div>
      </section>
      <section id="journey" className="section journey-section">
        <div className="wrap">
          <div className="section-heading reveal"><div><p className="eyebrow"><span className="line-mark"/> 02 / EXPERIENCE & EDUCATION</p><h2>My journey<span>.</span></h2></div><p>Academic study and practical development experience.</p></div>
          <div className="timeline">{journey.map((item, index) => <article className="timeline-item reveal" key={item.title}>
            <div className="timeline-icon">{index === 0 ? <BriefcaseBusiness size={19}/> : <GraduationCap size={20}/>}</div>
            <div className="timeline-copy"><div className="timeline-meta"><span>{item.type}</span><span>{item.time}</span></div>
              <h3>{item.title}</h3><p className="timeline-place">{item.place}</p><p>{item.description}</p>
            </div>
          </article>)}</div>
        </div>
      </section>
      <section id="skills" className="section skills-section">
        <div className="wrap">
          <div className="section-heading reveal"><div><p className="eyebrow"><span className="line-mark"/> 03 / TECHNICAL SKILLS</p><h2>My toolkit<span>.</span></h2></div><p>Technologies and tools from my studies and project work.</p></div>
          <Skills/>
        </div>
      </section>
      <ProjectGallery selected={selected} onClose={closeProject}/>
      <Highlights/>
      <Contact/>
    </main>
    <footer className="site-footer"><div className="wrap footer-inner">
      <a className="brand" href="#home"><span className="brand-mark">S<span>Y</span></span><span className="brand-name">Saurabh<span>Yadav</span></span></a>
      <nav className="footer-nav" aria-label="Footer navigation"><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav>
      <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href="#home" className="back-top">Back to top <ArrowUp size={15}/></a></div>
      <span className="copyright">© {new Date().getFullYear()} {profile.name}</span>
    </div></footer>
  </>
}




