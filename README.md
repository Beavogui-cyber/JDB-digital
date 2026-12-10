# JDB Digital

Prototype en français d’un studio web pour restaurants indépendants. Les restaurants et les coordonnées de démonstration sont fictifs. Le simulateur conserve les saisies en mémoire et ne déclenche aucun envoi.

## Essayer le site dans Firefox

Sur GitHub, ouvrez [JDB-Digital.html](telechargements/JDB-Digital.html) et cliquez sur **Download raw file**. Ouvrez ensuite le fichier téléchargé dans Firefox avec **Ctrl + O** (ou **⌘ + O** sur Mac). Cette version autonome inclut les menus, les photos et la 3D.

## Développement

Prérequis Vite · Node.js 20.19+ ou 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```

Vite affiche le port dans le terminal. Le dossier `dist/` contient la compilation de production. Pour servir les routes après actualisation, configurez l’hébergement statique pour servir les fichiers existants normalement et rediriger les autres chemins vers `/index.html`. Le prototype demande aux moteurs de ne pas l’indexer.

## Préparer la mise en ligne

Servez `dist/` sur un hébergement HTTPS, à la racine du domaine ou du sous-domaine. Gardez la règle de redirection vers `/index.html` pour ouvrir les liens directement. Vérifiez le partage QR avec l’adresse HTTPS réelle du site.

Pour GitHub Pages, `bash scripts/build-pages.sh` prépare le dossier `dist-pages/`, avec les URL sous `/JDB-digital/`, les routes directement accessibles et le QR pointant vers l’accueil. La branche `gh-pages` sert les fichiers produits depuis sa racine.

La compilation applique une politique de sécurité du contenu (CSP) qui limite le chargement des scripts et des ressources et bloque les soumissions de formulaires. Si l’hébergeur permet de configurer les en-têtes HTTP, ajoutez `Content-Security-Policy: frame-ancestors 'none'` et `X-Content-Type-Options: nosniff`. Les modes de démonstration n’utilisent ni serveur de collecte ni stockage local. Les fichiers d’environnement locaux sont exclus de Git.

Pour mettre à jour le fichier autonome après une compilation, exécutez `python3 scripts/build-portable.py`. Le fichier généré embarque les médias, les polices et son propre profil CSP adapté à l’ouverture hors ligne.

## Activer la réception des demandes

Dans Formspree, créez un formulaire « Devis JDB Digital » et un formulaire « Commandes », puis configurez et vérifiez l’adresse de notification qui doit recevoir les demandes. Copiez leurs URL publiques `https://formspree.io/f/…` dans les variables `VITE_QUOTE_FORM_URL` et `VITE_ORDER_FORM_URL` de `.env.local`. Ces URL sont des identifiants publics. Les mots de passe et les clés privées restent dans le compte du prestataire.

Pour activer les commandes, ajoutez dans `src/data.js` un véritable restaurant avec l’accord de son gérant, une carte et des prix validés, ses horaires et `demo: false`. Ajoutez les images correspondantes au répertoire `public/`. Les clients demandent un retrait sur place. L’établissement confirme la disponibilité, le montant et l’heure de retrait. Le site ne collecte aucun paiement.

Recompilez avec `bash scripts/build-pages.sh` puis, après le déploiement, envoyez une demande de test sans coordonnées réelles dans chaque parcours et vérifiez la réception dans la boîte configurée. Les adresses de formulaire absentes laissent le devis et les restaurants fictifs en démonstration. Générez le fichier HTML autonome depuis une compilation sans URL de formulaire.

## Contenu

- Pour modifier un prix ou les limites d’une offre, éditez `offers` dans `src/data.js`. Les tarifs et le devis lisent la même source.
- Pour ajouter un plat, ajoutez `[nom, catégorie, prix en euros, description]` à la liste du restaurant dans `src/data.js`. Les filtres se construisent à partir des catégories présentes. Ajoutez la photo correspondante dans `public/plats`, avec le nom du restaurant et la position du plat (par exemple `kellar-6.webp`).
- Les cartes interactives sont accessibles à `/demo/kellar` et `/demo/minuit`. Pour préremplir le devis, utilisez une adresse telle que `/devis?offre=site`.
- La scène Three.js se lance à la demande. Sur écran tactile ou à la souris, faites glisser le burger ou les verres de bissap pour les faire pivoter. Les flèches apparaissent au focus clavier. Les deux séquences se lisent sans son lorsque leur section est visible, avec une commande de pause. Lorsque WebGL est indisponible, la cloche utilise deux états SVG et le bissap s’affiche en image. La préférence de réduction des animations rend l’ouverture de la cloche instantanée.

Le parcours `/devis?projet=libre` accueille aussi les demandes des commerçants, artisans, indépendants et associations.

## QR de partage

Copiez `.env.example` dans `.env.local` et définissez `VITE_PUBLIC_SITE_URL` avec l’adresse HTTPS publique de l’accueil, sous-dossier compris si nécessaire. Relancez Vite ou reconstruisez le site après modification. Sans adresse publique valide, les actions de partage et de téléchargement sont désactivées.

Après un déploiement autorisé, vérifiez le scan à l’écran et sur papier avec un téléphone en données mobiles. Si le domaine change, réimprimez les QR déjà distribués lorsque l’ancienne adresse ne redirige plus.
