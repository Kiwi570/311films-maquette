/* Page 404 : « Coupez ! », la chaise vide sous le projecteur. Une seule version. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="conteneur introuvable-texte">
    <p class="surtitre">${c.t('introuvable.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-info-cle>${c.t('introuvable.texte')}</p>
    <p>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
  </div>
</section>
`;
