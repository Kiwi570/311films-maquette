/* Accueil de 311 Films · direction « Plateau de nuit ».
   Ouverture plein cadre en cinémascope · la claquette (le moment, data-moment) · les marques en régie ·
   les trois métiers en pistes de montage · le mur d'affiches · Jean Klotz en générique · « Moteur ? ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

const MARQUES_TV = ['Always', 'Saforelle', 'Genesis', 'Citroën', 'Snapchat', 'Monoprix', 'Casino', 'Région Île-de-France', 'TCM Cinéma', 'Neuflize OBC', 'CFBCT', 'Futuroscope', 'Subway', 'Orange', 'Savoye', 'Paris Habitat', 'Alterna Energies'];
const MARQUES_PRINT = ['Région Île-de-France', 'Caudalie', 'Subway', 'Neuflize OBC', 'Jardins d’Arcadie', 'Futuroscope'];
const AFFICHES = ['real-print-2', 'real-print-22', 'real-print-12', 'real-print-4', 'real-print-23', 'real-print-17', 'real-print-1', 'real-print-14'];

const ratioNum = (f) => ({ '16:9': 16 / 9, '9:16': 9 / 16, '7:10': 0.7, '10:7': 10 / 7, '4:3': 4 / 3 }[f] || 16 / 9).toFixed(4);
const ratioCss = (f) => ({ '16:9': '16 / 9', '9:16': '9 / 16', '7:10': '7 / 10', '10:7': '10 / 7', '4:3': '4 / 3' }[f] || '16 / 9');

export default (c) => {
  const prises = c.donnees.realisations.filter((r) => r.moment).sort((a, b) => a.moment - b.moment);
  const C = c.donnees.contenus;
  const fmt = (r) => c.s(`commun.format.${r.categorie}`);
  return html`
<section class="ouv ecran" id="debut">
  ${c.media({ nom: 'accueil-ouverture', alt: c.s('accueil.ouv.alt'), cadrage: '51% 27%', cadrageMobile: '50% 30%', priorite: true, classe: 'ouv-media', sizes: '100vw', attrs: 'data-iris-centre data-effet="respiration"' })}
  <span class="ouv-lumiere" aria-hidden="true" data-audit-ignorer></span>
  <span class="ouv-bande ouv-bande--haut" aria-hidden="true"></span><span class="ouv-bande ouv-bande--bas" aria-hidden="true"></span>
  <p class="ouv-rec" aria-hidden="true"><span class="rec-point"></span><span class="rec-libelle">${c.t('accueil.ouv.rec')}</span><span class="rec-tc" data-timecode>00:00:00:00</span></p>
  <div class="ouv-texte conteneur">
    <h1 class="ouv-titre"><span class="ouv-ligne">${c.t('accueil.ouv.titre1')}</span> <span class="ouv-ligne">${c.t('accueil.ouv.titre2')}</span></h1>
    <p class="ouv-intro masque-ecran-bas">${c.t('accueil.ouv.texte')}</p>
    <p class="ouv-actions">
      ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('realisations', { classe: 'lien-fleche masque-ecran-tres-bas', texte: c.t('accueil.ouv.secondaire') })}
    </p>
    <p class="ouv-info" data-info-cle>${c.t('accueil.ouv.info')}</p>
  </div>
</section>

<section class="claquette" id="prises" data-moment aria-labelledby="claquette-titre">
  <div class="claquette-tete">
    <p class="surtitre">${c.t('accueil.clap.surtitre')}</p>
    <h2 id="claquette-titre" data-anime="lignes">${c.t('accueil.clap.titre')}</h2>
    <p class="claquette-texte masque-ecran-bas">${c.t('accueil.clap.texte')}</p>
  </div>
  <div class="claquette-scene">
    <div class="claquette-zone"><div class="claquette-cadre" data-claquette-cadre style="--r:${ratioNum(prises[0].format)}">
      ${prises.map((r, i) => html`<figure class="prise${i === 0 ? ' est-active' : ''}" data-prise="${i}" data-format="${r.format}" data-r="${ratioNum(r.format)}" style="--rr:${ratioCss(r.format)}" data-marque="${r.marque || c.s('accueil.clap.film')}" data-type="${fmt(r)}" data-titre="${r.titre}"${r.video ? html` data-video="/assets/videos/${r.video}"` : ''}>
        ${c.media({ nom: r.image, alt: r.titre, sizes: r.format === '9:16' || r.format === '7:10' ? '(max-width: 760px) 70vw, 34vw' : '(max-width: 760px) 100vw, 86vw', classe: 'prise-media' })}
        <figcaption class="prise-legende"><strong>${r.marque || c.s('accueil.clap.film')}</strong> · ${fmt(r)}</figcaption>
      </figure>`)}
      <span class="claquette-flash" aria-hidden="true"></span>
      <span class="moniteur" aria-hidden="true">
        <span class="moniteur-coin"></span><span class="moniteur-coin"></span><span class="moniteur-coin"></span><span class="moniteur-coin"></span>
        <span class="moniteur-rec"><i></i>${c.t('accueil.clap.rec')} <b data-moniteur-tc>00:00:00:00</b></span>
        <span class="moniteur-format" data-moniteur-format>${prises[0].format === '9:16' ? '9:16' : prises[0].format === '7:10' || prises[0].format === '10:7' ? c.s('commun.format.print') : '16:9'}</span>
      </span>
    </div></div>
    <button type="button" class="ardoise" data-ardoise data-superpose aria-describedby="claquette-annonce">
      <span class="visuellement-cache">${c.t('accueil.clap.bouton')}</span>
      <span class="ardoise-claquoir" aria-hidden="true"><span class="claquoir-haut" data-effet="claquette"></span></span>
      <span class="ardoise-corps" aria-hidden="true">
        <span class="ardoise-ligne ardoise-ligne--prod"><em>${c.t('accueil.clap.prod')}</em> 311 Films</span>
        <span class="ardoise-ligne ardoise-ligne--marque"><em>${c.t('accueil.clap.marque')}</em> <b data-champ="marque">${prises[0].marque || c.s('accueil.clap.film')}</b></span>
        <span class="ardoise-ligne ardoise-ligne--format"><em>${c.t('accueil.clap.format')}</em> <b data-champ="format">${fmt(prises[0])}</b></span>
        <span class="ardoise-ligne ardoise-ligne--prise"><em>${c.t('accueil.clap.scene')}</em><span><em>${c.t('accueil.clap.prise')}</em> <b data-champ="prise">01</b><small>/${String(prises.length).padStart(2, '0')}</small></span></span>
      </span>
      <span class="ardoise-appel" aria-hidden="true">${c.t('accueil.clap.bouton')}</span>
    </button>
    <p class="visuellement-cache" id="claquette-annonce" aria-live="polite" data-annonce data-modele="${c.s('accueil.clap.annonce')}"></p>
  </div>
  <p class="claquette-suite">
    ${c.lien('realisations', { classe: 'lien-fleche', texte: c.t('accueil.clap.tous') })}
    ${c.lien('contact', { classe: 'lien-fleche', texte: c.t('accueil.clap.votre') })}
  </p>
</section>

<section class="regie" id="marques" data-visuel>
  <div class="conteneur regie-grille">
    <div class="regie-tete">
      <h2 data-anime="lignes">${c.t('accueil.marques.titre')}</h2>
      <p data-anime="mots">${c.t('accueil.marques.texte')}</p>
    </div>
    <div class="regie-tableau" data-effet="regie">
      <p class="regie-direct" aria-hidden="true"><i></i>${c.t('accueil.marques.direct')}</p>
      <p class="regie-groupe">${c.t('accueil.marques.tv')}</p>
      <ul class="regie-liste">${MARQUES_TV.map((m, i) => html`<li style="--i:${i}"><span class="voyant" aria-hidden="true"></span>${m}</li>`)}</ul>
      <p class="regie-groupe">${c.t('accueil.marques.print')}</p>
      <ul class="regie-liste regie-liste--print">${MARQUES_PRINT.map((m, i) => html`<li style="--i:${i + MARQUES_TV.length}"><span class="voyant" aria-hidden="true"></span>${m}</li>`)}</ul>
    </div>
  </div>
</section>

<section class="pistes fond-clair" id="metiers" data-visuel>
  <div class="conteneur">
    <div class="pistes-tete">
      <h2 data-anime="lignes">${c.t('accueil.pistes.titre')}</h2>
      <p data-anime="mots">${c.t('accueil.pistes.texte')}</p>
    </div>
    <div class="banc" data-effet="pistes">
      <div class="banc-regle" aria-hidden="true">${Array.from({ length: 9 }, (_, i) => html`<span>00:0${i}:00</span>`)}</div>
      ${[['creation', 'V2', C['savoir.creation.liste']], ['production', 'V1', C['savoir.production.liste']], ['post', 'A1', C['savoir.post.liste']]].map(([k, code, liste]) => html`
      <div class="banc-piste banc-piste--${k}">
        <p class="banc-nom"><span aria-hidden="true">${code}</span> ${c.t(`accueil.pistes.${k}`)}</p>
        <ul class="banc-clips">${liste.map((x, i) => html`<li class="clip" style="--i:${i}">${x}</li>`)}</ul>
      </div>`)}
      <span class="banc-tete" aria-hidden="true"></span>
    </div>
    <p class="pistes-lien">${c.lien('savoir-faire', { classe: 'bouton bouton--sombre', texte: c.t('accueil.pistes.lien') })}</p>
  </div>
</section>

<section class="affiches" id="affiches">
  <div class="conteneur affiches-tete">
    <h2 data-anime="lignes">${c.t('accueil.affiches.titre')}</h2>
    <p data-anime="mots">${c.t('accueil.affiches.texte')}</p>
  </div>
  <div class="couloir" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.affiches.region')}">
  <ul class="mur" data-effet="affichage">
    ${AFFICHES.map((nom, i) => {
      const r = c.donnees.realisations.find((x) => x.image === nom);
      return html`<li class="affiche" style="--i:${i}">${c.lien('realisations', { params: 'filtre=print', ancre: r.id, texte: c.media({ nom, alt: r.titre, sizes: '(max-width: 760px) 62vw, 30vw', classe: 'affiche-media' }), attrs: `aria-label="${r.titre}"` })}</li>`;
    })}
  </ul>
  </div>
  <p class="conteneur affiches-lien">${c.lien('realisations', { params: 'filtre=print', classe: 'lien-fleche', texte: c.t('accueil.affiches.lien') })}</p>
</section>

<section class="generique" id="jean" data-visuel>
  <div class="conteneur generique-grille">
    <div class="generique-tete">
      <p class="surtitre">${c.t('accueil.jean.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.jean.titre')}</h2>
      <p data-anime="mots">${c.t('accueil.jean.texte')}</p>
      <div class="lauriers">
        <svg viewBox="0 0 220 120" aria-hidden="true" data-fx="trace" data-effet="lauriers">
          <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path data-fx-trait d="M70 108 C 34 96 18 64 26 22"/>
            <path data-fx-trait d="M150 108 C 186 96 202 64 194 22"/>
            ${[[30, 92, -40], [24, 74, -25], [22, 56, -10], [24, 38, 5], [28, 24, 20]].map(([x, y, a]) => html`<path data-fx-trait d="M${x} ${y} q -14 -6 -18 -20 q 14 4 18 20" transform="rotate(${a} ${x} ${y})"/><path data-fx-trait d="M${220 - x} ${y} q 14 -6 18 -20 q -14 4 -18 20" transform="rotate(${-a} ${220 - x} ${y})"/>`)}
          </g>
        </svg>
        <p class="lauriers-texte"><span>${c.t('accueil.jean.laurier')}</span><strong>${c.t('accueil.jean.laurierPrix')}</strong><em>${c.t('accueil.jean.laurierFilm')}</em></p>
      </div>
      <p>${c.lien('jean-klotz', { classe: 'lien-fleche', texte: c.t('accueil.jean.lien') })}</p>
    </div>
    <ol class="credits" data-anime="cascade" data-effet="generique">
      ${C.generique.map(([role, nom], i) => html`<li style="--i:${i}"><span class="credit-role">${role}</span><span class="credit-nom">${nom}</span></li>`)}
    </ol>
  </div>
</section>

<section class="moteur" id="moteur">
  ${c.media({ nom: 'grok/savoir-faire-plateau', alt: c.s('accueil.moteur.alt'), cadrage: '60% 50%', sizes: '100vw', classe: 'moteur-media', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur moteur-texte">
    <h2 class="moteur-titre" data-anime="lettres">${c.t('accueil.moteur.titre')}</h2>
    <p data-anime="mots">${c.t('accueil.moteur.texte')}</p>
    <p class="moteur-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.moteur.action'), attrs: 'data-survol="magnetique"' })}<a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
</section>
`;
};
