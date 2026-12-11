# Rapport d’audit

Projet : `311films-maquette` · 11/12/2026 17:24:45 · 16 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/realisations,/savoir-faire,/jean-klotz,/contact,/404

## Résumé

- Statut : **28 échec(s)**
- Passe : `20261211-170910-rapide-cible` · version ?v=1
- Échecs : **28**
- À regarder : **24**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (36), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (5), vitesse (5), captures (1)

## Échecs

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/` — section#moteur > figure.media.moteur-media > picture > img « Un homme lève les yeux, lumière douce de fin de jo » — real-tv-7 (3/5, faible, 92 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — section#moteur > figure.media.moteur-media > picture > img « Un homme lève les yeux, lumière douce de fin de jo » — real-tv-7 (3/5, faible, 91 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/savoir-faire` — div.etalonnage-image > figure.media.etal-avant > picture > img — grok/post-production-plat (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### contraste sur image (3)

- **contraste sur image** — `/` — section#debut > div.ouv-texte.conteneur > h1.ouv-titre > span.ouv-ligne:nth-of-type(1) « Des films pour les marques, » — 2.29:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/` — section#debut > div.ouv-texte.conteneur > h1.ouv-titre > span.ouv-ligne:nth-of-type(1) « Des films pour les marques, » — 2.41:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/` — section#debut > div.ouv-texte.conteneur > h1.ouv-titre > span.ouv-ligne:nth-of-type(2) « avec un regard de cinéma. » — 2.42:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_

### zone tactile sous 44 px (4)

- **zone tactile sous 44 px** — `/` — section#prises > p.claquette-suite > a.lien-fleche:nth-of-type(1) « Toutes les réalisations » — 194 × 40 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — section#prises > p.claquette-suite > a.lien-fleche:nth-of-type(2) « Lancer votre prise » — 163 × 40 px _(320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — dl.coord-liste.fx-fini > div:nth-of-type(1) > dd > a.courriel « jean@311films.com » — 177 × 31 px _(390×844 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — dl.coord-liste > div:nth-of-type(1) > dd > a.courriel « jean@311films.com » — 177 × 31 px _(390×844 sansJs, 320×568 sansJs)_

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/contact` — section#debut > div.ct-texte > h1.ct-titre « Parlons de votre film. » — haut 370 px, bas 408 px, zone 65–390 px _(844×390 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.ct-texte > p.ct-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Remplir le brief » _(844×390 normal)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/jean-klotz` — .frise — Scrollable region must have keyboard access _(390×844 normal)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/jean-klotz` — section#debut > figure.media.jk-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.conteneur.jk-texte > h1.jean-nom « Jean Klotz » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/savoir-faire` — div.conteneur.sf-grille > div.sf-prod-visuel:nth-of-type(2) > figure.media.sf-media > figcaption.mention-ia « Illustration générée » — avec div.conteneur.sf-grille > div.sf-prod-visuel:nth-of-type(2) > svg.bague > text _(390×844 normal, 390×844 sansJs, 320×568 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/savoir-faire` — div.etalonnage:nth-of-type(2) > div.etalonnage-image > figure.media.etal-avant > figcaption.mention-ia « Illustration générée » — avec div.etalonnage-image > div.etal-apres > figure.media.etal-apres-media > figcaption.mention-ia « Illustration générée » _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/savoir-faire` — div.conteneur.sf-grille > div.sf-prod-visuel:nth-of-type(2) > figure.media.sf-media > figcaption.mention-ia « Illustration générée » — avec div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(2) _(390×844 sansJs, 320×568 sansJs)_

### texte sous 12 px (9)

- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(1) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(2) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(3) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(4) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(5) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(6) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(7) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(8) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **texte sous 12 px** — `/savoir-faire` — div.sf-prod-visuel:nth-of-type(2) > svg.bague > g.bague-tourne > text:nth-of-type(9) — 11.0 px _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_

### clavier (1)

- **clavier** — `/contact` — input «  » — le focus arrive sur un élément caché _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 13 % d'images de plus de 50 ms, tâche la plus longue 142 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (10)

- **section sans visuel** — `/` — section#marques « 19 marques, de la pub télé à l’affiche. Elles ont  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#metiers « De l’idée à la copie finale. 311 Films intervient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#brief « Le brief Trois étapes : le projet, l’échéance, vos » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/contact` — section#coordonnees « En direct E-mail jean@311films.com Téléphone 06 62 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs, 1366×768 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/jean-klotz` — section#parcours « Le parcours, image par image. Du plateau aux défil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/jean-klotz` — section#marques « Avant 311, déjà des marques. Les formats courts pr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/jean-klotz` — section#appel « Un projet à lui confier ? Jean répond lui-même, pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/realisations` — section#appel « Votre film manque à la liste ? Racontez-le à Jean  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs, 844×390 normal)_
- **section sans visuel** — `/realisations` — section#debut « Réalisations Des films pour tous les écrans. Parle » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/savoir-faire` — section#appel « Un film à faire ? Décrivez le format, l’écran et l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansJs, 844×390 normal, 320×568 sansJs, 390×844 sansWebgl)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 45 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### texte de contenu sous 13 px (ordinateur) (8)

- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ct-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/jean-klotz` — section#debut > figure.media.jk-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — section#debut > div.viseur:nth-of-type(2) > figure.media.viseur-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — div.conteneur.sf-grille > div.sf-texte:nth-of-type(1) > figure.media.sf-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — div.conteneur.sf-grille > div.sf-prod-visuel:nth-of-type(2) > figure.media.sf-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — div.etalonnage:nth-of-type(2) > div.etalonnage-image > figure.media.etal-avant > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — div.etalonnage-image > div.etal-apres > figure.media.etal-apres-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.ct-texte > p.ct-info:nth-of-type(4) « Réponse de Jean Klotz en personne » _(844×390 normal)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/jean-klotz` — écran différent à la même position après rechargement (7.3 %), voir comparaisons/rechargement-jean-klotz-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/savoir-faire` — écran différent à la même position après rechargement (4.6 %), voir comparaisons/rechargement-savoir-faire-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/jean-klotz` — ol.frise-piste — frise : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 56 min de travail pour 55 min de budget, 29 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 32 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /, /contact, /jean-klotz, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2329 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2252 ms depuis le premier octet
- Ouverture /jean-klotz (1366×768) : 2357 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2744 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2504 ms depuis le premier octet
- film de l'ouverture /savoir-faire 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2355 ms depuis le premier octet
- Ouverture /contact (390×844) : 2264 ms depuis le premier octet
- Ouverture /jean-klotz (390×844) : 2389 ms depuis le premier octet
- film de l'ouverture /jean-klotz 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (390×844) : 2714 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2583 ms depuis le premier octet
- film de l'ouverture /savoir-faire 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 339 images d’intro, 29 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /jean-klotz : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 140, tâche la plus longue 0 ms
- Fluidité /jean-klotz 1366×768 (molette) : 0 % d'images lentes sur 184, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 549, tâche la plus longue 50 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 222, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1454, tâche la plus longue 52 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1378, tâche la plus longue 0 ms
- Fluidité /jean-klotz 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /jean-klotz 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /realisations 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /savoir-faire 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /jean-klotz 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /realisations 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /savoir-faire 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.65 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /jean-klotz : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.38 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/contact,/jean-klotz,/savoir-faire --seulement=fichiers,mesures,parcours,fluidite
```
