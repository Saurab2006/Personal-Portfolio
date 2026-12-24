import React from 'react'
import { ArrowUpRight, Landmark, FileText, GraduationCap } from 'lucide-react'

const highlights = [
  { icon: Landmark, title: 'Civic transparency', text: 'Public budget exploration and issue tracking for citizens and local authorities.', slug: 'civic-drishti' },
  { icon: FileText, title: 'Report understanding', text: 'Educational medical report summaries using Google Gemini.', slug: 'reportscan' },
  { icon: GraduationCap, title: 'College workflows', text: 'A digital counselling workflow with frontend, API and database contributions.', slug: 'student-counselling' },
]

export default function Highlights() {
  return <section id="highlights" className="section highlights-section">
    <div className="wrap">
      <div className="section-heading reveal"><div><p className="eyebrow"><span className="line-mark"/> 05 / PROJECT HIGHLIGHTS</p><h2>Work in practice<span>.</span></h2></div><p>Three examples of the problems my projects address.</p></div>
      <div className="highlight-grid">{highlights.map(({icon: Icon, title, text, slug}) => <a className="highlight-item reveal" href={'#project/' + slug} key={slug}>
        <Icon size={22}/><h3>{title}</h3><p>{text}</p><span>Explore project <ArrowUpRight size={15}/></span>
      </a>)}</div>
    </div>
  </section>
}
