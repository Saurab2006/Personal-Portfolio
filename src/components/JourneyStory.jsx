import React, { useEffect, useRef } from 'react'
import { ArrowUpRight, BookOpen, BriefcaseBusiness, Code2, GraduationCap, Sparkles } from 'lucide-react'
import { journey } from '../data'

const chapters = [
  {
    label: 'School years',
    title: 'Grade 10 & +2',
    place: 'Bal Kalyan Vidya Mandir',
    description: 'My academic journey began at BKVM, where I completed Grade 10 and +2.',
    image: '/assets/bkvm-campus.webp',
    alt: 'Bal Kalyan Vidya Mandir campus',
    icon: BookOpen,
  },
  {
    label: 'Computer science',
    title: 'BSc (Hons) Computer Science',
    place: 'Biratnagar International College',
    description: 'I’m currently studying computer science at BIC, building on my interest in software development through coursework and projects.',
    image: '/assets/bic-campus.webp',
    alt: 'Biratnagar International College campus',
    icon: GraduationCap,
  },
  {
    label: 'Practical experience',
    title: 'Development Platform Intern',
    place: 'Biratnagar International College',
    description: journey.find(item => item.type === 'Experience')?.description || 'Practical development experience at BIC.',
    kind: 'workspace',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Looking ahead',
    title: 'The next chapter',
    place: 'Always learning',
    description: 'I’m looking forward to building more full-stack applications, exploring AI and machine learning, and growing as a software engineer.',
    kind: 'future',
    icon: Sparkles,
  },
]

function ChapterArtwork({ chapter }) {
  if (chapter.image) return <div className="story-photo">
    <img src={chapter.image} alt={chapter.alt} width="720" height="400" loading="lazy"/>
    <span className="story-photo-line" aria-hidden="true"/>
  </div>
  if (chapter.kind === 'workspace') return <div className="story-art story-workspace" aria-hidden="true">
    <div className="story-terminal">
      <div className="terminal-bar"><i/><i/><i/><span>development</span></div>
      <div className="terminal-content"><Code2 size={28}/><span>Backend APIs</span><span>React interfaces</span><span>Database integration</span></div>
    </div>
  </div>
  return <div className="story-art story-future" aria-hidden="true">
    <div className="future-orbit orbit-one"/><div className="future-orbit orbit-two"/><div className="future-orbit orbit-three"/>
    <span className="future-center"><ArrowUpRight size={34}/></span>
  </div>
}

export default function JourneyStory() {
  const root=useRef(null)
  useEffect(()=>{
    const el=root.current
    if(!el || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },{threshold:.12,rootMargin:'0px 0px -4% 0px'})
    el.querySelectorAll('.story-step').forEach(step=>observer.observe(step))
    el.classList.add('story-observe')
    return ()=>{observer.disconnect();el.classList.remove('story-observe')}
  },[])
  return <div className="journey-story" ref={root}>
    <ol className="story-list">
      {chapters.map((chapter,index)=>{
        const Icon=chapter.icon
        return <li className="story-step" key={chapter.title}>
          <div className="story-marker" aria-hidden="true"><Icon size={19}/></div>
          <div className="story-layout">
            <div className="story-copy">
              <p className="story-label"><span>{String(index+1).padStart(2,'0')}</span> {chapter.label}</p>
              <h3>{chapter.title}</h3>
              <p className="story-place">{chapter.place}</p>
              <p className="story-description">{chapter.description}</p>
            </div>
            <div className="story-visual"><ChapterArtwork chapter={chapter}/></div>
          </div>
        </li>
      })}
    </ol>
  </div>
}
