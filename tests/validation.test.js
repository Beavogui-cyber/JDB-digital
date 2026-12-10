import test from 'node:test'
import assert from 'node:assert/strict'
import { publicSiteUrl, validateContact } from '../src/validation.js'

const input = { restaurant: ' La Cuillère ', city: 'Malines', contact: 'Amélie', email: '', phone: '', message: '' }

test('requires a valid email address or phone number and trims contact fields', () => {
  assert.ok(validateContact(input).errors.email)
  assert.ok(validateContact({ ...input, email: 'email' }).errors.email)
  assert.ok(validateContact({ ...input, phone: '+32' }).errors.phone)
  const result = validateContact({ ...input, email: ' démo@example.com ' })
  assert.deepEqual(result.errors, {})
  assert.equal(result.values.restaurant, 'La Cuillère')
  assert.deepEqual(validateContact({ ...input, phone: '+32 470 00 00 00' }).errors, {})
})

test('normalizes the public site URL and rejects local, reserved and credentialed URLs', () => {
  for (const raw of ['', 'http://site.fr', 'https://localhost:3000', 'https://127.0.0.1', 'https://192.168.1.1', 'https://127.1', 'https://10.0.0.1', 'https://[::1]', 'https://example.com', 'https://site.test', 'https://router.home.arpa', 'https://a.corp', 'https://-jdb.fr', 'https://user:pass@site.fr']) {
    assert.equal(publicSiteUrl(raw), null)
  }
  assert.equal(publicSiteUrl('https://JDB-Digital.dev./'), 'https://jdb-digital.dev/')
  assert.equal(publicSiteUrl('https://jdb-digital.fr/carte/?offre=site#devis'), 'https://jdb-digital.fr/carte/')
})
