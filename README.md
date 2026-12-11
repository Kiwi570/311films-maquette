# 311 Films · maquette v1

Maquette du futur site de 311 Films (production audiovisuelle, Montrouge), direction « Plateau de nuit ».
Adresse de démonstration : https://311films-maquette.vercel.app

Site statique (HTML, CSS, JavaScript), généré par `node outils/generer.mjs` depuis `donnees/` et `source/`. Ne jamais modifier les pages `.html` à la main. Documentation technique du socle : `outils/SOCLE.md`.

## Pages
- Accueil : ouverture en cinémascope, **la claquette** (on fait claquer le clap pour passer d'un film à l'autre), les marques, les trois métiers, les affiches, Jean Klotz, « Moteur ? ».
- Réalisations : 49 projets filtrables (TV & digital, vertical, photo & print), vidéos et visionneuse ; chaque projet a son lien (`/realisations#citroen-rouge`).
- Savoir-faire : création, production, post-production.
- Jean Klotz : parcours, filmographie, marques.
- Contact : brief en trois étapes (simulé), coordonnées.
- 404.

## À fournir par 311 Films (à compléter)
- **Mentions légales** : raison sociale, forme juridique, capital, SIRET, RCS, adresse du siège, directeur de la publication.
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à vérifier au moment de la mise en ligne).
- **Politique de confidentialité** (formulaire de brief) : finalité, durée de conservation, droits, contact.
- **Crédits photo** à reporter : les affiches de la Région Île-de-France portent leurs propres crédits (Valentine Perrin-Morali & Christophe Berlet, Matthieu Quatravaux, Clovis Porcher…) ; la photo d'origine « Neuflize OBC 2 » est attribuée à Wlad Simitch.
- **Illustrations générées** : 8 images (plateau de nuit, création, production, post-production, table de montage, clap vierge, chaise vide, et la version « avant étalonnage » tirée de l'image de post-production) portent la mention « Illustration générée ». La garder sur le site final.

### Retiré ou remplacé faute d'information
- **Portrait de Jean Klotz** : la photo noir et blanc de la page « À propos » (fichier « Neuflize OBC 2 – Wlad Simitch ») n'a pas été présentée comme son portrait, faute de confirmation. Page Jean Klotz.
- **Attribution des films** : les images du site actuel n'ont ni titre ni légende. Marques déduites de l'image (Région Île-de-France pour LABAZ et les affiches, Citroën, Snapchat ; Alterna Energies d'après le maillot du joueur). Trois films restent sans marque (« Film digital »). À confirmer. Page Réalisations et claquette de l'accueil.
- **Photo & print** : seules des affiches de la Région Île-de-France ont été récupérées. Caudalie, Subway, Futuroscope, Jardins d'Arcadie et Neuflize OBC n'ont pas d'image : à fournir. Page Réalisations.
- **Une photo écartée** : celle qui montre une personnalité publique (tv-digital-4).
- **Vidéos** : 15 extraits récupérés du site actuel (courts, sans son). Les films complets, en meilleure définition, sont à fournir, ainsi qu'une bande démo si elle existe.
- **Chiffres, témoignages, prix** : le site actuel n'en donne aucun ; la maquette n'en affiche aucun.
- **Prix de Clermont-Ferrand** (La Tête froide) : repris tel que le site actuel le présente.

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le brief simulé (le brancher sur un vrai envoi), les mentions « à compléter ».
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Commandes
- `node outils/generer.mjs` : régénère les pages.
- `node _biblio/images/produire.mjs plan-images.json` : images (outils copiés de la skill dans `_biblio/`).
- `node _audit/audit.mjs` : audit standard ; rapport dans `_audit/rapport/rapport.md`.
