# Rapport d’audit

Projet : `311films-maquette` · 11/12/2026 18:01:32 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261211-175541-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **12**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-170910-rapide-cible | rapide | /,/realisations,/savoir-faire,/jean-klotz,/contact,/404 | toutes | 28 | 24 | 1 | échecs |
| 20261211-172705-standard | standard | toutes | toutes | 0 | 19 | 1 | complet |
| 20261211-174500-standard-cible | standard | /,/savoir-faire,/jean-klotz | toutes | 0 | 13 | 1 | complet |
| **20261211-175541-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 3 | 12 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte.conteneur > p.ouv-info:nth-of-type(3) « Pub TV · films digitaux · formats verticaux · phot » _(1000×560 normal, 1000×560 sansWebgl)_
- **premier écran : information clé hors de l’écran** — `/jean-klotz` — section#debut > div.conteneur.jk-texte > p.jk-info:nth-of-type(4) « La Fémis · cinéma · mode · brand content » _(375×667 normal, 375×667 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/jean-klotz` — section#debut > div.conteneur.jk-texte > p.jk-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Écrire à Jean » _(375×667 normal, 375×667 sansWebgl)_

## À regarder

### section sans visuel (9)

- **section sans visuel** — `/` — section#marques « 19 marques, de la pub télé à l’affiche. Elles ont  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#metiers « De l’idée à la copie finale. 311 Films intervient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#brief « Le brief Trois étapes : le projet, l’échéance, vos » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#coordonnees « En direct E-mail jean@311films.com Téléphone 06 62 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/jean-klotz` — section#parcours « Le parcours, image par image. Du plateau aux défil » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/jean-klotz` — section#marques « Avant 311, déjà des marques. Les formats courts pr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/realisations` — section#appel « Votre film manque à la liste ? Racontez-le à Jean  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 1024×768 normal, 768×1024 normal, 844×390 normal, +33)_
- **section sans visuel** — `/realisations` — section#debut « Réalisations Des films pour tous les écrans. Parle » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **section sans visuel** — `/savoir-faire` — section#appel « Un film à faire ? Décrivez le format, l’écran et l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 45 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 56 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/jean-klotz` — section#debut > div.conteneur.jk-texte > p.jk-info:nth-of-type(4) « La Fémis · cinéma · mode · brand content » _(320×568 normal, 320×568 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /jean-klotz : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/jean-klotz --seulement=fichiers,mesures
```
