import nodemailer from 'nodemailer'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function respond(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(payload))
}

export function createContactHandler({ env = process.env, fetchImpl = globalThis.fetch, sendGmail } = {}) {
  const gmailConfigured = env.EMAIL_SERVICE?.toLowerCase() === 'gmail' && Boolean(env.EMAIL_USER && env.EMAIL_PASS)
  let transporter
  const gmailSend = sendGmail || (async message => {
    transporter ||= nodemailer.createTransport({
      service: 'gmail',
      auth: { user: env.EMAIL_USER, pass: env.EMAIL_PASS },
    })
    return transporter.sendMail(message)
  })
  const recent = new Map()
  return async function contact(req, res) {
    if (req.method !== 'POST') return respond(res, 405, { error: 'Use POST to send a message.' })
    if (!req.headers['content-type']?.startsWith('application/json')) return respond(res, 415, { error: 'Please submit the contact form as JSON.' })
    let body = ''
    try {
      for await (const chunk of req) {
        body += chunk
        if (Buffer.byteLength(body) > 16000) return respond(res, 413, { error: 'Your message is too long.' })
      }
    } catch {
      return respond(res, 400, { error: 'Could not read your message.' })
    }
    let input
    try { input = JSON.parse(body) } catch { return respond(res, 400, { error: 'Please check the form and try again.' }) }
    if (!input || typeof input !== 'object') return respond(res, 400, { error: 'Please check the form and try again.' })
    const text = key => typeof input[key] === 'string' ? input[key].trim() : ''
    const name = text('name'), email = text('email'), subject = text('subject'), message = text('message')
    if (text('company')) return respond(res, 400, { error: 'Unable to submit this form.' })
    if (!name || name.length > 100 || !emailPattern.test(email) || email.length > 254 || !subject || subject.length > 160 || !message || message.length > 5000) {
      return respond(res, 400, { error: 'Please check the required fields and email address.' })
    }
    if (!gmailConfigured && (!env.RESEND_API_KEY || !env.CONTACT_FROM_EMAIL || !env.CONTACT_TO_EMAIL)) {
      return respond(res, 503, { error: 'The contact form is currently unavailable. Please email me directly.' })
    }
    const now = Date.now()
    for (const [key, time] of recent) if (now - time > 30000) recent.delete(key)
    const key = email.toLowerCase()
    if (recent.has(key)) return respond(res, 429, { error: 'Please wait a moment before sending another message.' })
    recent.set(key, now)
    try {
      if (gmailConfigured) {
        await gmailSend({
          from: env.EMAIL_USER,
          to: env.CONTACT_TO_EMAIL || env.EMAIL_USER,
          replyTo: email,
          subject: '[Portfolio] ' + subject.replace(/[\r\n]+/g, ' '),
          text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
        })
        return respond(res, 202, { ok: true })
      }
      const result = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL, to: [env.CONTACT_TO_EMAIL], reply_to: email,
          subject: '[Portfolio] ' + subject.replace(/[\r\n]+/g, ' '),
          text: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
        }),
        signal: AbortSignal.timeout(12000),
      })
      if (!result.ok) throw new Error('Email provider did not accept the message')
      return respond(res, 202, { ok: true })
    } catch {
      recent.delete(key)
      return respond(res, 502, { error: 'Your message could not be sent. Please try again or email me directly.' })
    }
  }
}
