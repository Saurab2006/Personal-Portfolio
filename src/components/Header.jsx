import React, { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation, profile } from '../data'

export default function Header({ active }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 32)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    const close = event => { if (event.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return <header className={scrolled ? "site-header is-scrolled" : "site-header at-top"}>
    <div className="header-inner wrap">
      <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label={profile.name + ' home'}>
        <span className="brand-mark">S<span>Y</span></span><span className="brand-name">Saurabh<span>Yadav</span></span>
      </a>
      <button className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button>
      <nav id="main-nav" className={open ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
        {navigation.map(([id, label]) => <a key={id} href={'#' + id} className={active === id ? 'active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </div>
  </header>
}
