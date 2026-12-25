import test from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { createContactHandler } from './contact.js'

const valid = { name: 'Test Visitor', email: 'visitor@example.com', subject: 'Project inquiry', message: 'Hello from the portfolio.' }
async function withHandler(options, run) {
  const server = createServer(createContactHandler(options))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  const url = 'http://127.0.0.1:' + server.address().port
  const post = body => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  try { await run(post) } finally { await new Promise(resolve => server.close(resolve)) }
}
const env = { RESEND_API_KEY: 'test-key', CONTACT_FROM_EMAIL: 'portfolio@example.com', CONTACT_TO_EMAIL: 'owner@example.com' }

test('valid messages are accepted after the provider accepts them', async () => {
  let sent
  await withHandler({ env, fetchImpl: async (url, options) => { sent = { url, body: JSON.parse(options.body) }; return { ok: true } } }, async post => {
    const response = await post(valid)
    assert.equal(response.status, 202)
    assert.equal(sent.url, 'https://api.resend.com/emails')
    assert.equal(sent.body.reply_to, valid.email)
    assert.deepEqual(sent.body.to, [env.CONTACT_TO_EMAIL])
    assert.equal((await post(valid)).status, 429)
  })
})
test('invalid and automated form entries are rejected', async () => {
  await withHandler({ env, fetchImpl: async () => { throw new Error('Unexpected provider call') } }, async post => {
    assert.equal((await post({ ...valid, email: 'invalid' })).status, 400)
    assert.equal((await post({ ...valid, message: '' })).status, 400)
    assert.equal((await post({ ...valid, company: 'bot' })).status, 400)
  })
})
test('missing configuration and provider failures are reported', async () => {
  await withHandler({ env: {} }, async post => assert.equal((await post(valid)).status, 503))
  await withHandler({ env, fetchImpl: async () => ({ ok: false }) }, async post => assert.equal((await post(valid)).status, 502))
})


test('Gmail delivery uses the configured mailbox and visitor reply address', async () => {
  let sent
  const env = { EMAIL_SERVICE: 'gmail', EMAIL_USER: 'owner@example.com', EMAIL_PASS: 'test-password' }
  await withHandler({ env, sendGmail: async message => { sent = message } }, async post => {
    assert.equal((await post(valid)).status, 202)
    assert.equal(sent.from, env.EMAIL_USER)
    assert.equal(sent.to, env.EMAIL_USER)
    assert.equal(sent.replyTo, valid.email)
  })
})

test('Gmail delivery failures are reported', async () => {
  const env = { EMAIL_SERVICE: 'gmail', EMAIL_USER: 'owner@example.com', EMAIL_PASS: 'test-password' }
  await withHandler({ env, sendGmail: async () => { throw new Error('Delivery failed') } }, async post => {
    assert.equal((await post(valid)).status, 502)
  })
})
