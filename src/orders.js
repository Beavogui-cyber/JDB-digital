import { sendSubmission, submissionMessage } from './submissions.js'
import { validPhone } from './validation.js'

export function setupOrder(panel, restaurant, endpoint) {
  const quantities = new Map()
  const euros = new Intl.NumberFormat('fr', { style: 'currency', currency: 'EUR' })
  const contact = { name: '', phone: '' }

  function draw() {
    panel.innerHTML = `<h2 tabindex="-1">${endpoint ? 'Retrait sur place' : 'Panier de démonstration'}</h2>
      <p>${endpoint ? 'Le restaurant doit confirmer la disponibilité, le montant et l’heure de retrait.' : 'Essayez le panier avec une commande fictive.'}</p>
      <ul class="order-lines" aria-label="Articles du panier"></ul>
      <p class="order-total" aria-live="polite"></p>
      ${quantities.size ? `<form autocomplete="off">
        ${endpoint ? '<label for="order-name">Votre nom</label><input id="order-name" name="name" maxlength="100" required><label for="order-phone">Téléphone pour la confirmation</label><input id="order-phone" name="phone" type="tel" maxlength="30" required><p>Votre nom, votre téléphone et votre panier sont transmis via Formspree pour traiter la demande.</p>' : ''}
        <button class="button primary" type="submit">${endpoint ? 'Demander la commande' : 'Simuler la commande'}</button>
      </form>` : ''}
      <p class="order-status" role="status"></p>`
    const lines = panel.querySelector('.order-lines')
    let total = 0
    const details = []
    for (const [index, quantity] of quantities) {
      const [name, , price] = restaurant.dishes[index]
      const line = document.createElement('li')
      line.innerHTML = '<span></span><button class="icon-button" type="button">−</button><button class="icon-button" type="button">+</button>'
      line.firstElementChild.textContent = `${quantity} × ${name} · ${euros.format(quantity * price)}`
      const [minus, plus] = line.querySelectorAll('button')
      minus.setAttribute('aria-label', 'Retirer un article : ' + name)
      plus.setAttribute('aria-label', 'Ajouter un article : ' + name)
      plus.disabled = quantity >= 20
      minus.onclick = () => change(index, -1, 0)
      plus.onclick = () => change(index, 1, 1)
      lines.append(line)
      total += quantity * price
      details.push(`${quantity} × ${name}`)
    }
    panel.querySelector('.order-total').textContent = quantities.size ? 'Total indicatif : ' + euros.format(total) : 'Le panier est vide.'
    const form = panel.querySelector('form')
    if (!form) return
    const status = panel.querySelector('.order-status')
    if (endpoint) {
      for (const field of Object.keys(contact)) form.elements[field].value = contact[field]
      form.addEventListener('input', ({ target }) => {
        if (Object.hasOwn(contact, target.name)) contact[target.name] = target.value
      })
    }

    function complete() {
      quantities.clear()
      contact.name = ''
      contact.phone = ''
      draw()
      panel.querySelector('.order-status').textContent = endpoint
        ? 'Demande reçue. Attendez la confirmation du restaurant avant de vous déplacer.'
        : 'Commande simulée. Rien n’a été envoyé.'
      panel.querySelector('h2').focus()
    }

    form.addEventListener('submit', event => {
      event.preventDefault()
      if (!endpoint) { complete(); return }
      const name = contact.name.trim()
      const phone = contact.phone.trim()
      if (!name || !validPhone(phone)) {
        status.textContent = 'Saisissez un nom et un numéro de téléphone valide.'
        form.elements[name ? 'phone' : 'name'].focus()
        return
      }
      void submissionMessage(panel.querySelectorAll('button'), status, async () => {
        await sendSubmission(endpoint, {
          _subject: 'JDB Digital — Demande de commande',
          restaurant: restaurant.name,
          nom: name,
          telephone: phone,
          commande: details.join('\n'),
          total_indicatif: euros.format(total),
          retrait: 'Sur place, après confirmation',
        })
        complete()
      })()
    })
  }

  function change(index, amount, control) {
    const quantity = Math.min(20, (quantities.get(index) ?? 0) + amount)
    if (quantity > 0) quantities.set(index, quantity)
    else quantities.delete(index)
    draw()
    if (control !== undefined) {
      const position = [...quantities.keys()].indexOf(index)
      const row = panel.querySelectorAll('.order-lines li')[position]
      const button = row?.querySelectorAll('button')[control]
      if (button && !button.disabled) button.focus()
      else panel.querySelector('h2').focus()
    }
  }

  draw()
  return index => {
    change(index, 1)
    panel.querySelector('h2').focus()
  }
}
