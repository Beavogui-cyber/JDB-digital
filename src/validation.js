export function validPhone(value) {
  const digits = value.replace(/\D/g, '').length
  return /^\+?[\d\s().-]+$/.test(value) && digits >= 7 && digits <= 15
}

export function validateContact(fields) {
  const values = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()]))
  const errors = {}
  for (const [key, message] of Object.entries({ restaurant: 'Indiquez le nom de votre activité.', city: 'Indiquez la ville.', contact: 'Indiquez votre nom.' })) {
    if (!values[key]) errors[key] = message
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Saisissez une adresse e-mail valide.'
  if (values.phone && !validPhone(values.phone)) errors.phone = 'Saisissez un numéro de téléphone valide.'
  if (!values.email && !values.phone) errors.email = 'Indiquez un e-mail ou un téléphone.'
  if (values.message.length > 1000) errors.message = 'Limitez le message à 1 000 caractères.'
  return { values, errors }
}

const dnsLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/
const publicSuffix = /^(?:[a-z]{2,63}|xn--[a-z0-9-]{1,59})$/
const nonPublicSuffixes = new Set([
  'localhost', 'local', 'internal', 'test', 'invalid', 'example', 'onion', 'lan', 'home', 'alt', 'corp',
])

export function publicSiteUrl(raw) {
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' || url.username || url.password) return null
    const hostname = url.hostname.replace(/\.$/, '')
    const labels = hostname.split('.')
    const suffix = labels.at(-1)
    if (hostname.length > 253 || labels.length < 2 || !labels.every(label => dnsLabel.test(label))) return null
    if (!publicSuffix.test(suffix) || nonPublicSuffixes.has(suffix)) return null
    if (/(^|\.)example\.(com|org|net)$/.test(hostname) || /(^|\.)home\.arpa$/.test(hostname)) return null

    url.hostname = hostname
    url.search = ''
    url.hash = ''
    return url.href
  } catch {
    return null
  }
}
