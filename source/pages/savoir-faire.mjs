/* Savoir-faire : ouverture scindée dans un cadre de visée · Création (feuille de service) · Production (bague de mise au point)
   · Post-production (pistes et étalonnage avant/après) · bande d'appel. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'savoir-faire', fichier: 'savoir-faire', imagePartage: 'grok/savoir-faire-plateau-1280.webp' };

const GRADUATIONS = ['0,5', '0,7', '1', '1,5', '2', '3', '5', '10', '∞'];

export default (c) => {
  const C = c.donnees.contenus;
  return html`
<section class="sf-ouv" id="debut">
  <div class="sf-ouv-texte">
    <p class="surtitre">${c.t('savoir.surtitre')}</p>
    <h1 class="sf-titre">${c.t('savoir.titre')}</h1>
    <p class="sf-intro masque-ecran-bas">${c.t('savoir.texte')}</p>
    <p class="sf-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('savoir.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="sf-info" data-info-cle>${c.t('savoir.info')}</p>
  </div>
  <div class="viseur" data-iris-centre>
    ${c.media({ nom: 'grok/savoir-faire-plateau', alt: c.s('savoir.alt'), priorite: true, classe: 'viseur-media', sizes: '(max-width: 760px) 100vw, 55vw' })}
    <span class="viseur-coins" data-effet="viseur" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
    <span class="viseur-centre" aria-hidden="true"></span>
  </div>
</section>

<section class="sf-chapitre sf-creation" id="creation">
  <div class="conteneur sf-grille">
    <div class="sf-texte">
      <p class="surtitre">${c.t('savoir.creation.num')}</p>
      <h2 data-anime="lignes">${c.t('savoir.creation.titre')}</h2>
      <p data-anime="mots">${c.t('savoir.creation.texte')}</p>
      ${c.media({ nom: 'grok/creation', alt: c.s('savoir.creation.alt'), classe: 'sf-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <div class="feuille" data-effet="feuille-de-service">
      <p class="feuille-titre"><span>${c.t('savoir.creation.feuille')}</span><span aria-hidden="true">311 Films</span></p>
      <ul class="feuille-liste">
        ${C['savoir.creation.liste'].map((x, i) => html`<li style="--i:${i}"><span class="case" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4 10.5 L8.5 15 L16 5"/></svg></span><span>${x}</span></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="sf-chapitre sf-production fond-clair" id="production">
  <div class="conteneur sf-grille sf-grille--inverse">
    <div class="sf-texte">
      <p class="surtitre">${c.t('savoir.production.num')}</p>
      <h2 data-anime="lignes">${c.t('savoir.production.titre')}</h2>
      <p data-anime="mots">${c.t('savoir.production.texte')}</p>
      <ul class="sf-liste-grande" data-anime="cascade">${C['savoir.production.liste'].map((x) => html`<li>${x}</li>`)}</ul>
      <p class="tampon">${c.t('savoir.production.cle')}</p>
    </div>
    <div class="sf-prod-visuel">
      ${c.media({ nom: 'grok/production', alt: c.s('savoir.production.alt'), classe: 'sf-media sf-media--grand', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="zoom"' })}
      <svg class="bague" viewBox="0 0 200 200" aria-hidden="true" data-effet="bague" data-audit-ignorer>
        <g class="bague-tourne">
          <circle cx="100" cy="100" r="92" fill="#0F0E0D" stroke="#EFEAE0" stroke-width="2"/>
          <circle cx="100" cy="100" r="62" fill="#1B1915" stroke="#5A544B" stroke-width="1"/>
          ${Array.from({ length: 72 }, (_, k) => html`<line x1="100" y1="10" x2="100" y2="${k % 8 === 0 ? 24 : 17}" stroke="#EFEAE0" stroke-width="${k % 8 === 0 ? 2 : 1}" transform="rotate(${k * 5} 100 100)"/>`)}
          ${GRADUATIONS.map((g, k) => html`<text x="100" y="40" text-anchor="middle" fill="#EFEAE0" font-size="14" font-family="Antonio, sans-serif" transform="rotate(${-120 + k * 30} 100 100)">${g}</text>`)}
        </g>
        <path d="M100 2 L94 -8 L106 -8 Z" fill="#D7301F" transform="translate(0 6)"/>
        <text x="100" y="106" text-anchor="middle" fill="#EFEAE0" font-size="13" font-family="Antonio, sans-serif">m</text>
      </svg>
    </div>
  </div>
</section>

<section class="sf-chapitre sf-post" id="post-production">
  <div class="conteneur">
    <div class="sf-post-tete">
      <div>
        <p class="surtitre">${c.t('savoir.post.num')}</p>
        <h2 data-anime="lignes">${c.t('savoir.post.titre')}</h2>
      </div>
      <p data-anime="mots">${c.t('savoir.post.texte')}</p>
    </div>
    <div class="etalonnage">
      <div class="etalonnage-image">
        ${c.media({ nom: 'grok/post-production-plat', alt: '', classe: 'etal-avant', sizes: '(max-width: 760px) 100vw, 70vw' })}
        <div class="etal-apres" data-effet="etalonnage">${c.media({ nom: 'grok/post-production', alt: c.s('savoir.post.alt'), classe: 'etal-apres-media', sizes: '(max-width: 760px) 100vw, 70vw' })}</div>
        <span class="etal-tete" aria-hidden="true"></span>
        <p class="etal-libelle etal-libelle--avant">${c.t('savoir.post.avant')}</p>
        <p class="etal-libelle etal-libelle--apres">${c.t('savoir.post.apres')}</p>
      </div>
      <ol class="pistes-post" data-anime="cascade">
        ${C['savoir.post.liste'].map((x, i) => html`<li style="--i:${i}"><span class="piste-code" aria-hidden="true">${i < 2 ? 'V' : 'A'}${i + 1}</span><span class="piste-nom">${x}</span><span class="piste-barre" aria-hidden="true"></span></li>`)}
      </ol>
    </div>
    <p class="mention-donnees">${c.t('savoir.post.demo')}</p>
  </div>
</section>

<section class="action-fin" id="appel">
  <span class="action-claquoir" aria-hidden="true" data-effet="claquoir-fin"></span>
  <div class="conteneur action-fin-dedans">
    <h2 data-anime="lignes">${c.t('savoir.appelTitre')}</h2>
    <p data-anime="mots">${c.t('savoir.appelTexte')}</p>
    <p>${c.lien('contact', { classe: 'bouton', texte: c.t('savoir.appelBouton'), attrs: 'data-survol="magnetique"' })}</p>
  </div>
</section>
`;
};
