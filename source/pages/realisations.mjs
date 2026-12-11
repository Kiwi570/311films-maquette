/* Réalisations : grand titre puis bandeau de pellicule · filtres dans l'adresse · cartes · visionneuse (un lien par film). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'real-tv-2-1600.webp' };

const PELLICULE = Array.from({ length: 10 }, (_, i) => `image-film-${i + 1}`);

export default (c) => {
  const ORDRE = ['tv', 'vertical', 'print'];
  const R = ORDRE.flatMap((k) => c.donnees.realisations.filter((r) => r.categorie === k));
  const CHAP = { tv: 'Tv', vertical: 'Vertical', print: 'Print' };
  const fmt = (r) => c.s(`commun.format.${r.categorie}`);
  const imgDe = (nom) => R.find((r) => r.image === nom);
  return html`
<section class="real-ouv" id="debut">
  <div class="conteneur real-ouv-texte">
    <p class="surtitre">${c.t('realisations.surtitre')}</p>
    <h1 class="real-titre">${c.t('realisations.titre')}</h1>
    <div class="real-ouv-bas">
      <p class="real-intro masque-ecran-bas">${c.t('realisations.texte')}</p>
      <p class="real-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('realisations.action'), attrs: 'data-action-principale' })}<span class="real-info" data-info-cle>${c.t('realisations.info')}</span></p>
    </div>
  </div>
  <div class="pellicule" data-iris-centre aria-hidden="true">
    <div class="pellicule-piste" data-effet="pellicule">
      ${PELLICULE.map((nom) => html`<span class="pellicule-image">${c.media({ nom, alt: '', sizes: '(max-width: 760px) 50vw, 22vw', classe: 'pellicule-media' })}</span>`)}
    </div>
  </div>
</section>

<section class="real-liste" id="liste" aria-labelledby="liste-titre">
  <div class="real-barre">
    <div class="conteneur real-barre-dedans">
      <h2 id="liste-titre" class="visuellement-cache">${c.t('realisations.filtres')}</h2>
      <div class="filtres" role="group" aria-label="${c.s('realisations.filtres')}">
        ${['tout', 'tv', 'vertical', 'print'].map((f) => html`<button type="button" class="filtre" data-filtre="${f}" aria-pressed="${f === 'tout' ? 'true' : 'false'}">${c.t(`realisations.${f}`)}<span class="filtre-n">${f === 'tout' ? R.length : R.filter((r) => r.categorie === f).length}</span></button>`)}
      </div>
      <p class="real-compte" aria-live="polite" data-compte data-modele="${c.s('realisations.compte')}">${c.s('realisations.compte').replace('{n}', R.length)}</p>
    </div>
  </div>
  <ul class="conteneur real-grille" data-effet="cartes">
    ${R.map((r, i) => html`${i === 0 || R[i - 1].categorie !== r.categorie ? html`<li class="real-chapitre" data-chapitre="${r.categorie}"><h3>${c.t(`realisations.chap${CHAP[r.categorie]}`)}</h3><p><span class="real-chapitre-n">${R.filter((x) => x.categorie === r.categorie).length} ${c.t('realisations.projets')}</span> · ${c.t(`realisations.chap${CHAP[r.categorie]}Texte`)}</p></li>` : ''}<li class="carte-real carte-real--${r.categorie}${r.categorie === 'print' && (r.format === '10:7' || r.format === '4:3') ? ' carte-real--large' : ''}" id="${r.id}" data-categorie="${r.categorie}">
      <a class="carte-lien" href="#${r.id}" data-sans-transition data-ouvre="${r.id}"${r.video ? html` data-video="/assets/videos/${r.video}"` : ''}>
        ${c.media({ nom: r.image, alt: r.titre, sizes: r.categorie === 'tv' ? '(max-width: 760px) 100vw, 40vw' : '(max-width: 760px) 50vw, 20vw', classe: 'carte-real-media' })}
        <span class="carte-real-texte"><strong>${r.marque || c.s('accueil.clap.film')}</strong><span>${r.titre}</span><em>${fmt(r)}${r.video ? html` · ${c.t('realisations.video')}` : ''}</em></span>
      </a>
    </li>`)}
  </ul>
</section>

<section class="bande-appel fond-clair" id="appel">
  <div class="conteneur bande-appel-dedans">
    <h2 data-anime="lignes">${c.t('realisations.appelTitre')}</h2>
    <p data-anime="mots">${c.t('realisations.appelTexte')}</p>
    <p>${c.lien('contact', { classe: 'bouton', texte: c.t('realisations.appelBouton'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>

<div class="visionneuse" data-visionneuse data-recouvrement hidden role="dialog" aria-modal="true" aria-label="${c.s('realisations.visionneuse')}">
  <p class="v-compteur" data-v-compteur aria-live="polite" data-modele="${c.s('commun.compteur')}"></p>
  <figure class="visionneuse-cadre"><div class="visionneuse-media" data-v-media></div><figcaption class="visionneuse-legende" data-v-legende></figcaption></figure>
  <button type="button" class="v-bouton v-fermer" data-v-fermer aria-label="${c.s('commun.fermerVisionneuse')}">×</button>
  <button type="button" class="v-bouton v-prec" data-v-prec aria-label="${c.s('commun.precedent')}">←</button>
  <button type="button" class="v-bouton v-suiv" data-v-suiv aria-label="${c.s('commun.suivant')}">→</button>
</div>
`;
};
