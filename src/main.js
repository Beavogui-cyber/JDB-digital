import './styles.css'
import { offers, restaurants } from './data.js'
import { publicSiteUrl, validateContact } from './validation.js'
import { formEndpoint, sendSubmission, submissionMessage } from './submissions.js'

const online = location.protocol === 'https:' || location.protocol === 'http:'
const quoteEndpoint = online && formEndpoint(import.meta.env.VITE_QUOTE_FORM_URL)

const base = import.meta.env.BASE_URL

function sitePath(path) {
  return path.startsWith('/') ? base + path.slice(1) : path
}

function siteMarkup(markup) {
  if (base === '/') return markup
  return markup.replace(/(href|src|poster|data-motion)="(\/(?!\/)[^"]*)"/g, (_, attribute, path) => `${attribute}="${sitePath(path)}"`)
}

const app = document.querySelector('#app')
const icons = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  cloche: '<path d="M3 17h18M5 15a7 7 0 0 1 14 0M12 5v3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2"/>',
  web: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-10 4-2 2 2 2m3-4 2 2-2 2"/>',
  camera: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3"/><path d="M16.5 7.5h.01"/>',
  share: '<path d="M12 15V3m-4 4 4-4 4 4M5 12v8h14v-8"/>',
}

function icon(name, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`
}

const brand = '<a class="brand" href="/" aria-label="JDB Digital, accueil"><strong>JDB<span>.</span></strong><small>DIGITAL</small></a>'
const nav = '<a href="/#services">Services</a><a href="/#demos">Démos</a><a href="/#tarifs">Tarifs</a><a href="/#apropos">À propos</a>'

function header() {
  return `<a class="skip" href="#main">Aller au contenu</a>
  <header class="header"><div class="shell header-inner">
    ${brand}
    <nav class="desktop-nav" aria-label="Navigation principale">${nav}</nav>
    <div class="header-actions">
      <button class="icon-button share-header" data-share aria-label="Partager le site" title="Partager le site">${icon('share', 17)}</button>
      <a class="button primary compact" href="/devis"><span class="desktop-label">Préparer un devis</span><span class="mobile-label">Devis</span>${icon('diagonal', 17)}</a>
      <button id="nav-toggle" class="icon-button mobile-label" aria-expanded="false" aria-controls="mobile-nav" aria-label="Menu">${icon('menu')}</button>
    </div>
    <nav id="mobile-nav" class="mobile-nav" aria-label="Navigation mobile" hidden>${nav}<button data-share>Partager le site ${icon('share')}</button></nav>
  </div></header>`
}

function footer() {
  return `<footer><div class="shell footer-inner">${brand}<p>Prestations à distance</p><div class="footer-links"><a href="/prototype">À propos du prototype</a><button data-share>Partager le site ${icon('share', 16)}</button></div></div></footer>`
}

const label = (name) => `<div class="eyebrow"><span aria-hidden="true"></span>${name}</div>`
const button = (text, href, style = 'primary', arrow = 'arrow') => `<a class="button ${style}" href="${href}">${text}${icon(arrow, 19)}</a>`
const services = [
  ['web', 'Carte & mini-site', 'Une carte pensée pour le téléphone, accessible en un scan.', 'menu'],
  ['pin', 'Visibilité locale', 'Vos horaires et votre menu au bon endroit sur Google.', 'google'],
  ['camera', 'Réseaux sociaux', 'Vos plats en images et des légendes prêtes à publier.', 'insta'],
]

function home() {
  return `<main id="main">
    <section class="hero shell">
      <div class="hero-copy">
        ${label('STUDIO WEB POUR RESTAURANTS')}
        <h1>Votre menu<br>mérite le<br><em>premier plan.</em></h1>
        <p>Cartes interactives, mini-sites et visuels pour restaurants indépendants. D’autres activités ? Parlons de votre projet.</p>
        <div class="hero-actions">${button('Tester un menu', '/demo/kellar')}${button('Voir les prix', '#tarifs', 'outline', 'diagonal')}</div>
        <div class="hero-pricing"><strong>Mini-site responsive à 79 €</strong><a href="#offre-qr">QR seul à 10 €</a></div>
      </div>
      <div class="hero-art">
        <div class="scene" id="scene">
          <img class="hero-image" src="/hero.webp" alt="" fetchpriority="high">
          <div class="live-scene" aria-hidden="true"></div>
        </div>
        <div class="scene-caption">
          <div class="scene-subjects" role="group" aria-label="Objet à explorer">
            <button type="button" class="scene-choice" data-subject="burger" aria-pressed="true">Cloche & burger</button>
            <button type="button" class="scene-choice" data-subject="bissap" aria-pressed="false">Bissap glacé</button>
          </div>
          <button class="scene-toggle" type="button" aria-pressed="false">${icon('cloche', 17)} <span>Soulever la cloche</span></button>
        </div>
        <div class="scene-controls" role="group" aria-label="Commandes de rotation 3D">
          <button class="icon-button" data-rotate="-0.5,0" aria-label="Tourner à gauche">←</button>
          <button class="icon-button" data-rotate="0.5,0" aria-label="Tourner à droite">→</button>
          <button class="icon-button" data-rotate="0,0.25" aria-label="Voir du dessus">↑</button>
          <button class="icon-button" data-rotate="0,-0.25" aria-label="Voir du dessous">↓</button>
          <button class="icon-button" id="scene-reset" aria-label="Réinitialiser la vue">↺</button>
          <small id="scene-help" aria-live="polite">Glissez sur le comptoir pour le faire pivoter.</small>
        </div>
      </div>
    </section>
    <div class="ribbon" aria-hidden="true">
      <div class="ribbon-inner shell"><span>Menus QR</span><span>Mini-sites</span><span>Visibilité locale</span><span>Visuels sociaux</span></div>
    </div>
    <section id="services" class="shell section">
      ${label('SERVICES')}
      <h2>À la carte<span>.</span></h2>
      <div class="service-list">
        ${services.map(([symbol, title, description, id]) => `<a class="service-row" href="#offre-${id}"><span class="service-icon">${icon(symbol, 25)}</span><strong>${title}</strong><span>${description}</span><b>${icon('diagonal', 22)}</b></a>`).join('')}
      </div>
      <div class="mobile-services">
        ${services.map(([symbol, title, description, id]) => `<details><summary>${icon(symbol, 22)}${title}</summary><p>${description}</p><div class="service-links">${(id === 'menu' ? ['menu', 'qr', 'site'] : [id]).map(key => `<a href="#offre-${key}">${offers.find(offer => offer.id === key).name} ${icon('diagonal', 15)}</a>`).join('')}</div></details>`).join('')}
      </div>
    </section>
    <section class="film-section" aria-labelledby="film-title">
      <div class="film-stage">
        <video playsinline muted loop preload="none" poster="/bissap.webp" aria-hidden="true" data-motion="/comptoir-bissap.mp4"></video>
        <div class="shell film-content">
          ${label('LE COMPTOIR JDB')}
          <h2 id="film-title">Chaque détail<br>change avec l’angle<span>.</span></h2>
          <a class="button outline" href="#scene">Manipuler la 3D ${icon('arrow', 19)}</a>
        </div>
        <button class="motion-button icon-button" type="button" aria-label="Mettre l’animation en pause" hidden><span aria-hidden="true">Ⅱ</span></button>
      </div>
      <div class="film-stage film-cloche">
        <video playsinline muted loop preload="none" poster="/hero.webp" aria-hidden="true" data-motion="/comptoir-cloche.mp4"></video>
        <div class="shell film-content">
          <h2>Sous la cloche<span>.</span></h2>
          <a class="button outline" href="#scene">Explorer le burger ${icon('arrow', 19)}</a>
        </div>
        <button class="motion-button icon-button" type="button" aria-label="Mettre l’animation en pause" hidden><span aria-hidden="true">Ⅱ</span></button>
      </div>
    </section>
    <section id="demos" class="section demos-section"><div class="shell">
      ${label('DÉMONSTRATIONS')}
      <h2>Deux cartes à tester<span>.</span></h2>
      <div class="demo-grid">${Object.entries(restaurants).map(([id, restaurant]) => `<article class="demo-card ${id}"><div class="demo-image"><img src="/${id}.webp" alt="" loading="lazy"><span>RESTAURANT FICTIF</span></div><div class="demo-copy"><div><p>${restaurant.kind}</p><h3>${restaurant.name}</h3><span class="demo-detail">Carte interactive · ${restaurant.dishes.length} articles</span></div>${button('Voir la carte', '/demo/' + id, 'outline', 'diagonal')}</div></article>`).join('')}</div>
    </div></section>
    <section id="tarifs" class="shell section">
      ${label('TARIFS DE LANCEMENT')}
      <h2>Des prix à la carte<span>.</span></h2>
      <p class="section-note">Pour les trois premiers restaurants. Un établissement, une langue et une série de petites corrections par prestation. Aucun abonnement.</p>
      <div class="price-list">${offers.map(offer => `<article id="offre-${offer.id}" class="price-row"><div><h3>${offer.name}</h3><p>${offer.description}</p></div><strong>${offer.price} €</strong><a class="button outline compact" href="/devis?offre=${offer.id}" aria-label="Choisir ${offer.name}">Choisir ${icon('arrow', 16)}</a></article>`).join('')}</div>
    </section>
    <section id="autres-projets" class="shell section"><div class="project-panel">
      <div>${label('AUTRES PROJETS')}<h2>Un site pour votre activité<span>.</span></h2><p>Commerçants, artisans, indépendants et associations, demandez un site vitrine, des visuels ou un accompagnement pour votre visibilité en ligne.</p></div>
      ${button('Demander un devis entreprise', '/devis?projet=entreprise')}
    </div></section>
    <section id="apropos" class="shell section about"><div>${label('À PROPOS')}<h2>Derrière le<br>comptoir<span>.</span></h2><p>Je suis Jean Dobo Beavogui, étudiant en économie et gestion, parcours INGI. Avec JDB Digital, je lance un studio web pour aider les restaurants indépendants à mettre leur carte en ligne.</p>${button('Préparer un devis', '/devis')}</div>
      <div id="faq"><h3>Questions fréquentes</h3>
        <details><summary>Qui fournit les photos et les prix ?</summary><p>Vous fournissez vos photos, le nom des plats, leurs prix et les informations du restaurant.</p></details>
        <details><summary>Qui paie le domaine et l’hébergement ?</summary><p>Vous fournissez le domaine et un hébergement compatible. Ces frais sont à votre charge.</p></details>
        <details><summary>Quel est le délai ?</summary><p>Le délai visé est de cinq jours ouvrés après réception des éléments et accord sur le devis.</p></details>
        <details><summary>Que couvre la prestation ?</summary><p>Une série de petites corrections est incluse. La maintenance, la gestion quotidienne, la publicité, la réservation et le paiement sont hors périmètre.</p></details>
      </div>
    </section>
  </main>`
}

function dishPhoto(id, index) {
  return `/plats/${id}-${index + 1}.webp`
}

function renderMenu(id) {
  const restaurant = restaurants[id]
  const categories = ['Tous', ...new Set(restaurant.dishes.map(dish => dish[1]))]
  return `<main id="main" class="menu-page ${id}"><div class="shell internal">
    <a class="back" href="/#demos">← Toutes les démos</a>
    <div class="restaurant-head"><div>${label('RESTAURANT FICTIF')}<h1>${restaurant.name}<span>.</span></h1><p>${restaurant.caption}</p></div><img src="/${id}.webp" alt=""></div>
    <nav class="filters" aria-label="Catégories de la carte">${categories.map((category, index) => `<button aria-pressed="${index === 0}" data-category="${category}">${category}</button>`).join('')}</nav>
    <div class="dish-grid">${restaurant.dishes.map(([name, category, price, description], index) => `<button class="dish" data-dish="${index}" data-group="${category}"><div class="dish-photo"><img src="${dishPhoto(id, index)}" alt="" loading="lazy" decoding="async"></div><span class="dish-info"><small>${category}</small><strong>${name}</strong><span class="dish-description">${description}</span><span class="dish-bottom"><b>${price} €</b>${icon('diagonal', 18)}</span></span></button>`).join('')}</div>
    <div class="restaurant-info"><p>${restaurant.hours}</p><button class="button outline" id="simulate-call">Simuler un contact</button><p id="call-status" role="status"></p></div>
    ${button('Préparer un devis pour un mini-site', '/devis?offre=site')}
  </div></main>`
}

const fields = [
  ['restaurant', 'Nom de votre activité', 'text'],
  ['city', 'Ville', 'text'],
  ['contact', 'Nom du contact', 'text'],
  ['email', 'Adresse e-mail', 'email'],
  ['phone', 'Téléphone', 'tel'],
  ['message', 'Message (facultatif)', 'textarea'],
]

const enterpriseOffers = [
  { id: 'vitrine', name: 'Site vitrine', description: 'Présentez vos services, vos réalisations et vos coordonnées.' },
  { id: 'visibilite', name: 'Visibilité en ligne', description: 'Mettez à jour vos informations et aidez vos clients à vous trouver.' },
  { id: 'visuels', name: 'Visuels et contenus', description: 'Préparez des visuels pour votre site et vos réseaux sociaux.' },
]

function quote(enterprise) {
  return `<main id="main" class="shell internal narrow">
    <a class="back" href="/#tarifs">← Retour aux tarifs</a>
    ${label(quoteEndpoint ? 'DEMANDE DE DEVIS' : 'DÉMONSTRATION · AUCUN ENVOI RÉEL')}
    <h1>${enterprise ? 'Devis entreprise' : 'Devis restaurant'}<span>.</span></h1>
    <nav class="quote-types" aria-label="Type de projet">
      <a class="button ${enterprise ? 'outline' : 'primary'} compact" href="/devis"${enterprise ? '' : ' aria-current="page"'}>Restaurant</a>
      <a class="button ${enterprise ? 'primary' : 'outline'} compact" href="/devis?projet=entreprise"${enterprise ? ' aria-current="page"' : ''}>Autre activité</a>
    </nav>
    <p>${quoteEndpoint ? "Choisissez une prestation et laissez un moyen de vous recontacter." : "Choisissez une offre et testez le parcours avec des données fictives."}</p>
    <section class="quote-card" aria-label="${quoteEndpoint ? "Demande de devis" : "Simulateur de devis"}">
      <ol class="steps"><li>Offre</li><li>Coordonnées</li><li>Récapitulatif</li></ol>
      <div id="quote-step"></div>
    </section>
  </main>`
}

function setupQuote(enterprise) {
  const availableOffers = enterprise ? enterpriseOffers : offers
  const projectType = enterprise ? 'Entreprise hors restauration' : 'Restauration'
  const panel = document.querySelector('#quote-step')
  let step = 0
  let done = false
  let values = Object.fromEntries(fields.map(([id]) => [id, '']))
  const params = new URLSearchParams(location.search)
  const initialOffer = params.get('offre')
  let selected = availableOffers.find(offer => offer.id === initialOffer)?.id ?? ''

  function draw(focus = true) {
    document.querySelectorAll('.steps li').forEach((item, index) => {
      if (step === index) item.setAttribute('aria-current', 'step')
      else item.removeAttribute('aria-current')
    })
    const offer = availableOffers.find(item => item.id === selected)
    if (step === 0) {
      panel.innerHTML = `<h2 tabindex="-1">Choisissez une offre</h2><label for="offer">Prestation</label><select id="offer"><option value="">À préciser</option>${availableOffers.map(item => `<option value="${item.id}">${item.name}${item.price ? ' · ' + item.price + ' €' : ''}</option>`).join('')}</select><p class="offer-description" aria-live="polite"></p><button class="button primary" id="next">Continuer ${icon('arrow')}</button>`
      const select = panel.querySelector('select')
      select.value = selected
      const showOffer = () => {
        selected = select.value
        const current = availableOffers.find(item => item.id === selected)
        panel.querySelector('.offer-description').textContent = current ? `${current.price ? current.price + ' €' : 'Sur devis'} · ${current.description}` : enterprise ? 'Décrivez votre activité et vos besoins. Le tarif sera établi sur devis.' : 'Prix à définir selon votre demande.'
      }
      select.addEventListener('change', showOffer)
      showOffer()
      panel.querySelector('#next').onclick = () => { step = 1; draw() }
    } else if (step === 1) {
      panel.innerHTML = `<h2 tabindex="-1">Vos coordonnées</h2><p>${quoteEndpoint ? 'Un e-mail ou un téléphone suffit.' : 'Utilisez des données fictives. Un e-mail ou un téléphone suffit.'}</p><form novalidate autocomplete="off">${quoteEndpoint ? '' : '<button class="text-button" type="button" id="sample">Remplir un exemple</button>'}${fields.map(([id, name, type]) => `<label for="${id}">${name}${['restaurant', 'city', 'contact'].includes(id) ? ' *' : ''}</label>${type === 'textarea' ? `<textarea id="${id}" name="${id}" rows="4" maxlength="1000" aria-describedby="error-${id}"></textarea>` : `<input id="${id}" name="${id}" type="${type}" autocomplete="off" aria-describedby="error-${id}" ${['restaurant', 'city', 'contact'].includes(id) ? 'required' : ''}>`}<span class="error" id="error-${id}"></span>`).join('')}<div class="form-actions"><button type="button" class="button outline" data-prev>Retour</button><button class="button primary">Récapitulatif ${icon('arrow')}</button></div></form>`
      const form = panel.querySelector('form')
      const populate = () => { for (const [id] of fields) form.elements[id].value = values[id] }
      populate()
      form.addEventListener('input', ({ target }) => { if (Object.hasOwn(values, target.name)) values[target.name] = target.value })
      const sample = panel.querySelector('#sample')
      if (sample) sample.onclick = () => {
        values = { restaurant: 'Le Comptoir Démo', city: 'Ville Démo', contact: 'Camille Démo', email: 'camille@example.com', phone: '', message: 'Je souhaite présenter ma carte en ligne.' }
        populate()
      }
      form.addEventListener('submit', event => {
        event.preventDefault()
        const result = validateContact(values)
        values = result.values
        for (const [id] of fields) {
          panel.querySelector('#error-' + id).textContent = result.errors[id] || ''
          form.elements[id].setAttribute('aria-invalid', Boolean(result.errors[id]))
        }
        const firstError = Object.keys(result.errors)[0]
        if (firstError) form.elements[firstError].focus()
        else { step = 2; draw() }
      })
    } else {
      if (done) {
        panel.innerHTML = `<h2 tabindex="-1">${quoteEndpoint ? 'Demande reçue' : 'Simulation terminée'}</h2><p role="status">${quoteEndpoint ? 'JDB Digital pourra vous recontacter avec les coordonnées fournies.' : 'Simulation terminée. Rien n’a été envoyé.'}</p><button class="button outline" id="reset">Nouvelle demande</button>`
      } else {
        panel.innerHTML = `<h2 tabindex="-1">Votre récapitulatif</h2><p>${quoteEndpoint ? 'Vérifiez votre demande avant de l’envoyer.' : 'Vérifiez les informations de cette demande fictive.'}</p><dl class="summary"><dt>Offre</dt><dd>${offer?.name ?? 'À préciser'}</dd><dt>Prix indicatif</dt><dd>${offer?.price ? offer.price + ' €' : 'À définir'}</dd>${fields.map(([id, name]) => `<dt>${name}</dt><dd data-value="${id}"></dd>`).join('')}</dl>${quoteEndpoint ? '<p>Vos coordonnées sont transmises à JDB Digital via Formspree pour répondre à votre demande.</p>' : ''}<div class="form-actions"><button class="button outline" data-prev>Modifier</button><button class="button primary" id="finish">${quoteEndpoint ? 'Envoyer ma demande' : 'Simuler ma demande'}</button><button class="text-button" id="reset">Réinitialiser</button></div><p role="status" id="quote-status"></p>`
        for (const [id] of fields) panel.querySelector('[data-value="' + id + '"]').textContent = values[id] || '—'
        const finish = panel.querySelector('#finish')
        function complete() {
          done = true
          for (const [id] of fields) values[id] = ''
          draw()
        }
        finish.onclick = quoteEndpoint
          ? submissionMessage(panel.querySelectorAll('button'), panel.querySelector('#quote-status'), async () => {
            await sendSubmission(quoteEndpoint, {
              _subject: 'JDB Digital — ' + projectType,
              type_de_projet: projectType,
              prestation: offer?.name ?? 'À préciser',
              activite: values.restaurant,
              ville: values.city,
              nom: values.contact,
              email: values.email,
              telephone: values.phone,
              message: values.message,
            })
            complete()
          })
          : complete
      }
      panel.querySelector('#reset').onclick = () => {
        values = Object.fromEntries(fields.map(([id]) => [id, '']))
        selected = ''
        step = 0
        done = false
        draw()
      }
    }
    const previous = panel.querySelector('[data-prev]')
    if (previous) previous.onclick = () => { step -= 1; draw() }
    if (focus) panel.querySelector('h2').focus()
  }
  draw(false)
}

function openDialog(content, invoker, className = '') {
  const dialog = document.createElement('dialog')
  dialog.className = className
  dialog.setAttribute('aria-labelledby', 'dialog-title')
  dialog.innerHTML = siteMarkup(`<div class="dialog-body"><button class="icon-button dialog-close" aria-label="Fermer" autofocus>${icon('close')}</button>${content}</div>`)
  document.body.append(dialog)
  dialog.querySelector('.dialog-close').onclick = () => dialog.close()
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close() })
  dialog.addEventListener('close', () => { dialog.remove(); invoker.focus() }, { once: true })
  dialog.showModal()
  return dialog
}

async function share(invoker) {
  const url = publicSiteUrl(import.meta.env.VITE_PUBLIC_SITE_URL)
  const dialog = openDialog(`<h2 id="dialog-title">Scannez pour découvrir JDB Digital</h2><div class="qr-display"></div><p class="share-url"></p><div class="share-actions"><button class="button outline" data-copy disabled>Copier le lien</button><a class="button outline" data-png aria-disabled="true">Télécharger PNG</a><a class="button outline" data-svg aria-disabled="true">Télécharger SVG</a>${navigator.share ? '<button class="button outline" data-native disabled>Partager</button>' : ''}</div><p role="status" class="share-status"></p>`, invoker, 'share-dialog')
  dialog.querySelector('.share-url').textContent = url || 'Adresse publique à configurer'
  if (!url) return
  const status = dialog.querySelector('.share-status')
  const copy = dialog.querySelector('[data-copy]')
  copy.disabled = false
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(url); status.textContent = 'Lien copié.' }
    catch { status.textContent = 'Copiez l’adresse affichée ci-dessus.' }
  }
  const native = dialog.querySelector('[data-native]')
  if (native) {
    native.disabled = false
    native.onclick = async () => {
      try { await navigator.share({ title: 'JDB Digital', url }) }
      catch (error) { if (error.name !== 'AbortError') status.textContent = 'Partage indisponible.' }
    }
  }
  try {
    const { default: qr } = await import('qrcode')
    const options = { errorCorrectionLevel: 'M', margin: 4 }
    const [image, png, svg] = await Promise.all([
      qr.toDataURL(url, { ...options, width: 256 }),
      qr.toDataURL(url, { ...options, width: 1024 }),
      qr.toString(url, { ...options, type: 'svg' }),
    ])
    if (!dialog.open) return
    const code = new Image(256, 256)
    code.src = image
    code.alt = 'QR code vers l’accueil de JDB Digital'
    dialog.querySelector('.qr-display').append(code)
    const svgUrl = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    for (const [type, href] of [['png', png], ['svg', svgUrl]]) {
      const link = dialog.querySelector('[data-' + type + ']')
      link.href = href
      link.download = 'jdb-digital-acces.' + type
      link.removeAttribute('aria-disabled')
    }
    dialog.addEventListener('close', () => URL.revokeObjectURL(svgUrl))
  } catch {
    status.textContent = 'Le QR code n’a pas pu être généré.'
  }
}

function setupHome() {
  const frame = document.querySelector('#scene')
  const toggle = document.querySelector('.scene-toggle')
  const picture = frame.querySelector('.hero-image')
  const help = document.querySelector('#scene-help')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let scenePromise
  let scene
  let opened = false
  let subject = 'burger'
  const recoverPicture = () => { picture.src = sitePath('/scene.svg') }
  picture.addEventListener('error', recoverPicture, { once: true })
  if (picture.complete && !picture.naturalWidth) recoverPicture()

  function showFallback() {
    frame.classList.remove('rendered')
    picture.src = sitePath(subject === 'bissap' ? '/bissap.webp' : opened ? '/scene-open.svg' : '/scene.svg')
    help.textContent = 'Rotation indisponible sur cet appareil.'
  }
  frame.addEventListener('webglcontextlost', () => {
    scene = null
    scenePromise = Promise.resolve(null)
    showFallback()
  }, true)

  async function load() {
    scenePromise ??= import('./scene.js').then(({ mountScene }) => {
      scene = mountScene(frame.querySelector('.live-scene'))
      frame.classList.add('rendered')
      help.textContent = 'Glissez dans toutes les directions pour explorer la scène.'
      return scene
    }).catch(() => { showFallback(); return null })
    return scenePromise
  }

  async function choose(next) {
    subject = next
    toggle.hidden = next !== 'burger'
    document.querySelectorAll('[data-subject]').forEach(item => item.setAttribute('aria-pressed', item.dataset.subject === next))
    const current = await load()
    if (subject !== next) return null
    if (current) current.select(next)
    else showFallback()
    return current
  }
  document.querySelectorAll('[data-subject]').forEach(item => {
    item.onclick = () => choose(item.dataset.subject)
  })
  document.querySelectorAll('[data-rotate]').forEach(item => {
    item.onclick = async () => (await load())?.rotate(...item.dataset.rotate.split(',').map(Number))
  })
  document.querySelector('#scene-reset').onclick = async () => (await load())?.reset()
  picture.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || scene) return
    const pointer = event.pointerId
    let x = event.clientX
    let y = event.clientY
    let yaw = 0
    let pitch = 0
    let current
    picture.setPointerCapture(pointer)

    function move(next) {
      if (next.pointerId !== pointer) return
      const dx = (x - next.clientX) * 0.013
      const dy = (next.clientY - y) * 0.009
      if (current) current.rotate(dx, dy)
      else { yaw += dx; pitch += dy }
      x = next.clientX
      y = next.clientY
    }
    function stop() {
      picture.removeEventListener('pointermove', move)
    }
    picture.addEventListener('pointermove', move)
    picture.addEventListener('lostpointercapture', stop, { once: true })
    choose(subject).then(active => {
      current = active
      current?.rotate(yaw, pitch)
    })
  })
  reduced.addEventListener('change', () => scene?.setOpen(opened, true))

  toggle.onclick = async () => {
    opened = !opened
    toggle.setAttribute('aria-pressed', opened)
    toggle.querySelector('span').textContent = opened ? 'Refermer la cloche' : 'Soulever la cloche'
    const current = await load()
    if (current) current.setOpen(opened, reduced.matches)
    else showFallback()
  }
}

const project = new URLSearchParams(location.search).get('projet')
const enterpriseProject = project === 'entreprise' || project === 'libre'
const path = location.pathname.replace(/\/$/, '').slice(base.length - 1) || '/'
const demoId = path.match(/^\/demo\/(kellar|minuit)$/)?.[1]
let content
let title
if (path === '/') {
  content = home()
  title = 'Le studio des restaurants indépendants'
} else if (demoId) {
  content = renderMenu(demoId)
  title = restaurants[demoId].name + ' · Carte fictive'
} else if (path === '/devis') {
  content = quote(enterpriseProject)
  title = enterpriseProject ? 'Devis pour votre entreprise' : 'Devis pour votre restaurant'
} else if (path === '/prototype') {
  title = 'À propos du prototype'
  content = `<main id="main" class="shell internal narrow">${label('DÉMONSTRATION')}<h1>Un prototype<span>.</span></h1><p>JDB Digital est présenté ici sous la forme d’un prototype. Les restaurants, les cartes, les prix et les horaires de démonstration sont fictifs.</p><p>Les simulations ne transmettent aucune donnée. Un formulaire d’envoi réel indique son destinataire et le rôle de Formspree avant la confirmation. Les restaurants fictifs servent uniquement à essayer les cartes interactives.</p>${button('Retour à l’accueil', '/')}</main>`
} else {
  title = 'Page introuvable'
  content = `<main id="main" class="shell internal narrow">${label('ERREUR 404')}<h1>Page introuvable<span>.</span></h1>${button('Retour à l’accueil', '/')}</main>`
}
document.title = title + ' | JDB Digital'
document.querySelector('meta[name=description]').content = demoId ? restaurants[demoId].caption : title + '. Prototype JDB Digital pour la restauration indépendante.'
app.innerHTML = siteMarkup(header() + content + footer())

const navToggle = document.querySelector('#nav-toggle')
const mobileNav = document.querySelector('#mobile-nav')
function setNav(open) {
  mobileNav.hidden = !open
  navToggle.setAttribute('aria-expanded', open)
  navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Menu')
  navToggle.innerHTML = icon(open ? 'close' : 'menu')
}
navToggle.onclick = () => setNav(mobileNav.hidden)
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !mobileNav.hidden && !document.querySelector('dialog[open]')) {
    setNav(false)
    navToggle.focus()
  }
})
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setNav(false)))
document.querySelectorAll('[data-share]').forEach(button => button.onclick = () => share(button))
function setupFilms() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  for (const stage of document.querySelectorAll('.film-stage')) {
    const video = stage.querySelector('video')
    const button = stage.querySelector('.motion-button')
    let visible = false
    let manual = null

    function sync() {
      if (!visible || document.hidden || (manual ?? !reduced.matches) === false) {
        video.pause()
        return
      }
      if (!video.src) video.src = video.dataset.motion
      video.play().catch(() => video.classList.remove('is-playing'))
    }
    function updateControl() {
      button.setAttribute('aria-label', video.paused ? 'Lire l’animation' : 'Mettre l’animation en pause')
      button.querySelector('span').textContent = video.paused ? '▶' : 'Ⅱ'
    }
    video.addEventListener('playing', () => { video.classList.add('is-playing'); updateControl() })
    video.addEventListener('pause', updateControl)
    button.onclick = () => { manual = video.paused; sync() }
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', () => { manual = null; sync(); updateControl() })
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) { button.hidden = false; updateControl() }
      sync()
    }, { threshold: 0.25 }).observe(stage)
  }
}

if (path === '/') { setupHome(); setupFilms() }
if (path === '/devis') setupQuote(enterpriseProject)
if (demoId) {
  document.querySelectorAll('[data-category]').forEach(filter => filter.onclick = () => {
    const category = filter.dataset.category
    document.querySelectorAll('[data-category]').forEach(item => item.setAttribute('aria-pressed', item === filter))
    document.querySelectorAll('[data-dish]').forEach(dish => { dish.hidden = category !== 'Tous' && dish.dataset.group !== category })
  })
  document.querySelectorAll('[data-dish]').forEach(button => button.onclick = () => {
    const [name, category, price, description] = restaurants[demoId].dishes[Number(button.dataset.dish)]
    openDialog(`<img class="dish-dialog-photo" src="${dishPhoto(demoId, Number(button.dataset.dish))}" alt=""><p class="eyebrow">${category}</p><h2 id="dialog-title">${name}</h2><p>${description}</p><strong>${price} €</strong>`, button)
  })
  document.querySelector('#simulate-call').onclick = () => { document.querySelector('#call-status').textContent = 'Démonstration, aucun appel effectué.' }
}
if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
