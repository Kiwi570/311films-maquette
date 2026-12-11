/* Contact : ouverture scindée inversée (clap vierge à gauche) · brief en trois étapes avec l'ardoise qui s'écrit · coordonnées. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-1280.webp' };

export default (c) => {
  const C = c.donnees.contenus, b = (k) => c.t(`contact.brief.${k}`);
  const carte = 'https://www.openstreetmap.org/search?query=3%20place%20Jules-Ferry%2092120%20Montrouge';
  return html`
<section class="ct-ouv" id="debut">
  ${c.media({ nom: 'grok/contact', alt: c.s('contact.alt'), priorite: true, classe: 'ct-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="ct-texte">
    <p class="surtitre">${c.t('contact.surtitre')}</p>
    <h1 class="ct-titre">${c.t('contact.titre')}</h1>
    <p class="ct-intro masque-ecran-bas">${c.t('contact.texte')}</p>
    <p class="ct-actions"><a class="bouton" href="#brief" data-action-principale>${c.t('contact.action')}</a><a class="lien-fleche" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    <p class="ct-info" data-info-cle>${c.t('contact.info')}</p>
  </div>
</section>

<section class="brief fond-clair" id="brief" aria-labelledby="brief-titre">
  <div class="conteneur brief-grille">
    <div class="brief-form">
      <h2 id="brief-titre" data-anime="lignes">${b('titre')}</h2>
      <p class="brief-etapes">${b('etapes')}</p>
      <ol class="brief-suivi" aria-hidden="true"><li class="est-courante">${b('e1')}</li><li>${b('e2')}</li><li>${b('e3')}</li></ol>
      <form data-formulaire data-brief>
        <fieldset class="etape est-courante" data-etape="1">
          <legend>${b('e1')}</legend>
          <div class="puces">${C['contact.brief.types'].map((x, i) => html`<label class="puce"><input type="checkbox" name="type" value="${x}"><span>${x}</span></label>`)}</div>
          <p class="champ-erreur" data-erreur-etape="1" aria-live="polite"></p>
          <p class="etape-boutons"><button type="button" class="bouton" data-suivant>${b('suivant')}</button></p>
        </fieldset>
        <fieldset class="etape" data-etape="2" hidden>
          <legend>${b('e2')}</legend>
          <div class="puces">${C['contact.brief.delais'].map((x) => html`<label class="puce"><input type="radio" name="delai" value="${x}"><span>${x}</span></label>`)}</div>
          <p class="champ-erreur" data-erreur-etape="2" aria-live="polite"></p>
          <p class="etape-boutons"><button type="button" class="bouton bouton--contour" data-retour>${b('retour')}</button><button type="button" class="bouton" data-suivant>${b('suivant')}</button></p>
        </fieldset>
        <fieldset class="etape" data-etape="3" hidden>
          <legend>${b('e3')}</legend>
          <div class="champs">
            <p class="champ"><label for="f-nom">${b('nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></p>
            <p class="champ"><label for="f-societe">${b('societe')}</label><input id="f-societe" name="societe" autocomplete="organization"></p>
            <p class="champ"><label for="f-email">${b('email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></p>
            <p class="champ"><label for="f-tel">${b('telephone')}</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel"></p>
            <p class="champ champ--large"><label for="f-message">${b('message')}</label><textarea id="f-message" name="message" rows="4" required></textarea></p>
          </div>
          <p class="mention-donnees">${b('rgpd')} <span>${b('confidentialite')}</span></p>
          <p class="etape-boutons"><button type="button" class="bouton bouton--contour" data-retour>${b('retour')}</button><button type="submit" class="bouton">${b('envoyer')}</button></p>
        </fieldset>
        <p data-message-envoi hidden tabindex="-1" data-texte="${c.s('contact.brief.simule')}"></p>
      </form>
    </div>
    <aside class="ardoise-recap" data-effet="ardoise" aria-label="${c.s('contact.ardoise.titre')}">
      <div class="ardoise ardoise--recap">
        <span class="ardoise-claquoir" aria-hidden="true"><span class="claquoir-haut"></span></span>
        <span class="ardoise-corps">
          <span class="ardoise-ligne"><em>${c.t('contact.ardoise.prod')}</em> 311 Films</span>
          <span class="ardoise-ligne"><em>${c.t('contact.ardoise.projet')}</em> <b data-recap="type">${c.t('contact.ardoise.vide')}</b></span>
          <span class="ardoise-ligne"><em>${c.t('contact.ardoise.delai')}</em> <b data-recap="delai">${c.t('contact.ardoise.vide')}</b></span>
          <span class="ardoise-ligne"><em>${c.t('contact.ardoise.client')}</em> <b data-recap="client">${c.t('contact.ardoise.vide')}</b></span>
        </span>
      </div>
      <p class="ardoise-recap-titre">${c.t('contact.ardoise.titre')}</p>
    </aside>
  </div>
</section>

<section class="coord" id="coordonnees" data-visuel>
  <div class="conteneur coord-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.coord.titre')}</h2>
      <dl class="coord-liste" data-anime="cascade">
        <div><dt>${c.t('contact.coord.email')}</dt><dd><a class="courriel" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
        <div><dt>${c.t('contact.coord.tel')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
        <div><dt>${c.t('contact.coord.adresse')}</dt><dd>${c.site.contact.adresse}<br><a class="lien-fleche" href="${carte}" target="_blank" rel="noopener">${c.t('contact.coord.plan')}</a></dd></div>
        <div><dt>Instagram</dt><dd><a class="lien-fleche" href="${c.site.contact.instagram}" target="_blank" rel="noopener">${c.t('contact.coord.instagram')}</a></dd></div>
      </dl>
    </div>
    <div class="repere" aria-hidden="true" data-effet="onde-repere">
      <span class="repere-onde"></span><span class="repere-onde"></span><span class="repere-onde"></span>
      <span class="repere-point"></span>
      <span class="repere-texte">3 place Jules-Ferry</span>
    </div>
  </div>
</section>
`;
};
