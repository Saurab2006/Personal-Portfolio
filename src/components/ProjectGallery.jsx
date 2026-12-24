import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, Github, ExternalLink, X } from 'lucide-react'
import { projects } from '../data'

const filters = ['All', 'Web', 'AI', 'Desktop', 'Creative']

function Illustration({ project }) {
  const id = 'art-' + project.slug
  const paint = 'url(#' + id + ')'
  const common = { fill: 'none', stroke: '#70b4ff', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return <svg viewBox="0 0 480 260" className="illustration" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#8cc8ff"/><stop offset="1" stopColor="#3875e8"/></linearGradient>
      <pattern id={id + '-grid'} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M 24 0 L 0 0 0 24" fill="none" stroke="#8db8ff" strokeOpacity=".14"/></pattern>
    </defs>
    <rect width="480" height="260" fill={'url(#' + id + '-grid)'}/>
    <g opacity=".45" {...common}><circle cx="240" cy="130" r="94" strokeDasharray="2 7"/><path d="M32 130h50m316 0h50M240 12v16m0 204v16"/></g>
    {project.art === 'report' && <g>
      <g transform="rotate(-9 235 128)"><rect x="167" y="38" width="138" height="184" rx="10" fill="#18385c" stroke="#497ab1"/><rect x="176" y="31" width="138" height="184" rx="10" fill="#102946" stroke="#6098dc" strokeWidth="1.5"/>
      <path d="M194 56h52m-52 12h83" {...common} opacity=".7"/><rect x="192" y="86" width="105" height="52" rx="5" fill="#173e65"/>
      <path d="M198 113h15l6-12 9 25 9-19 7 6h12l5-9 7 12h22" {...common}/><path d="M194 154h86m-86 13h69m-69 13h77" {...common} opacity=".55"/></g>
      <path d="M338 49q3 15 17 18-14 3-17 18-3-15-17-18 14-3 17-18" fill={paint}/>
    </g>}
    {project.art === 'student' && <g>
      <g transform="rotate(-8 230 130)"><rect x="130" y="53" width="182" height="143" rx="10" fill="#102d50" stroke="#5e9ae8" strokeWidth="2"/>
      <rect x="145" y="69" width="38" height="38" rx="19" fill="#255993"/><circle cx="164" cy="81" r="7" fill="#91c4ff"/><path d="M151 101q13-18 26 0" fill="#91c4ff"/>
      <path d="M198 76h85m-85 13h60m-108 41h139m-139 14h114m-114 14h127" {...common} opacity=".7"/></g>
      <g transform="rotate(10 309 160)"><rect x="263" y="132" width="95" height="61" rx="8" fill="#224f87" stroke="#8fc8ff"/><path d="m276 156 20-10 20 10-20 10-20-10m8 5v10q12 9 24 0v-10" {...common}/></g>
    </g>}
    {project.art === 'hospital' && <g>
      <rect x="146" y="48" width="188" height="164" rx="15" fill="#112d4e" stroke="#4f89cd" strokeWidth="2"/>
      <rect x="165" y="68" width="63" height="63" rx="12" fill="#214e82"/>
      <path d="M189 78h15v15h15v15h-15v15h-15v-15h-15V93h15z" fill={paint}/>
      <path d="M247 78h65m-65 15h46m-46 15h57M167 158h25l8-14 12 29 13-22 8 7h75" {...common}/>
    </g>}
    {project.art === 'bank' && <g>
      <g transform="rotate(-12 232 121)"><rect x="132" y="58" width="198" height="125" rx="13" fill="#17395e" stroke="#5394dc" strokeWidth="2"/>
      <rect x="150" y="78" width="32" height="24" rx="5" fill="#689de0"/><path d="M151 133h129m-129 15h76" {...common} opacity=".65"/></g>
      <g transform="rotate(9 307 160)"><rect x="238" y="120" width="139" height="82" rx="11" fill="#265690" stroke="#83baff" strokeWidth="2"/><path d="M252 142h45m-45 30h71" {...common}/></g>
    </g>}
    {project.art === 'elemental' && <g>
      <circle cx="202" cy="130" r="54" fill="#1c477c" stroke="#67b8ff" strokeWidth="2"/><circle cx="279" cy="130" r="54" fill="#382d69" stroke="#a69cff" strokeWidth="2"/>
      <path d="M199 95q19 19 9 32 18-7 18 13-5 22-25 22-28-3-27-24 1-14 15-29-1 17 10 19 8-14 0-33z" fill={paint}/>
      <g stroke="#b9acff" strokeWidth="3" strokeLinecap="round"><path d="M279 97v66m-29-49 58 32m-58 0 58-32m-36-10 7 8 7-8m-7 48 7 8m-7-8-7 8"/></g>
    </g>}
  </svg>
}

function ProjectVisual({ project }) {
  return <div className={'project-visual visual-' + project.art}>
    {project.image ? <img src={project.image} alt={project.imageAlt || "Civicदृष्टि public deployment landing page"} loading="lazy" width="1440" height="900"/> : <Illustration project={project}/>}
    {!project.image && <span className="visual-label">Project illustration</span>}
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

