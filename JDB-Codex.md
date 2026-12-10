# JDB Digital • Brief à exécuter dans Codex

Construis un prototype fonctionnel en français du site de JDB Digital, projet de Jean Dobo Beavogui, étudiant en économie et gestion, parcours INGI. L’agence débute et aide les restaurants indépendants à mettre leur carte en ligne et à présenter leurs plats. Le visiteur principal est un gérant sur téléphone entre deux services. Il doit pouvoir tester une carte, comprendre le prix et préparer une demande en moins de trois minutes.

Travaille dans le dépôt ouvert. Inspecte d’abord ses consignes, sa structure, ses scripts et son gestionnaire de paquets. Préserve le travail existant. Présente un plan court puis réalise les lots dans l’ordre sans t’arrêter au plan. Vérifie chaque lot. Ne publie rien, ne crée aucun compte et n’engage aucune dépense. Le site entier reste une démonstration. Affiche « Prototype • Aucun envoi réel » près du formulaire et identifie chaque restaurant fictif. N’invente aucun client, avis, partenaire, certification ou résultat commercial.

## 1. Direction artistique — le comptoir de minuit

Imagine une petite enseigne de restauration de nuit transformée en studio numérique. L’identité Gen Z repose sur une typographie massive, des stickers inclinés, des formes tactiles et un objet 3D original. Laisse respirer les textes. Évite les fonds surchargés, les effets de curseur, les défilements forcés et les rangées de cartes identiques.

- Fond encre #13111A, texte vanille #FFF7E8, boutons citron #D4FF49 avec texte encre. Lavande #B69AFF pour la scène et mandarine #FF7548 pour les détails. Utilise des variables CSS.
- Titres en Space Grotesk gras et texte en Inter si disponibles localement, sinon polices système. Titres fluides de 44 à 104 px, interligne proche de 1. Texte courant de 16 à 19 px. Aucun texte utile dans le canvas.
- Signature typographique JDB. avec point citron. Crée un petit pictogramme de cloche de service en SVG original pour le favicon. Rédige des phrases courtes, en vouvoyant le restaurateur.
- Première accroche « Votre menu mérite le premier plan. » Sous-titre « Menus QR, mini-sites et visuels pour restaurants indépendants. » Boutons « Tester un menu » et « Voir les prix ». Le premier ouvre directement la démo Kéllar. Affiche « Menu PDF dès 25 € » en précisant que le QR seul coûte 10 €.

## 2. Plans des écrans

| Zone | Ordinateur, dès 1024 px | Mobile, de 320 à 767 px |
| --- | --- | --- |
| Navigation | Logo à gauche, Services, Démos, Tarifs, À propos au centre, Préparer un devis à droite | Logo, Devis et bouton Menu. Tiroir refermable avec Échap, retour du focus au bouton |
| Premier écran | Grille de 12 colonnes, texte sur 6, scène sur 6. Largeur maximale 1280 px | Marges de 20 px, titre, sous-titre, actions puis scène de 240 à 300 px. Priorité au premier bouton |
| Services | Liste numérotée en trois lignes, chaque ligne mène aux prix associés | Accordéons natifs avec exemple concret et lien vers le tarif |
| Démos | Deux grandes affiches côte à côte, chacune montre un extrait de carte | Une affiche par ligne avec bouton visible sans survol |
| Tarifs | Cinq lignes avec prix alignés à droite et bouton Choisir | Prix, limites et bouton regroupés par offre, sans défilement horizontal |
| À propos et FAQ | Deux colonnes, portrait typographique de Jean et questions dépliables | Blocs empilés, puis bouton Préparer un devis et pied de page |

Sur tablette de 768 à 1023 px, limite les titres à 72 px, passe la scène sous les actions si le titre occupe plus de quatre lignes et conserve les deux affiches si elles restent lisibles. Respecte le zoom à 200 %. Le menu fixe ne doit masquer ni les ancres ni le focus.

## 3. Scène 3D originale

Crée un comptoir en forme de socle lavande, une cloche de service chromée avec poignée citron et un burger stylisé en volume sous la cloche. Construis les pains arrondis, le steak, la salade ondulée et la tranche de fromage avec des géométries simples. Utilise un éclairage doux, une lumière latérale chaude et une ombre de contact. Cadrage trois quarts légèrement plongeant. Aucun modèle distant requis.

1. Affiche immédiatement une illustration SVG originale du même sujet dans un espace réservé. Charge la 3D après le contenu principal, seulement quand la zone est visible.
2. Sur ordinateur, inclinaison maximale de 6 degrés au mouvement du pointeur. Le bouton HTML « Soulever la cloche » déclenche une ouverture de 600 ms, puis devient « Refermer la cloche ». La cloche reste dans le cadre. Le burger reste posé sur le socle.
3. Sur mobile, seul le bouton déclenche l’animation. Préserve le défilement tactile. Aucune animation en boucle. Rends la scène à la demande et borne le ratio de pixels à 1,5.
4. Si WebGL est indisponible, si le chargement échoue ou si la réduction des animations est demandée, utilise deux états SVG instantanés. Bouton clavier avec état annoncé. Canvas décoratif ignoré des lecteurs d’écran. Toutes les actions commerciales fonctionnent sans 3D.

## 4. Arborescence et comportements

- / contient dans cet ordre le premier écran, #services, #demos, #tarifs, #apropos, #faq et le pied de page. Le logo retourne en haut. Les liens depuis les pages internes reviennent à la bonne section.
- /demo/kellar présente « Table de Kéllar », cuisine guinéenne fictive. Palette terre cuite et crème, titres élégants. Exemples de plats à compléter avec des prix fictifs en euros entre 3 et 16 € — riz sauce arachide, poulet yassa, jus de gingembre.
- /demo/minuit présente « Minuit Smash », fast-food fictif. Noir, orange et typographie compacte. Exemples — smash classique, burger végétal, frites épicées, citronnade.
- Pour chaque démo, prévoir au moins six articles répartis dans trois catégories, un filtre Tous et un bouton par catégorie, une fiche de plat avec description et prix, des horaires fictifs et un retour vers /devis?offre=site. Les prix restent visibles sans ouvrir la fiche. Le bouton de simulation de contact affiche « Démonstration, aucun appel effectué ». Aucun vrai numéro, aucune commande ni paiement.
- /devis accepte le paramètre offre. Une valeur inconnue affiche « À préciser ». Le visiteur peut changer d’offre. Le lien Retour aux tarifs fonctionne même après une ouverture directe.
- Pied de page avec nom du projet, « Bruxelles • Malines • Annecy — zones envisagées » et lien vers /prototype expliquant le caractère fictif et les données non envoyées. Prévoir une page d’erreur avec retour à l’accueil.

## 5. Catalogue unique et contenu commercial

Les prix sont des propositions de lancement pour les trois premiers restaurants. Aucun faux compteur de places. Une seule prestation à la fois, un établissement, une langue, une série de petites corrections. Délai visé de cinq jours ouvrés après réception des éléments et accord sur le devis.

| Identifiant | Prix unique | Inclus |
| --- | --- | --- |
| qr | 10 € | QR code PNG et PDF vers un menu déjà en ligne. Lien fourni par le client |
| menu | 25 € | Menu PDF d’une page, dix plats maximum. QR inclus si le client fournit le lien du PDF hébergé |
| google | 20 € | Une séance avec le gérant sur sa fiche existante pour horaires, téléphone et lien du menu |
| insta | 30 € | Trois visuels fixes et trois légendes à partir des photos fournies. Publication par le client |
| site | 79 € | Une page sur modèle, dix plats, horaires, adresse, bouton d’appel et QR. Hébergement compatible fourni par le client |

Associe les services « Carte et mini-site » à menu, qr et site, « Visibilité locale » à google et « Réseaux sociaux » à insta. Pour À propos, présente Jean comme étudiant qui lance son projet. Pour la FAQ, explique qui fournit les photos et prix, qui paie le domaine et l’hébergement, le délai et la correction incluse. Exclure maintenance, gestion quotidienne des comptes, publicité, réservation et paiement. Aucun abonnement.

## 6. Simulateur de demande

Étape 1 — Choisir une offre ou « À préciser ». Afficher son prix et ses limites depuis le catalogue. Étape 2 — Demander nom du restaurant, ville, nom du contact, e-mail ou téléphone et message facultatif de 1 000 caractères. Indiquer « Utilisez des données fictives ». Fournir un bouton Remplir un exemple avec une adresse en example.com. Étape 3 — Montrer un récapitulatif modifiable et le prix indicatif, ou « À définir » si le besoin est inconnu.

Valider les champs après suppression des espaces. Accepter les accents. Exiger au moins un contact valide. Lier chaque erreur à son champ. Conserver les saisies lors du retour à l’étape précédente. Le bouton « Simuler ma demande » affiche « Simulation terminée. Rien n’a été envoyé. » Ajouter Réinitialiser. Conserver les données uniquement dans la mémoire de la page, sans stockage, logs, adresse URL contenant des coordonnées ni requête réseau. Pas de serveur de devis en V1.

## 7. Architecture technique proposée

Pour un dépôt vide, utiliser Vite, React, TypeScript, React Router, CSS natif, Three.js et React Three Fiber. Adapter ces choix à un dépôt existant compatible. Garder la 3D dans un module chargé à la demande. Éviter les bibliothèques d’animation supplémentaires.

| Emplacement | Responsabilité |
| --- | --- |
| src/app | Routes, structure commune, gestion du focus et des ancres |
| src/pages | Home, RestaurantDemo, Quote, Prototype, NotFound |
| src/components | En-tête, navigation mobile, boutons, tarifs, FAQ et pied de page |
| src/features/scene | Cloche, burger, lumières, illustration de repli, gestion des erreurs |
| src/features/menu | Filtres, liste des plats, fiche accessible |
| src/features/quote | Étapes, validation et récapitulatif |
| src/data | offers.ts et restaurants.ts, sources uniques typées pour les prix et les menus |
| src/styles | Variables, styles communs, grilles et réduction des animations |
| public | Favicon et illustrations originales optimisées |
| tests | Tests de validation, sélection des offres et navigation de bout en bout |

Les routes doivent fonctionner après actualisation. Documenter la redirection vers index.html pour un hébergement statique. Ajouter titre et description propres à chaque page et noindex sur tout le prototype.

## 8. Lots à réaliser et critères de réception

1. Initialisation. Vérifier le lancement local, installer uniquement les dépendances utiles et poser les routes, les données et le thème. Chaque URL affiche le bon titre.
2. Accueil. Réaliser la page complète avec illustration SVG avant toute 3D. Sur 360 px, le premier bouton est visible sans avoir à parcourir la scène.
3. Restaurants. Construire un composant commun piloté par les deux jeux de données. Tester chaque catégorie, le retour à Tous et la fermeture de la fiche au clavier.
4. Devis. Relier les cinq boutons aux bons prix. Tester une offre inconnue, un contact vide, un e-mail seul, un téléphone seul, le retour en arrière et la réinitialisation. Vérifier qu’aucun envoi réseau ne se produit.
5. Scène. Implémenter les volumes et l’ouverture, puis comparer avec la version SVG. Tester avec WebGL désactivé et avec réduction des mouvements.
6. Recette. Tester à 320, 390, 768, 1024 et 1440 px. Vérifier clavier, focus visible, contrastes, boutons de 44 px au minimum et absence de débordement horizontal. Viser Lighthouse mobile ≥ 85 en performance et ≥ 95 en accessibilité sur la compilation de production. Rapporter uniquement les mesures réellement effectuées.
7. Livraison. Exécuter compilation, contrôle des types, lint et tests disponibles. Corriger les erreurs. Fournir README en français avec commandes exactes, emplacement des prix, ajout d’un plat et limites du prototype. Joindre si possible deux captures de l’accueil à 390 et 1440 px. Indiquer les tests non réalisés et les raisons.

## 9. Conditions avant une future mise en ligne commerciale

Garder cette phase séparée. Confirmer l’identité commerciale, le droit d’exercer, les prix et les textes légaux. Obtenir les autorisations de contenu, brancher un véritable traitement des devis, définir les destinataires et la durée de conservation, puis tester l’envoi et les erreurs avant de retirer les mentions de simulation. Ne pas exécuter cette phase dans le prototype.

## 10. QR code d’accès à JDB Digital — obligatoire en V1

Ce lot fait partie du prototype. Le réaliser après le lot 4, avant la recette. Le QR de partage de l’agence est gratuit et distinct du produit « QR code » vendu 10 €.

- Ajouter « Partager le site » dans la navigation, le menu mobile et le pied de page. Ouvrir une fenêtre accessible avec titre « Scannez pour découvrir JDB Digital », QR noir sur fond blanc, URL lisible, bouton Copier le lien, Télécharger PNG, Télécharger SVG et Fermer. Échap ferme la fenêtre et rend le focus. Sur mobile, proposer aussi le partage natif si disponible.
- Générer le QR dans le navigateur avec le paquet qrcode, sans service distant ni raccourcisseur. Encoder uniquement l’adresse publique de l’accueil, jamais l’URL de la page courante, les paramètres du devis ou une donnée du visiteur. Définir VITE_PUBLIC_SITE_URL dans .env.example avec valeur vide. Accepter une URL publique HTTPS configurée avec son éventuel sous-dossier. Retirer paramètres et fragments. Refuser les URL locales, privées, de test et les identifiants intégrés. Sans adresse publique valide, afficher « Adresse publique à configurer » et désactiver copie, partage et téléchargements. Ne pas inventer un domaine ou afficher un faux QR.
- Utiliser correction M, marge blanche de quatre modules, aucun logo superposé, rendu net de 256 px ajustable sur petit écran, export PNG de 1024 px et SVG vectoriel. Fichiers jdb-digital-acces.png et jdb-digital-acces.svg. Prévoir un style d’impression avec QR de 40 mm, nom du site et URL lisible.
- Tester la configuration vide et les URL refusées. Tester le décodage de l’export avec une URL de test injectée uniquement dans les tests. Après déploiement autorisé, configurer la vraie URL, reconstruire le site et vérifier le scan à l’écran et sur papier avec un téléphone en données mobiles. Le scan doit ouvrir l’accueil sans connexion. Signaler toute vérification en attente. Documenter qu’un changement de domaine exige une nouvelle impression si l’ancienne adresse ne redirige plus.
