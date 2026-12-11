# Rapport d’audit

Projet : `311films-maquette` · 11/12/2026 19:55:44 · 2 min · 1 page(s) · audit complet ciblé sur / (étapes : fichiers, mesures, fluidite, mouvement)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-195323-complet-cible-partiel` · version ?v=2
- Échecs : **0**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (39), balayage (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (14), souris immobile (1)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-192557-complet | complet | toutes | toutes | 1 | 20 | 1 | échecs |
| 20261211-195027-complet-cible-partiel | complet | / | fichiers, mesures, fluidite | 1 | 5 | 0 | échecs |
| **20261211-195323-complet-cible-partiel** (celle-ci) | complet | / | fichiers, mesures, fluidite, mouvement | 0 | 5 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (2)

- **section sans visuel** — `/` — section#marques « 19 marques, de la pub télé à l’affiche. Elles ont  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#metiers « De l’idée à la copie finale. 311 Films intervient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### photo moyenne affichée en très grand (2)

- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 45 % de l'écran) : une image notée 4 ou 5 à cette taille _(1366×768 normal)_
- **photo moyenne affichée en très grand** — `/` — figure.prise.est-active:nth-of-type(1) > figure.media.prise-media > picture > img « LABAZ · « T’es plus en file d’attente qu’en concer » — real-tv-16 (3/5, 56 % de l'écran) : une image notée 4 ou 5 à cette taille _(1920×1080 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 2 étape(s) notée(s), 8 min de travail, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Fluidité / 1366×768 (molette) : 3 % d'images lentes sur 319, tâche la plus longue 60 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1436, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
