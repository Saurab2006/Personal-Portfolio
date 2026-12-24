import React from 'react'

const code = [
  'import { useState } from "react"',
  'import { build } from "./workspace"',
  '',
  'export default function Project() {',
  '  const [ready, setReady] = useState(false)',
  '',
  '  async function initialize() {',
  '    const result = await build()',
  '    setReady(Boolean(result))',
  '  }',
  '',
  '  return (',
  '    <main className="workspace">',
  '      <ProjectGallery ready={ready} />',
  '    </main>',
  '  )',
  '}'
]

export default function CinematicWorkspace() {
  return <div className="film-workspace" aria-hidden="true">
    <div className="film-desk"/>
    <div className="film-screen">
      <div className="screen-toolbar"><i/><i/><i/><span>portfolio / src</span></div>
      <div className="screen-body">
        <div className="screen-sidebar"><b>EXPLORER</b><span>⌄ portfolio</span><span>　⌄ src</span><span>　　components</span><span>　　App.jsx</span><span>　　style.css</span></div>
        <div className="screen-code"><div className="screen-tab">◈ &nbsp; App.jsx</div>{code.map((line,i)=><div className="code-line" key={i}><small>{i+1}</small><span>{line || ' '}</span></div>)}</div>
      </div>
      <div className="screen-status">⑂ main <span>JavaScript React</span></div>
    </div>
    <div className="film-keyboard"/>
    <div className="film-shoulder"/>
  </div>
}
