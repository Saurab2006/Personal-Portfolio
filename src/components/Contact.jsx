import React, { useRef, useState } from 'react'
import { ArrowUpRight, Github, Linkedin, Mail, Send, LoaderCircle } from 'lucide-react'
import { profile } from '../data'

const initial = { name: '', email: '', subject: '', message: '', company: '' }
function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.'
  if (!values.subject.trim()) errors.subject = 'Enter a subject.'
  if (!values.message.trim()) errors.message = 'Enter your message.'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: '', text: '' })
  const form = useRef(null)
  function update(event) {
    const { name, value } = event.target
    setValues(v => ({ ...v, [name]: value }))
    setErrors(e => ({ ...e, [name]: undefined }))
    if (status.type !== 'loading') setStatus({ type: '', text: '' })
  }
  async function submit(event) {
    event.preventDefault()
    if (status.type === 'loading') return
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      form.current.elements[Object.keys(nextErrors)[0]]?.focus()
      return
    }
    setStatus({ type: 'loading', text: 'Sending your message…' })
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values),
      })
      let result
      try { result = await response.json() } catch { throw new Error('The contact form is currently unavailable. Please email me directly.') }
      if (!response.ok) throw new Error(result.error || 'Your message could not be sent. Please try again.')
      setValues(initial)
      setStatus({ type: 'success', text: 'Your message was sent. Thank you for getting in touch.' })
    } catch (error) {
      setStatus({ type: 'error', text: error.message === 'Failed to fetch' ? 'Could not connect. Please try again or email me directly.' : error.message })
    }
  }
  function field(name, label, options = {}) {
    const Tag = name === 'message' ? 'textarea' : 'input'
    return <div className={'field field-' + name}>
      <label htmlFor={'contact-' + name}>{label}</label>
      <Tag id={'contact-' + name} name={name} value={values[name]} onChange={update} required
        aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? 'error-' + name : undefined}
        maxLength={options.maxLength} type={name === 'email' ? 'email' : name === 'message' ? undefined : 'text'}
        autoComplete={options.autoComplete} rows={name === 'message' ? 5 : undefined}/>
      {errors[name] && <span className="field-error" id={'error-' + name}>{errors[name]}</span>}
    </div>
  }
  return <section id="contact" className="section contact-section">
    <div className="wrap contact-layout">
      <div className="contact-intro reveal">
        <p className="eyebrow"><span className="line-mark"/> 06 / CONTACT</p>
        <h2>Get in touch<span>.</span></h2>
        <p>Have a project, an opportunity or a question? Send me a message and I’ll get back to you.</p>
        <a className="contact-email" href={'mailto:' + profile.email}><Mail size={19}/> {profile.email} <ArrowUpRight size={16}/></a>
        <div className="contact-socials">
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a>
        </div>
      </div>
      <form className="contact-form reveal" ref={form} onSubmit={submit} noValidate>
        <div className="form-title"><span>Send a message</span><span className="form-index">CONTACT FORM</span></div>
        <div className="form-row">{field('name', 'Name', { maxLength: 100, autoComplete: 'name' })}{field('email', 'Email', { maxLength: 254, autoComplete: 'email' })}</div>
        {field('subject', 'Subject', { maxLength: 160 })}
        {field('message', 'Message', { maxLength: 5000 })}
        <div className="form-trap" aria-hidden="true"><label>Company<input name="company" value={values.company} onChange={update} tabIndex={-1} autoComplete="off"/></label></div>
        <button className="btn btn-primary" type="submit" disabled={status.type === 'loading'}>
          {status.type === 'loading' ? <><LoaderCircle className="spin" size={17}/> Sending</> : <>Send message <Send size={17}/></>}
        </button>
        <div className={'form-status ' + status.type} role="status" aria-live="polite">{status.text}</div>
      </form>
    </div>
  </section>
}



