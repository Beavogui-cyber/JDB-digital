export const offers = [
  { id: 'qr', name: 'QR code', price: 10, description: 'Un QR code PNG et PDF vers votre carte déjà en ligne. Vous fournissez le lien.' },
  { id: 'menu', name: 'Menu PDF', price: 25, description: 'Une page, jusqu’à dix plats. QR inclus si vous fournissez le lien du PDF hébergé.' },
  { id: 'google', name: 'Fiche Google', price: 20, description: 'Une séance sur votre fiche existante pour actualiser les horaires, le téléphone et le lien du menu.' },
  { id: 'insta', name: 'Visuels Instagram', price: 30, description: 'Trois visuels fixes et trois légendes à partir de vos photos. Vous publiez les contenus.' },
  { id: 'site', name: 'Mini-site restaurant', price: 79, description: 'Une page sur modèle, dix plats, horaires, adresse, bouton d’appel et QR. Vous fournissez l’hébergement.' },
]

export const restaurants = {
  kellar: {
    name: 'Table de Kéllar', kind: 'Cuisine guinéenne', caption: 'Des recettes guinéennes généreuses, à retrouver dans une carte aux couleurs de terre cuite.',
    hours: 'Mardi au dimanche · 12 h–15 h et 18 h–22 h',
    dishes: [
      ['Riz sauce arachide', 'Plats', 13, 'Riz blanc et sauce arachide mijotée, légumes et épices douces.'],
      ['Poulet yassa', 'Plats', 15, 'Poulet mariné au citron, oignons fondants et riz parfumé.'],
      ['Bananes plantain', 'Accompagnements', 5, 'Plantains mûrs dorés à la poêle.'],
      ['Salade de crudités', 'Accompagnements', 4, 'Tomate, concombre et vinaigrette citronnée.'],
      ['Jus de gingembre', 'Boissons', 4, 'Gingembre frais, citron vert et sucre de canne.'],
      ['Bissap maison', 'Boissons', 3, 'Infusion glacée de fleurs d’hibiscus et de menthe.'],
    ],
  },
  minuit: {
    name: 'Minuit Smash', kind: 'Smash burgers', caption: 'Une carte de burgers et d’accompagnements pour les petites et grandes faims du soir.',
    hours: 'Mercredi au dimanche · 18 h–00 h',
    dishes: [
      ['Smash classique', 'Burgers', 12, 'Double steak, cheddar, pickles et sauce maison.'],
      ['Smash végétal', 'Burgers', 13, 'Galette végétale grillée, laitue et sauce fumée.'],
      ['Frites épicées', 'Accompagnements', 5, 'Frites croustillantes au paprika et au piment doux.'],
      ['Rondelles d’oignon', 'Accompagnements', 5, 'Rondelles dorées et sauce barbecue.'],
      ['Citronnade', 'Boissons', 4, 'Citron pressé et eau pétillante.'],
      ['Thé glacé pêche', 'Boissons', 4, 'Thé noir infusé à froid et sirop de pêche.'],
    ],
  },
}
