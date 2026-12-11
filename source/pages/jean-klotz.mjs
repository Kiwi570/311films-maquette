/* Jean Klotz : affiche de film (image à droite, nom en très grand) · parcours en pellicule · filmographie · marques · carte « Écrire à Jean ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'jean-klotz', fichier: 'jean-klotz', imagePartage: 'grok/table-de-montage-1280.webp' };

export default (c) => {
  const C = c.donnees.contenus;
  return html`
<section class="jk-ouv" id="debut">
  ${c.media({ nom: 'grok/table-de-montage', alt: c.s('jean.alt'), priorite: true, classe: 'jk-media', sizes: '(max-width: 760px) 100vw, 64vw', attrs: 'data-iris-centre' })}
  <div class="conteneur jk-texte">
    <p class="surtitre">${c.t('jean.surtitre')}</p>
    <h1 class="jean-nom" data-effet="generique-ouverture">${c.t('jean.nom')}</h1>
    <p class="jk-intro masque-ecran-bas">${c.t('jean.texte')}</p>
    <p class="jk-actions"><a class="bouton" href="mailto:${c.site.contact.email}" data-action-principale>${c.t('jean.action')}</a><a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p class="jk-info" data-info-cle>${c.t('jean.info')}</p>
  </div>
</section>

<section class="jk-parcours" id="parcours">
  <div class="conteneur jk-parcours-tete">
    <h2 data-anime="lignes">${c.t('jean.parcours.titre')}</h2>
    <p data-anime="mots">${c.t('jean.parcours.texte')}</p>
  </div>
  <div class="frise" data-galerie tabindex="0" role="region" aria-label="${c.s('jean.parcours.titre')}">
    <ol class="frise-piste" data-effet="frise">
      ${C['jean.parcours.etapes'].map(([t, x], i) => html`<li class="frise-image"><span class="frise-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${x}</p></li>`)}
    </ol>
  </div>
</section>

<section class="jk-filmo fond-clair" id="filmographie">
  <div class="conteneur">
    <div class="jk-filmo-tete">
      <h2 data-anime="lignes">${c.t('jean.filmo.titre')}</h2>
      <p data-anime="mots">${c.t('jean.filmo.texte')}</p>
    </div>
    <ul class="filmo" data-anime="cascade">
      ${C['jean.filmo.films'].map(([titre, genre, role], i) => html`<li class="film${i === 0 ? ' film--prime' : ''}">
        ${i === 0 ? html`<div class="film-laurier"><svg viewBox="0 0 220 120" aria-hidden="true" data-fx="trace" data-effet="lauriers"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path data-fx-trait d="M70 108 C 34 96 18 64 26 22"/><path data-fx-trait d="M150 108 C 186 96 202 64 194 22"/>${[[30, 92, -40], [24, 74, -25], [22, 56, -10], [24, 38, 5], [28, 24, 20]].map(([x, y, a]) => html`<path data-fx-trait d="M${x} ${y} q -14 -6 -18 -20 q 14 4 18 20" transform="rotate(${a} ${x} ${y})"/><path data-fx-trait d="M${220 - x} ${y} q 14 -6 18 -20 q -14 4 -18 20" transform="rotate(${-a} ${220 - x} ${y})"/>`)}</g></svg><p><span>${c.t('jean.filmo.laurier')}</span><strong>${c.t('jean.filmo.laurierPrix')}</strong></p></div>` : ''}
        <p class="film-genre">${genre}</p>
        <h3 class="film-titre">${titre}</h3>
        <p class="film-role">${role}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="jk-marques" id="marques" data-visuel>
  <div class="conteneur jk-marques-grille">
    <div>
      <h2 data-anime="lignes">${c.t('jean.marques.titre')}</h2>
      <p data-anime="mots">${c.t('jean.marques.texte')}</p>
    </div>
    <ul class="jk-marques-liste" data-anime="cascade">${C['jean.marques.liste'].map((m) => html`<li>${m}</li>`)}</ul>
  </div>
</section>

<section class="carte-visite-section fond-sombre2" id="appel">
  <div class="conteneur carte-visite-grille">
    <div>
      <h2 data-anime="lignes">${c.t('jean.appelTitre')}</h2>
      <p data-anime="mots">${c.t('jean.appelTexte')}</p>
    </div>
    <div class="carte-visite" data-effet="carte-visite">
      <img src="/assets/images/logo-clair.svg" alt="" width="92" height="72">
      <p class="cv-nom">${c.t('jean.nom')}<span>${c.t('jean.surtitre')}</span></p>
      <p class="cv-lignes"><a class="courriel" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><span>${c.site.contact.adresse}</span></p>
      <p><a class="bouton" href="mailto:${c.site.contact.email}" data-survol="magnetique">${c.t('jean.appelBouton')}</a></p>
    </div>
  </div>
</section>
`;
};
