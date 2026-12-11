/* 311 Films · effets propres au projet. Le socle gère ouverture, voile, en-tête, défilement et la bibliothèque d'effets.
   Chaque effet propre porte data-effet="nom-du-plan". */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tactile = window.matchMedia('(hover: none)').matches;

/* ---------- Premier écran de l'accueil : la photo respire, le timecode tourne. ---------- */
function respiration() {
  const fig = $('.ouv-media'); if (!fig || !gsap) return;
  const img = fig.querySelector('img'), tc = $('[data-timecode]');
  let debut = performance.now();
  const lum = $('.ouv-lumiere');
  boucle(fig, (dt, t) => {
    const s = 1.08 + Math.sin(t * 0.5) * 0.06;
    img.style.transform = `scale(${s.toFixed(4)}) translate3d(${(Math.sin(t * 0.33) * 1.6).toFixed(3)}%, ${(Math.cos(t * 0.27) * 1).toFixed(3)}%, 0)`;
    if (lum) { const k = (t * 0.11) % 1; lum.style.transform = `translate3d(${(-25 + k * 60).toFixed(2)}%, 0, 0)`; lum.style.opacity = (0.55 + 0.45 * Math.sin(k * Math.PI)).toFixed(3); }
    if (tc && t - (tc.__t || 0) > 0.12) {
      tc.__t = t;
      const ms = performance.now() - debut, f = Math.floor(ms / 40) % 25, s2 = Math.floor(ms / 1000);
      const p = (n) => String(n).padStart(2, '0');
      tc.textContent = `00:${p(Math.floor(s2 / 60) % 60)}:${p(s2 % 60)}:${p(f)}`;
    }
  });
}

/* ---------- Le moment : la claquette. ---------- */
function claquette() {
  const sec = $('.claquette'); if (!sec || !gsap) return;
  const cadre = $('[data-claquette-cadre]', sec), bouton = $('[data-ardoise]', sec), haut = $('.claquoir-haut', sec);
  const prises = $$('.prise', sec), flash = $('.claquette-flash', sec), annonce = $('[data-annonce]', sec);
  const champs = { marque: $('[data-champ="marque"]', sec), format: $('[data-champ="format"]', sec), prise: $('[data-champ="prise"]', sec) };
  const tcEl = $('[data-moniteur-tc]', sec), fmtEl = $('[data-moniteur-format]', sec);
  let t0 = 0;
  if (tcEl) boucle(cadre, (dt, t) => {
    if (!t0) t0 = t; if (t - (tcEl.__t || 0) < 0.2) return; tcEl.__t = t;
    const e = t - t0, p = (n) => String(n).padStart(2, '0');
    tcEl.textContent = `00:${p(Math.floor(e / 60) % 60)}:${p(Math.floor(e) % 60)}:${p(Math.floor((e % 1) * 25))}`;
  });
  let i = 0, occupe = false, touche = false, invite = null;
  const p2 = (n) => String(n).padStart(2, '0');

  /* Vidéo : créée à la première coupe sur cette prise, jamais de balise sans source dans la page. */
  const video = (fig) => {
    if (!fig.dataset.video) return null;
    let v = fig.querySelector('video');
    if (!v) {
      v = document.createElement('video');
      Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'auto' });
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
      v.src = fig.dataset.video; fig.appendChild(v);
    }
    return v;
  };
  const jouerVideo = (fig) => { const v = video(fig); if (v) { try { v.currentTime = 0; } catch (e) {} const p = v.play(); if (p && p.catch) p.catch(() => {}); } };
  const couperVideo = (fig) => { const v = fig.querySelector('video'); if (v) v.pause(); };

  /* L'ardoise s'écrit à la craie : chaque champ apparaît lettre par lettre. */
  const ecrire = (el, texte) => {
    el.textContent = '';
    const lettres = [...texte].map((ch) => { const s = document.createElement('span'); s.textContent = ch; s.style.opacity = '0'; el.appendChild(s); return s; });
    gsap.to(lettres, { opacity: 1, duration: 0.01, stagger: Math.min(0.03, 0.4 / Math.max(1, lettres.length)), onComplete: () => { el.textContent = texte; } });
  };

  const aller = (n) => {
    const ancienne = prises[i]; i = (n + prises.length) % prises.length; const nouvelle = prises[i];
    ancienne.classList.remove('est-active'); couperVideo(ancienne);
    nouvelle.classList.add('est-active'); jouerVideo(nouvelle);
    gsap.to(cadre, { '--r': parseFloat(nouvelle.dataset.r), duration: 0.42, ease: 'power3.inOut' });
    gsap.fromTo(nouvelle.querySelector('img'), { scale: 1.08 }, { scale: 1, duration: 1.4, ease: 'power2.out' });
    ecrire(champs.marque, nouvelle.dataset.marque);
    ecrire(champs.format, nouvelle.dataset.type);
    champs.prise.textContent = p2(i + 1);
    t0 = 0;
    if (fmtEl) fmtEl.textContent = nouvelle.dataset.format === '9:16' ? '9:16' : (nouvelle.dataset.format === '16:9' || nouvelle.dataset.format === '4:3') ? nouvelle.dataset.format : nouvelle.dataset.type;
    if (annonce) annonce.textContent = annonce.dataset.modele.replace('{n}', i + 1).replace('{total}', prises.length).replace('{titre}', `${nouvelle.dataset.marque}, ${nouvelle.dataset.type}`);
  };

  /* Un claquement : le claquoir tombe, coupe franche au film suivant, puis il se relève. */
  const claquer = () => {
    if (occupe) return; occupe = true;
    if (!touche) { touche = true; if (invite) invite.kill(); }
    gsap.timeline({ onComplete: () => { occupe = false; } })
      .to(haut, { '--ouvert': 0, duration: 0.11, ease: 'power4.in' })
      .add(() => aller(i + 1))
      .fromTo(flash, { opacity: 0.5 }, { opacity: 0, duration: 0.18, ease: 'power1.out' })
      .fromTo(bouton, { y: 0 }, { y: 3, duration: 0.05, yoyo: true, repeat: 1 }, '<')
      .to(haut, { '--ouvert': 18, duration: 0.5, ease: 'back.out(2)' }, '+=0.12');
  };
  bouton.addEventListener('click', claquer);
  cadre.addEventListener('click', claquer);

  /* Invitation : le clap s'entrouvre plus grand et frémit tant qu'on ne l'a pas touché. */
  invite = gsap.timeline({ repeat: -1, repeatDelay: 2.4, paused: true })
    .to(haut, { '--ouvert': 32, duration: 0.35, ease: 'power2.out' })
    .to(haut, { '--ouvert': 26, duration: 0.12, yoyo: true, repeat: 3 })
    .to(haut, { '--ouvert': 18, duration: 0.4, ease: 'power2.inOut' });
  window.ScrollTrigger.create({
    trigger: sec, start: 'top 60%', end: 'bottom 20%',
    onToggle: (st) => { if (touche) return; st.isActive ? invite.play() : invite.pause(); const f = prises[i]; st.isActive ? jouerVideo(f) : couperVideo(f); },
  });
  /* Sur téléphone, un glissement horizontal sur l'image claque aussi. */
  let x0 = null;
  cadre.addEventListener('pointerdown', (e) => { x0 = e.clientX; }, { passive: true });
  cadre.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) claquer(); x0 = null; }, { passive: true });
}

/* ---------- Les marques s'allument comme des voyants de régie, puis une seule passe « à l'antenne ». ---------- */
function regie() {
  const t = $('[data-effet="regie"]'); if (!t || !gsap) return;
  const items = $$('.regie-liste li', t);
  let fait = false, k = 0, acc = 0;
  window.ScrollTrigger.create({ trigger: t.closest('section'), start: 'top 70%', onEnter: () => {
    if (fait) return; fait = true;
    items.forEach((li, j) => gsap.delayedCall(0.06 * j, () => li.classList.add('allume')));
  } });
  boucle(t, (dt) => {
    if (!fait) return; acc += dt; if (acc < 1.1) return; acc = 0;
    items.forEach((li) => li.classList.remove('antenne'));
    k = (k + 1 + Math.floor(Math.random() * 4)) % items.length; items[k].classList.add('antenne');
  });
}

/* ---------- Les trois métiers : les plans entrent dans leur piste, la tête de lecture avance. ---------- */
function pistes() {
  const b = $('[data-effet="pistes"]'); if (!b || !gsap) return;
  const clips = $$('.clip', b), tete = $('.banc-tete', b);
  let fait = false;
  gsap.set(clips, { xPercent: 0, opacity: 1 });
  window.ScrollTrigger.create({ trigger: b, start: 'top 75%', onEnter: () => {
    if (fait) return; fait = true;
    gsap.fromTo(clips, { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.06, clearProps: 'transform' });
  } });
  boucle(b, (dt, t) => { const w = b.clientWidth; tete.style.transform = `translate3d(${((t * 0.08) % 1) * w}px, 0, 0)`; });
}

/* ---------- Le mur d'affiches : elles se collent une à une. ---------- */
function affichage() {
  const mur = $('[data-effet="affichage"]'); if (!mur || !gsap) return;
  const items = $$('.affiche', mur), couloir = mur.closest('.couloir');
  if (couloir) {
    gsap.matchMedia().add('(min-width: 761px)', () => {
      const tw = gsap.fromTo(mur, { x: 0 }, { x: () => -Math.max(0, mur.scrollWidth - window.innerWidth + 24), ease: 'none', scrollTrigger: { trigger: couloir, start: 'top 85%', end: 'bottom 10%', scrub: 0.6, invalidateOnRefresh: true } });
      return () => tw.kill();
    });
    /* Clavier : l'affiche qui reçoit le focus est ramenée à l'écran, le temps du clavier. */
    mur.addEventListener('focusin', (e) => {
      const r = e.target.getBoundingClientRect(), d = parseFloat(mur.style.translate) || 0;
      if (r.right > innerWidth - 16) mur.style.translate = `${d - (r.right - innerWidth + 32)}px 0`;
      else if (r.left < 16) mur.style.translate = `${d + (16 - r.left + 16)}px 0`;
    });
    mur.addEventListener('focusout', (e) => { if (!mur.contains(e.relatedTarget)) mur.style.translate = ''; });
  }
  let fait = false;
  window.ScrollTrigger.create({ trigger: mur, start: 'top 78%', onEnter: () => {
    if (fait) return; fait = true;
    items.forEach((li, k) => {
      const m = li.querySelector('.affiche-media');
      gsap.timeline({ delay: 0.12 * k })
        .fromTo(li, { y: -26, rotation: k % 2 ? 2 : -2, scale: 1.05, opacity: 0 }, { y: 0, rotation: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' })
        .fromTo(m, { '--colle': '-120%' }, { '--colle': '140%', duration: 0.8, ease: 'power2.inOut' }, '-=0.2');
    });
  } });
}

/* ---------- Le générique : les noms montent au défilement. ---------- */
function generique() {
  const ol = $('[data-effet="generique"]'); if (!ol || !gsap) return;
  gsap.fromTo(ol, { y: 70 }, { y: -40, ease: 'none', scrollTrigger: { trigger: ol.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
}

/* ---------- Ouvertures des pages intérieures (intro ou voile). ---------- */
function ouvPage(tl, t0 = 0) {
  if (!gsap) return;
  const t = tl || gsap.timeline({ delay: 0.12 });
  const pel = $('.pellicule-piste');
  if (pel) t.fromTo(pel, { x: () => window.innerWidth * 0.5 }, { x: 0, duration: 1.1, ease: 'power3.out', immediateRender: false }, t0);
  const coins = $('.viseur-coins');
  if (coins) t.fromTo(coins, { '--ecart': 1 }, { '--ecart': 0, duration: 1.0, ease: 'power3.inOut', immediateRender: false }, t0);
  const jean = $('.jean-nom');
  if (jean) t.fromTo(jean, { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out', immediateRender: false, onStart: () => jean.classList.add('vu-projet') }, t0);
  const ard = $('.contact-ouv .clap-ouv');
  if (ard) t.fromTo(ard, { '--ouvert': 32 }, { '--ouvert': 0, duration: 0.25, ease: 'power4.in', immediateRender: false }, t0 + 0.5);
}

/* ---------- Réalisations : pellicule, filtres, cartes, aperçu vidéo, visionneuse. ---------- */
function pellicule() {
  const p = $('[data-effet="pellicule"]'); if (!p || !gsap) return;
  const sec = p.closest('section');
  gsap.to(p, { xPercent: -22, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom top', scrub: 0.6 } });
}
function realisations() {
  const grille = $('.real-grille'); if (!grille || !gsap) return;
  const cartes = $$('.carte-real', grille), boutons = $$('button[data-filtre]'), compte = $('[data-compte]');
  const appliquer = (f, anime) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === f)));
    const faire = () => {
      let n = 0;
      cartes.forEach((c) => { const ok = f === 'tout' || c.dataset.categorie === f; c.hidden = !ok; if (ok) n++; });
      $$('.real-chapitre', grille).forEach((h) => { h.hidden = !(f === 'tout' || h.dataset.chapitre === f); });
      if (compte) compte.textContent = compte.dataset.modele.replace('{n}', n);
      grille.classList.remove('change');
      window.ScrollTrigger.refresh();
    };
    if (anime) { grille.classList.add('change'); setTimeout(faire, 220); } else faire();
    const u = new URL(location.href); if (f === 'tout') u.searchParams.delete('filtre'); else u.searchParams.set('filtre', f);
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  };
  const initial = new URLSearchParams(location.search).get('filtre');
  if (initial && boutons.some((b) => b.dataset.filtre === initial)) appliquer(initial, false);
  boutons.forEach((b) => b.addEventListener('click', () => {
    appliquer(b.dataset.filtre, true);
    const haut = grille.getBoundingClientRect().top;
    if (haut < 0) window.scrollTo({ top: window.scrollY + haut - 80 });
  }));
  /* Les cartes apparaissent en fondu (aucun déplacement : les liens profonds gardent leur place). */
  gsap.set(cartes, { opacity: 0 });
  window.ScrollTrigger.batch(cartes, { start: 'top 92%', once: true, onEnter: (els) => gsap.to(els, { opacity: 1, duration: 0.5, stagger: 0.06 }) });
  window.ScrollTrigger.create({ trigger: grille, start: 'top bottom', onRefresh: (st) => { if (st.progress > 0) cartes.forEach((c) => { if (c.getBoundingClientRect().top < innerHeight) c.style.opacity = 1; }); } });
  /* Aperçu vidéo au survol (souris seulement). */
  if (!tactile) $$('.carte-lien[data-video]', grille).forEach((a) => {
    let v = null;
    a.addEventListener('mouseenter', () => {
      if (!v) { v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true }); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true'); v.src = a.dataset.video; a.querySelector('.media').appendChild(v); }
      v.style.opacity = 1; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
    });
    a.addEventListener('mouseleave', () => { if (v) { v.pause(); v.style.opacity = 0; } });
  });
  visionneuse(cartes);
}
function visionneuse(cartes) {
  const v = $('[data-visionneuse]'); if (!v) return;
  const media = $('[data-v-media]', v), legende = $('[data-v-legende]', v);
  let courante = null, retour = null;
  const visibles = () => cartes.filter((c) => !c.hidden);
  const montrer = (carte) => {
    courante = carte; media.textContent = '';
    const a = carte.querySelector('.carte-lien'), img = a.querySelector('img');
    if (a.dataset.video) {
      const vid = document.createElement('video');
      Object.assign(vid, { muted: true, loop: true, playsInline: true, controls: true, autoplay: true }); vid.setAttribute('playsinline', ''); vid.setAttribute('muted', '');
      vid.src = a.dataset.video; vid.poster = img.currentSrc || img.src; media.appendChild(vid); const pr = vid.play(); if (pr && pr.catch) pr.catch(() => {});
    } else {
      const grand = document.createElement('img'); const srcs = (img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(' ')[0]).filter(Boolean);
      grand.src = srcs[srcs.length - 1] || img.currentSrc || img.src; grand.alt = img.alt; media.appendChild(grand);
    }
    const t = carte.querySelector('.carte-real-texte');
    legende.innerHTML = t ? t.innerHTML : '';
    const cpt = $('[data-v-compteur]', v), l = visibles();
    if (cpt) cpt.textContent = cpt.dataset.modele.replace('{n}', String(l.indexOf(carte) + 1).padStart(2, '0')).replace('{total}', l.length);
    history.replaceState(history.state, '', location.pathname + location.search + '#' + carte.id);
  };
  const ouvrir = (carte, origine) => {
    retour = origine || document.activeElement; v.hidden = false; document.documentElement.classList.add('defilement-bloque');
    montrer(carte); $('[data-v-fermer]', v).focus();
    if (gsap) gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.25 });
  };
  const fermer = () => {
    v.hidden = true; media.textContent = ''; document.documentElement.classList.remove('defilement-bloque');
    history.replaceState(history.state, '', location.pathname + location.search);
    if (retour && retour.focus) retour.focus(); courante = null;
  };
  const decaler = (d) => { const l = visibles(); const k = l.indexOf(courante); montrer(l[(k + d + l.length) % l.length]); };
  cartes.forEach((c) => c.querySelector('.carte-lien').addEventListener('click', (e) => { e.preventDefault(); ouvrir(c, e.currentTarget); }));
  $('[data-v-fermer]', v).addEventListener('click', fermer);
  $('[data-v-prec]', v).addEventListener('click', () => decaler(-1));
  $('[data-v-suiv]', v).addEventListener('click', () => decaler(1));
  v.addEventListener('click', (e) => { if (e.target === v) fermer(); });
  document.addEventListener('keydown', (e) => {
    if (v.hidden) return;
    if (e.key === 'Escape') fermer(); else if (e.key === 'ArrowRight') decaler(1); else if (e.key === 'ArrowLeft') decaler(-1);
    else if (e.key === 'Tab') { const f = $$('button', v).concat($$('video', v)); const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } }
  });
  let x0 = null;
  v.addEventListener('pointerdown', (e) => { x0 = e.clientX; }, { passive: true });
  v.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 60) decaler(e.clientX < x0 ? 1 : -1); x0 = null; }, { passive: true });
  const id = decodeURIComponent(location.hash.slice(1)); const cible = id && cartes.find((c) => c.id === id);
  if (cible) quand('pret', () => { if (cible.hidden) { const b = $('button[data-filtre="tout"]'); if (b) b.click(); } ouvrir(cible, cible.querySelector('.carte-lien')); });
}

/* ---------- Savoir-faire : feuille de service, bague de mise au point, étalonnage. ---------- */
function feuille() {
  const f = $('[data-effet="feuille-de-service"]'); if (!f || !gsap) return;
  const lignes = $$('li', f); let fait = false;
  window.ScrollTrigger.create({ trigger: f, start: 'top 75%', onEnter: () => { if (fait) return; fait = true; lignes.forEach((li, k) => gsap.delayedCall(0.15 * k, () => li.classList.add('coche'))); } });
}
function bague() {
  const b = $('[data-effet="bague"]'); if (!b || !gsap) return;
  gsap.fromTo(b, { rotation: -70 }, { rotation: 70, ease: 'none', transformOrigin: '50% 50%', scrollTrigger: { trigger: b.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
}
function etalonnage() {
  const e = $('[data-effet="etalonnage"]'); if (!e || !gsap) return;
  const tete = $('.etal-tete');
  const tl = gsap.timeline({ scrollTrigger: { trigger: e.closest('.etalonnage-image'), start: 'top 75%', end: 'center 40%', scrub: 0.6 } });
  tl.fromTo(e, { '--coupe': '100%' }, { '--coupe': '0%', ease: 'none' }, 0);
  if (tete) tl.fromTo(tete, { left: '0%' }, { left: '100%', ease: 'none' }, 0);
}

/* ---------- Jean Klotz : le parcours glisse comme une pellicule. ---------- */
function frise() {
  const p = $('[data-effet="frise"]'); if (!p || !gsap) return;
  gsap.matchMedia().add('(min-width: 761px)', () => {
    const tw = gsap.fromTo(p, { x: 0 }, { x: () => -Math.max(0, p.scrollWidth - window.innerWidth + 48), ease: 'none', scrollTrigger: { trigger: p.closest('section'), start: 'top 70%', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true } });
    return () => tw.kill();
  });
}

/* ---------- Contact : brief en trois étapes, l'ardoise s'écrit, puis claque à l'envoi. ---------- */
function brief() {
  const f = $('[data-brief]'); if (!f) return;
  const etapes = $$('.etape', f), suivi = $$('.brief-suivi li'), haut = $('.ardoise-recap .claquoir-haut');
  const vide = ($('[data-recap="type"]') || {}).textContent;
  let n = 0;
  const montrer = (k) => {
    n = k; etapes.forEach((e, i) => { e.hidden = i !== k; e.classList.toggle('est-courante', i === k); });
    suivi.forEach((li, i) => { li.classList.toggle('est-courante', i === k); li.classList.toggle('est-faite', i < k); });
    window.ScrollTrigger && window.ScrollTrigger.refresh();
    const leg = etapes[k].querySelector('legend'); if (leg) { leg.setAttribute('tabindex', '-1'); leg.focus({ preventScroll: true }); }
  };
  const valide = (k) => {
    const err = $(`[data-erreur-etape="${k + 1}"]`, f); let ok = true;
    if (k === 0) ok = $$('input[name="type"]:checked', f).length > 0;
    if (k === 1) ok = !!$('input[name="delai"]:checked', f);
    if (err) err.textContent = ok ? '' : (k === 0 ? 'Choisissez au moins un type de projet.' : 'Choisissez une échéance.');
    return ok;
  };
  $$('[data-suivant]', f).forEach((b) => b.addEventListener('click', () => { if (valide(n)) montrer(n + 1); }));
  $$('[data-retour]', f).forEach((b) => b.addEventListener('click', () => montrer(Math.max(0, n - 1))));
  const ecrire = (champ, texte) => {
    const el = $(`[data-recap="${champ}"]`); if (!el || el.textContent === texte) return;
    el.textContent = texte;
    if (gsap) gsap.fromTo(el, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.45, ease: 'power2.out' });
  };
  const maj = () => {
    const types = $$('input[name="type"]:checked', f).map((i) => i.value);
    ecrire('type', types.length ? types.join(', ') : vide);
    const d = $('input[name="delai"]:checked', f); ecrire('delai', d ? d.value : vide);
    const nom = ($('[name="societe"]', f).value || $('[name="nom"]', f).value || '').trim(); ecrire('client', nom || vide);
  };
  f.addEventListener('input', maj); f.addEventListener('change', maj); maj();
  f.addEventListener('submit', () => {
    setTimeout(() => {
      const envoi = f.querySelector('[type="submit"]');
      if (envoi && envoi.disabled && haut && gsap) gsap.timeline().to(haut, { '--ouvert': 0, duration: 0.11, ease: 'power4.in' }).to(haut, { '--ouvert': 18, duration: 0.5, ease: 'back.out(2)' }, '+=0.3');
    }, 30);
  });
  /* Invitation : le claquoir de l'ardoise s'entrouvre doucement. */
  if (haut && gsap) gsap.to(haut, { '--ouvert': 26, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
}

/* ---------- Fins de page : le claquoir qui se rabat, la carte de visite qui se pose. ---------- */
function finPages() {
  if (!gsap) return;
  const cl = $('[data-effet="claquoir-fin"]');
  if (cl) gsap.fromTo(cl, { rotation: -6 }, { rotation: 0, ease: 'none', scrollTrigger: { trigger: cl.closest('section'), start: 'top bottom', end: 'top 40%', scrub: 0.4 } });
  const cv = $('[data-effet="carte-visite"]');
  if (cv) { let fait = false; window.ScrollTrigger.create({ trigger: cv, start: 'top 80%', onEnter: () => { if (fait) return; fait = true; gsap.fromTo(cv, { y: 40, rotation: -3, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.4)' }); } }); }
}

/* ---------- Intro : amorce « 3 · 1 · 1 », le logo, puis l'iris. ---------- */
function intro() {
  if (!gsap) return null;
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
  const ch = $$('.amorce-chiffre');
  tl.fromTo('.amorce', { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.2 }, 0)
    .fromTo('.amorce-balai', { '--balai': '0deg' }, { '--balai': '360deg', duration: 0.32, ease: 'none', repeat: 2 }, 0.05);
  ch.forEach((c, k) => {
    tl.set(c, { opacity: 1 }, 0.1 + k * 0.3).set(c, { opacity: 0 }, 0.1 + (k + 1) * 0.3 - 0.01);
  });
  tl.to('.amorce', { scale: 1.25, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0.92)
    .fromTo('.ouverture-logo', { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.25 }, 0.95)
    .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.0)
    .to('.ouverture-ligne', { opacity: 0, duration: 0.15 }, 1.25)
    .to('.amorce-bande', { scaleY: 0, transformOrigin: (k) => (k ? '50% 100%' : '50% 0%'), duration: 0.35, ease: 'power2.in' }, 1.35);
  versObjet(tl, { a: 0.95, duree: 0.45, ouverture: 0.7 });
  return tl;
}

function ouvAccueil(tl, t0 = 0) {
  const sec = $('.ouv'); if (!sec || !gsap) return;
  const tl2 = tl || gsap.timeline({ delay: 0.15 });
  tl2.fromTo('.ouv-bande--haut', { scaleY: 3.2, transformOrigin: '50% 0%' }, { scaleY: 1, duration: 0.8, ease: 'power3.inOut', clearProps: 'transform' }, t0)
    .fromTo('.ouv-bande--bas', { scaleY: 3.2, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 0.8, ease: 'power3.inOut', clearProps: 'transform' }, t0)
    .fromTo('.ouv-ligne', { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, t0 + 0.15)
    .fromTo('.ouv-intro, .ouv-actions, .ouv-info, .ouv-rec', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06 }, t0 + 0.3)
    .add(() => sec.classList.add('ouv-prete'));
}

demarrer({
  preparer() {
    respiration();
    claquette();
    regie();
    pistes();
    affichage();
    generique();
    pellicule();
    realisations();
    feuille();
    bague();
    etalonnage();
    frise();
    brief();
    finPages();
  },
  jouer() {
    const tl = intro();
    if (tl && $('.ouv')) ouvAccueil(tl, 1.3);
    if (tl) ouvPage(tl, 1.4);
    return tl;
  },
  etatFinal() {
    const sec = $('.ouv'); if (sec) sec.classList.add('ouv-prete');
    const jn = $('.jean-nom'); if (jn) jn.classList.add('vu-projet');
    if (gsap) gsap.set('.ouv-ligne, .ouv-intro, .ouv-actions, .ouv-info, .ouv-rec', { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if ($('.ouv')) ouvAccueil(null, 0);
    ouvPage(null, 0.1);
  },
});
