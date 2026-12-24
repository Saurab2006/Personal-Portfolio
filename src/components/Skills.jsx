import React from 'react'
import { siJavascript, siPython, siPhp, siHtml5, siReact, siNextdotjs, siBootstrap, siNodedotjs, siExpress, siMongodb, siMysql, siGit, siGithub, siApache, siFigma, siNumpy, siPandas, siUnity, siRiotgames, siGoogle, siXampp, siMongoose } from 'simple-icons'
import { ChartNoAxesCombined, Braces, Database, Layers, Wrench, Gamepad2, Sparkles, BarChart3, Palette, Coffee } from 'lucide-react'
import { skillGroups } from '../data'

const icons = {
  JavaScript: [siJavascript, 'f7df1e'], Python: [siPython, '69a4d3'], PHP: [siPhp, 'a6a9dd'],
  HTML5: [siHtml5, 'f16529'], React: [siReact, '61dafb'], 'Next.js': [siNextdotjs, 'e7edf7'],
  Bootstrap: [siBootstrap, 'a778ff'], 'Node.js': [siNodedotjs, '78c257'], 'Express.js': [siExpress, 'd6e1f0'],
  MongoDB: [siMongodb, '43bb70'], MySQL: [siMysql, '54a8d6'], Git: [siGit, 'f35d49'],
  GitHub: [siGithub, 'e5edf8'], Apache: [siApache, 'f47983'], Figma: [siFigma, 'b88bff'],
  NumPy: [siNumpy, '68a7de'], Pandas: [siPandas, 'bdabff'], Unity: [siUnity, 'e7edf7'],
  'Riot Games': [siRiotgames, 'ff6269'], 'Google Gemini': [siGoogle, '73a7ff'],
  XAMPP: [siXampp, 'ff9b4b'], Mongoose: [siMongoose, 'ed6978'],
}
const fallback = { Java: ['J', 'f28d4b'], 'C#': ['C#', 'b481e9'], CSS3: ['CSS', '54a9ed'] }
const categoryIcons = {
  'Programming languages': Braces, 'Web development': Layers, Databases: Database,
  'Tools & platforms': Wrench, 'Design & creative': Palette, 'Data & analysis': BarChart3,
  'AI & APIs': Sparkles, 'Other interests': Gamepad2,
}

function SkillIcon({ name }) {
  const brand = icons[name]
  const text = fallback[name]
  if (name === 'Java') return <span className="tech-icon" style={{ '--tech-color': '#f28d4b' }}><Coffee size={25} aria-hidden="true"/></span>
  if (name === 'Matplotlib') return <span className="tech-icon" style={{ '--tech-color': '#74baff' }}><ChartNoAxesCombined size={25} aria-hidden="true"/></span>
  if (brand) return <span className="tech-icon" style={{ '--tech-color': '#' + brand[1] }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={brand[0].path}/></svg></span>
  if (text) return <span className="tech-icon" style={{ '--tech-color': '#' + text[1] }}><b>{text[0]}</b></span>
  return <span className="tech-icon tech-generic"><ChartNoAxesCombined size={23} aria-hidden="true"/></span>
}

export default function Skills() {
  return <div className="connected-grid">{skillGroups.map((group) => {
    const Icon = categoryIcons[group.title] || Wrench
    return <article className="connected-card reveal" key={group.title}>
      <h3><Icon size={19} aria-hidden="true"/> {group.title}</h3>
      <div className="tech-list">{group.items.map(name => <div className="tech-item" key={name}>
        <SkillIcon name={name}/><span>{name}</span>
      </div>)}</div>
    </article>
  })}</div>
}
