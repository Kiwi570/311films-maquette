# Rapport d’audit

Projet : `311films-maquette` · 11/12/2026 17:43:49 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-172705-standard` · version ?v=1
- Échecs : **0**
- À regarder : **19**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (4), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (5), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-170910-rapide-cible | rapide | /,/realisations,/savoir-faire,/jean-klotz,/contact,/404 | toutes | 28 | 24 | 1 | échecs |
| **20261211-172705-standard** (celle-ci) | standard | toutes | toutes | 0 | 19 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte.conteneur > p.ouv-info:nth-of-type(3) « Pub TV · films digitaux · formats verticaux · phot » _(844×390 normal, 320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/jean-klotz` — section#debut > div.conteneur.jk-texte > p.jk-info:nth-of-type(4) « La Fémis · cinéma · mode · brand content » _(320×568 normal)_

### section sans visuel (10)

- **section sans visuel** — `/` — section#marques « 19 marques, de la pub télé à l’affiche. Elles ont  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#metiers « De l’idée à la copie finale. 311 Films intervient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#brief « Le brief Trois étapes : le projet, l’échéance, vos » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#coordonnees « En direct E-mail jean@311films.com Téléphone 06 62 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/jean-klotz` — section#parcours « Le parcours, image par image. Du plateau aux défil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/jean-klotz` — section#marques « Avant 311, déjà des marques. Les formats courts pr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/jean-klotz` — section#appel « Un projet à lui confier ? Jean répond lui-même, pa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/realisations` — section#appel « Votre film manque à la liste ? Racontez-le à Jean  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, +5)_
- **section sans visuel** — `/realisations` — section#debut « Réalisations Des films pour tous les écrans. Parle » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/savoir-faire` — section#appel « Un film à faire ? Décrivez le format, l’écran et l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 390×844 sansJs, +5)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 56 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_
- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 45 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/jean-klotz` — écran différent à la même position après rechargement (7.3 %), voir comparaisons/rechargement-jean-klotz-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/savoir-faire` — écran différent à la même position après rechargement (4.7 %), voir comparaisons/rechargement-savoir-faire-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 7 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- Journal v1 : 6 étape(s) notée(s), 75 min de travail pour 55 min de budget, 29 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 32 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /jean-klotz, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2481 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2258 ms depuis le premier octet
- Ouverture /jean-klotz (1366×768) : 2329 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2699 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2585 ms depuis le premier octet
- Ouverture / (390×844) : 2353 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2239 ms depuis le premier octet
- Ouverture /jean-klotz (390×844) : 2334 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2640 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2568 ms depuis le premier octet
- Bords de l’écran : 408 images d’intro, 34 de voile et 131 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /contact : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /jean-klotz : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 136, tâche la plus longue 0 ms
- Fluidité /jean-klotz 1366×768 (molette) : 0 % d'images lentes sur 191, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 540, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1425, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1364, tâche la plus longue 0 ms
- Fluidité /jean-klotz 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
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
- Vitesse / : 0.59 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /jean-klotz : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.34 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
