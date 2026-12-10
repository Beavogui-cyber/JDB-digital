export function formEndpoint(value) {
  return typeof value === 'string' && /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(value.trim())
    ? value.trim()
    : null
}

export async function sendSubmission(endpoint, fields) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: new URLSearchParams(Object.entries(fields).filter(([, value]) => value)),
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error('Envoi non confirmé')
  const result = await response.json()
  if (result.ok !== true) throw new Error('Envoi non confirmé')
}

export function submissionMessage(pending, message, send) {
  return async () => {
    pending.forEach(button => { button.disabled = true })
    message.textContent = 'Envoi en cours…'
    try {
      await send()
    } catch {
      message.textContent = 'Envoi non confirmé. Vérifiez votre connexion avant de réessayer.'
      pending.forEach(button => { button.disabled = false })
    }
  }
}
