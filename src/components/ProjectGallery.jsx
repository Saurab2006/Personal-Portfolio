import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, Github, ExternalLink, X } from 'lucide-react'
import { projects } from '../data'

const filters = ['All', 'Web', 'AI', 'Desktop', 'Creative']

function ProjectVisual({ project }) {
  return <div className={'project-visual visual-' + project.art}>
    <img src={project.image} alt={project.imageAlt} loading="lazy" width="1200" height="650"/>
    {project.imageCaption?.startsWith('Concept artwork') && <span className="visual-label">Concept artwork</span>}
  </div>
}

function ProjectDialog({ project, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { dialog.close(); document.body.style.overflow = previous }
  }, [])
  return <dialog ref={ref} className="project-dialog" aria-labelledby="dialog-title" onCancel={e => {e.preventDefault(); onClose()}} onClick={e => {if (e.target === e.currentTarget) onClose()}}>
    <div className="dialog-content">
      <button className="dialog-close" type="button" aria-label="Close project details" onClick={onClose} autoFocus><X size={20}/></button>
      <div className="dialog-heading"><p className="eyebrow">{project.kind}</p><h2 id="dialog-title">{project.name}</h2><p>{project.description}</p></div>
      <ProjectVisual project={project}/>
      {project.imageCaption && <p className="image-caption">{project.imageCaption}</p>}
      <div className="dialog-body">
        <div className="detail-columns"><div><h3>Problem</h3><p>{project.problem}</p></div><div><h3>Objective</h3><p>{project.objective}</p></div></div>
        <h3>Key features</h3><ul>{project.features.map(f => <li key={f}>{f}</li>)}</ul>
        <h3>Technologies</h3><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div>
        <h3>My contribution</h3><p>{project.contribution}</p>
        <div className="dialog-links">
          {project.repo && <a className="btn btn-primary" href={project.repo} target="_blank" rel="noreferrer"><Github size={16}/> Repository <ArrowUpRight size={15}/></a>}
          {project.demo && <a className="btn btn-outline" href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live site</a>}
          {!project.repo && <p>Public repository unavailable.</p>}
        </div>
      </div>
    </div>
  </dialog>
}

export default function ProjectGallery({ selected, onClose }) {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter(p => filter === 'All' || p.category === filter)
  return <section id="projects" className="section projects-section">
    <div className="wrap">
      <div className="section-heading reveal"><div><p className="eyebrow"><span className="line-mark"/> 04 / SELECTED WORK</p><h2>Project gallery<span>.</span></h2></div><p>Applications, experiments and systems from my development journey.</p></div>
      <div className="filters" aria-label="Filter projects">{filters.map(f => <button type="button" key={f} aria-pressed={filter === f} className={filter === f ? 'filter active' : 'filter'} onClick={() => setFilter(f)}>{f}</button>)}</div>
      <div className="project-grid">
        {visible.map((p, i) => <article className="project-card" key={p.slug}>
          <a className="visual-link" href={'#project/' + p.slug} aria-label={'View details for ' + p.name}><ProjectVisual project={p}/></a>
          <div className="card-content">
            <p className="card-kicker"><span>{p.kind}</span><span>0{projects.indexOf(p) + 1}</span></p>
            <h3><a href={'#project/' + p.slug}>{p.name}</a></h3>
            <p className="card-description">{p.description}</p>
            <div className="tags">{p.stack.map(t => <span key={t}>{t}</span>)}</div>
            <div className="card-actions"><a href={'#project/' + p.slug}>View details <ArrowRight size={15}/></a>{p.repo && <a href={p.repo} target="_blank" rel="noreferrer" aria-label={'Open ' + p.name + ' repository'}><Github size={17}/></a>}{p.demo && <a href={p.demo} target="_blank" rel="noreferrer" aria-label={'Open ' + p.name + ' live site'}><ExternalLink size={17}/></a>}</div>
          </div>
        </article>)}
      </div>
      {selected && <ProjectDialog key={selected.slug} project={selected} onClose={onClose}/>}
    </div>
  </section>
}

