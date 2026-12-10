export function validateContact(fields) {
  const values = Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()]))
  const errors = {}
  for (const [key, message] of Object.entries({ restaurant: 'Indiquez le nom de votre activité.', city: 'Indiquez la ville.', contact: 'Indiquez votre nom.' })) {
    if (!values[key]) errors[key] = message
  }
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Saisissez une adresse e-mail valide.'
  if (values.phone && (!/^\+?[\d\s().-]+$/.test(values.phone) || values.phone.replace(/\D/g, '').length < 7 || values.phone.replace(/\D/g, '').length > 15)) errors.phone = 'Saisissez un numéro de téléphone valide.'
  if (!values.email && !values.phone) errors.email = 'Indiquez un e-mail ou un téléphone.'
  if (values.message.length > 1000) errors.message = 'Limitez le message à 1 000 caractères.'
  return { values, errors }
}

export function publicSiteUrl(raw) {
  try {
    const url = new URL(raw)
    const hostname = url.hostname.toLowerCase().replace(/\.$/, '')
    if (url.protocol !== 'https:' || url.username || url.password || !hostname.includes('.') || /^\d/.test(hostname) && /^\d[\d.]*$/.test(hostname) || !/^[a-z0-9.-]+$/.test(hostname)) return null
    if (/(^|\.)(localhost|local|internal|test|invalid|example|onion|lan|home|dev)(\.localhost)?$/.test(hostname) && !hostname.endsWith('.dev') || /(^|\.)example\.(com|org|net)$/.test(hostname)) return null
    url.search = ''
    url.hash = ''
    return url.href
  } catch {
    return null
  }
}
