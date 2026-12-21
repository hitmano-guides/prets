/* L'affichage, une question à la fois. Les textes, montants, dates et liens sont dans regles.js. */
(function () {
  "use strict";
  const R = REGLES, V = R.valeurs, Q = R.questions;
  const $ = (id) => document.getElementById(id);

  /* --- petits outils --- */
  const nombre = (n) => typeof n === "number" ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0") : n;
  const espaces = (t) => t.replace(/ ([:;?!%€»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/(\d) (\d{3})/g, "$1\u00a0$2")
    .replace(/E, F ou G/g, "E,\u00a0F\u00a0ou\u00a0G").replace(/\b(0800) (\d\d) (\d{3})/g, "$1\u00a0$2\u00a0$3").replace(/\ble 1718/g, "le\u00a01718").replace(/\b(0\d\d) (\d\d) (\d\d) (\d\d)\b/g, "$1\u00a0$2\u00a0$3\u00a0$4").replace(/(\d) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)/g, "$1\u00a0$2").replace(/(\d) × /g, "$1\u00a0×\u00a0");
  function texte(modele, plus) {
    const tout = Object.assign({ relecture: R.relecture }, V, plus);
    return espaces(modele.replace(/\{(\w+)\}/g, (m, nom) => nom in tout ? nombre(tout[nom]) : m));
  }
  function el(balise, attributs, ...enfants) {
    const e = document.createElement(balise);
    for (const [k, v] of Object.entries(attributs || {})) if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
    for (const x of enfants.flat()) if (x !== null && x !== undefined && x !== false) e.append(x);
    return e;
  }
  /* **gras** devient <strong> */
  const riche = (t) => t.split("**").map((m, i) => i % 2 ? el("strong", {}, m) : m);
  const minuscule = (t) => t[0].toLowerCase() + t.slice(1);
  const majuscule = (t) => t[0].toUpperCase() + t.slice(1);

  /* les sources : une ligne sous le texte, et sur petit écran un pli « Sources (n) » */
  function ligneSources(noms) {
    const lien = (n) => el("a", { href: R.sources[n].url, target: "_blank", rel: "noopener noreferrer" }, espaces(R.sources[n].nom));
    return el("div", { class: "sources-bloc" }, sourcesLigne(noms),
      el("details", { class: "sources-pli" }, el("summary", {}, "Sources (" + noms.length + ")"),
        el("ul", {}, noms.map((n) => el("li", {}, lien(n), ", vérifié le " + R.sources[n].verifie)))));
  }
  function sourcesLigne(noms) {
    const p = el("p", { class: "source" });
    noms.forEach((n, i) => {
      const s = R.sources[n];
      if (i) p.append(el("br"));
      p.append(el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer" }, espaces(s.nom)), ", vérifié le\u00a0" + s.verifie);
    });
    return p;
  }
  function sourcesPapier(noms) {
    return el("ul", { class: "liens" }, noms.map((n) => {
      const s = R.sources[n];
      return el("li", {}, espaces(s.nom) + " (vérifié le\u00a0" + s.verifie + ")\u00a0: ", el("span", { class: "url" }, s.url));
    }));
  }
  const sansDoublon = (noms) => noms.filter((n, i) => noms.indexOf(n) === i);
  const selon = (objet, organisme) =>
    objet.sources || [].concat(organisme !== "FLW" ? objet.sourcesSWCS : [], organisme !== "SWCS" ? objet.sourcesFLW : [], objet.sources2 || []);
  const filet = () => el("span", { class: "filet", "aria-hidden": "true" });
  const rondI = () => el("span", { class: "rond-i", "aria-hidden": "true" }, "i");

  /* --- les réponses : elles restent dans cette page, rien n'est gardé --- */
  const VIDE = () => ({ travaux: [], habite: "", age: "", revenu: null, revenuTexte: "", aCharge: 0, revenusInconnu: false, enfants: "", cas: [] });
  let etat = VIDE();
  const ouvertes = new Set();   /* les aides dépliées dans « Voir les autres aides possibles » */
  let attente = null;

  /* --- changer d'écran --- */
  function montrer(id) {
    clearTimeout(attente); attente = null;
    for (const v of document.querySelectorAll(".vue")) v.hidden = v.id !== id;
    window.scrollTo(0, 0);
    const titre = $(id).querySelector("h1");
    if (titre) titre.focus({ preventScroll: true });
  }

  /* --- l'accueil --- */
  function poserAccueil() {
    const A = R.accueil;
    $("accueil").append(
      el("h1", { id: "accueil-titre", class: "titre", tabindex: "-1" }, texte(A.titre)),
      el("div", { class: "bandeau" }, rondI(), el("div", {},
        el("p", {}, el("strong", {}, texte(R.bandeau.titre)), " " + texte(R.bandeau.texte)), ligneSources([R.bandeau.source]))),
      el("ol", { class: "trois" }, A.lignes.map((t, i) => el("li", {}, el("span", { class: "rond", "aria-hidden": "true" }, String(i + 1)), el("span", {}, texte(t))))),
      el("div", { class: "commencer" }, el("button", { type: "button", class: "avancer", id: "commencer" }, texte(A.bouton)), el("p", { class: "aide" }, texte(A.duree))));
    $("commencer").addEventListener("click", () => poser("travaux"));
  }

  /* --- une question --- */
  const suivante = (nom) => { const p = parcours(etat, R); return p[p.indexOf(nom) + 1] || null; };
  const precedente = (nom) => { const p = parcours(etat, R); return p[p.indexOf(nom) - 1] || null; };
  const aller = (nom) => nom ? poser(nom) : resultat();
  const compteur = (nom) => { const p = parcours(etat, R); return texte(Q.compteur, { n: p.indexOf(nom) + 1, total: p.length }); };

  function bouton(mot, choisi, attrs) {
    return el("button", Object.assign({ type: "button", class: "reponse", "aria-pressed": choisi ? "true" : "false" }, attrs), el("span", { class: "coche", "aria-hidden": "true" }), el("span", {}, mot));
  }
  function presser(conteneur, valeurs) {
    for (const b of conteneur.querySelectorAll(".reponse")) b.setAttribute("aria-pressed", valeurs.includes(b.dataset.valeur) ? "true" : "false");
  }

  function poser(nom) {
    const q = Q[nom], s = $("question");
    const message = el("p", { class: "message", id: "q-message", role: "status" });
    const retour = el("button", { type: "button", class: "retour" }, texte(Q.retour));
    retour.addEventListener("click", () => { const p = precedente(nom); p ? poser(p) : montrer("accueil"); });
    const barre = el("div", { class: "barre" }, retour);
    let corps = [];

    const unSeul = (valeurs, mots, classe) => {
      const zone = el("div", { class: "reponses " + (classe || "") }, valeurs.map((v) => bouton(texte(mots[v]), etat[nom] === v, { "data-valeur": v })));
      zone.addEventListener("click", (e) => {
        const b = e.target.closest(".reponse"); if (!b || attente) return;
        etat[nom] = b.dataset.valeur; presser(zone, [etat[nom]]);
        attente = setTimeout(() => { attente = null; aller(suivante(nom)); }, 300);
      });
      return zone;
    };
    const plusieurs = (valeurs, mots, cle, exclusif, avancerMot) => {
      const zone = el("div", { class: "reponses" }, valeurs.map((v) => bouton(mots[v], etat[cle].includes(v), { "data-valeur": v })));
      const avancer = el("button", { type: "button", class: "avancer" }, avancerMot);
      const pret = () => etat[cle].some((v) => valeurs.includes(v));
      const marquer = () => { avancer.setAttribute("aria-disabled", pret() ? "false" : "true"); if (pret()) message.textContent = ""; };
      zone.addEventListener("click", (e) => {
        const b = e.target.closest(".reponse"); if (!b) return;
        const v = b.dataset.valeur, liste = etat[cle].filter((x) => valeurs.includes(x));
        if (liste.includes(v)) etat[cle] = liste.filter((x) => x !== v);
        else etat[cle] = (v === exclusif ? [] : liste.filter((x) => x !== exclusif)).concat(v);
        etat[cle].sort((a, b2) => valeurs.indexOf(a) - valeurs.indexOf(b2));
        presser(zone, etat[cle]); marquer();
      });
      avancer.addEventListener("click", () => {
        if (!pret()) { message.textContent = texte(Q.choisir); return; }
        etat[cle] = etat[cle].filter((x) => valeurs.includes(x));
        aller(suivante(nom));
      });
      barre.append(avancer); marquer();
      return zone;
    };

    if (nom === "travaux") {
      const valeurs = Object.keys(R.travaux), mots = {};
      for (const v of valeurs) mots[v] = texte(R.travaux[v].bouton);
      corps = [plusieurs(valeurs, mots, "travaux", "inconnu", texte(Q.continuer))];
    } else if (nom === "habite") {
      corps = [unSeul(["oui", "non"], q.choix, "une")];
    } else if (nom === "age") {
      corps = [unSeul(["oui", "non", "inconnu"], q.choix)];
    } else if (nom === "enfants") {
      corps = [unSeul(["0-2", "3+"], q.choix)];
    } else if (nom === "cas") {
      const familles = R.autres.familles.filter((f) => casProposes(etat, R).includes(f.cas));
      familles.sort((a, b) => !!a.siPasHabite - !!b.siPasHabite);
      const valeurs = familles.map((f) => f.cas).concat("aucun"), mots = { aucun: texte(q.aucun) };
      for (const f of familles) mots[f.cas] = texte(f.bouton);
      corps = [plusieurs(valeurs, mots, "cas", "aucun", texte(q.bouton))];
    } else if (nom === "revenus") {
      corps = revenus(q, message, barre);
    }

    s.replaceChildren(
      el("p", { class: "compteur" }, compteur(nom)),
      el("h1", { id: "q-titre", class: "question", tabindex: "-1" }, texte(q.titre)),
      ...(nom === "revenus" ? corps.slice(0, -1) : corps),
      el("p", { class: "aide aide-q", id: nom === "revenus" ? "total-aide" : null }, rondI(), el("span", {}, texte(q.aide))),
      ...(nom === "revenus" ? corps.slice(-1) : []),
      message, barre);
    s.dataset.question = nom;
    montrer("question");
  }

  /* --- la question des revenus : une case où l'on tape le total --- */
  function lireNombre(t) {
    const net = String(t).replace(/[\s\u00a0\u202f€]/g, "").replace(/\.(?=\d{3}(?!\d))/g, "");
    const m = /^(\d+)(?:,(\d{1,2}))?$/.exec(net);
    return m ? Math.round(Number(m[1] + "." + (m[2] || "0"))) : null;
  }
  function carteCalcul(q) {
    if (etat.revenusInconnu || etat.revenu === null) return [];
    const { categorie, retenus } = categorieRevenus(etat, V);
    if (categorie === "trop") return [el("p", {}, texte(q.trop)), el("p", {}, texte(q.faq)), ligneSources(q.sourcesFaq)];
    const ligne = etat.aCharge ? texte(q.retenus, { retenus, total: etat.revenu, n: etat.aCharge }) : texte(q.retenusSeul, { retenus });
    const cat = { 1: q.categorie1, 2: q.categorie2, 3: q.categorie3, pret: q.categoriePret }[categorie];
    return [el("p", {}, el("strong", {}, ligne)), el("p", {}, texte(cat))];
  }
  function revenus(q, message, barre) {
    const champ = el("input", { id: "total", type: "text", inputmode: "numeric", enterkeyhint: "next", autocomplete: "off", spellcheck: "false", "aria-describedby": "q-message total-aide" });
    champ.value = etat.revenuTexte;
    const calcul = el("div", { class: "calcul", "aria-live": "polite" });
    const sorte = el("output", { id: "charge", "aria-live": "polite" }, String(etat.aCharge));
    const inconnu = bouton(texte(q.inconnu), etat.revenusInconnu, { class: "reponse inconnu" });
    const maj = () => {
      const morceaux = carteCalcul(q);
      calcul.replaceChildren(...morceaux); calcul.hidden = !morceaux.length;
      sorte.textContent = String(etat.aCharge);
      inconnu.setAttribute("aria-pressed", etat.revenusInconnu ? "true" : "false");
    };
    champ.addEventListener("input", () => {
      etat.revenuTexte = champ.value; etat.revenu = lireNombre(champ.value);
      if (champ.value.trim()) etat.revenusInconnu = false;
      champ.removeAttribute("aria-invalid"); message.textContent = "";
      maj();
    });
    const pas = (d) => () => { etat.aCharge = Math.max(0, Math.min(20, etat.aCharge + d)); maj(); };
    const moins = el("button", { type: "button", class: "pas", "aria-label": texte(q.moins) }, "−");
    const plus = el("button", { type: "button", class: "pas", "aria-label": texte(q.plus) }, "+");
    moins.addEventListener("click", pas(-1)); plus.addEventListener("click", pas(1));
    inconnu.addEventListener("click", () => {
      if (attente) return;
      etat.revenusInconnu = true; etat.revenu = null; etat.revenuTexte = ""; champ.value = "";
      champ.removeAttribute("aria-invalid"); message.textContent = ""; maj();
      attente = setTimeout(() => { attente = null; aller(suivante("revenus")); }, 300);
    });
    const avancer = el("button", { type: "button", class: "avancer" }, texte(Q.continuer));
    const continuer = () => {
      if (etat.revenusInconnu) return aller(suivante("revenus"));
      etat.revenu = lireNombre(champ.value);
      if (etat.revenu === null) { message.textContent = texte(q.erreur); champ.setAttribute("aria-invalid", "true"); champ.focus(); return; }
      aller(suivante("revenus"));
    };
    avancer.addEventListener("click", continuer);
    champ.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); continuer(); } });
    barre.append(avancer);
    const qui = el("details", { class: "qui" }, el("summary", {}, texte(q.quiCompte)),
      el("div", { class: "qui-texte" }, el("p", {}, el("strong", {}, texte(q.quiTitre))), el("ul", {}, q.qui.map((t) => el("li", {}, texte(t))))));
    const morceaux = [
      el("p", { class: "prive" }, texte(q.prive)),
      el("label", { for: "total", class: "etiquette-champ" }, texte(q.total)),
      el("div", { class: "case" }, champ, el("span", { "aria-hidden": "true" }, "€")),
      el("p", { class: "etiquette-champ", id: "charge-titre" }, texte(q.charge)),
      el("div", { class: "charge-ligne" }, el("div", { class: "compte", role: "group", "aria-labelledby": "charge-titre" }, moins, sorte, plus), qui),
      el("p", { class: "aide" }, texte(q.chargeNote)),
      calcul,
      el("div", { class: "reponses une" }, inconnu)];
    setTimeout(maj);
    calcul.hidden = true;
    return morceaux;
  }

  /* --- ce que les réponses donnent --- */
  const ETIQUETTES = {
    possible: "Possible, sous conditions", verifier: "À vérifier", completer: "Répondez aux questions",
    non: "Pas prévu dans votre cas", habitant: "Pour l'habitant seulement", demander: "À demander au CPAS", petits: "Petits revenus seulement"
  };

  function vosReponses(c) {
    const m = [];
    const noms = etat.travaux.filter((t) => t !== "inconnu").map((t) => minuscule(texte(R.travaux[t].bouton)));
    if (noms.length) m.push(noms.join(", "));
    if (etat.travaux.includes("inconnu")) m.push("travaux pas encore choisis");
    if (etat.habite) m.push(etat.habite === "oui" ? "j'habite le logement" : "je n'habite pas le logement");
    if (etat.age) m.push(texte({ oui: "plus de {ageBatiment} ans", non: "{ageBatiment} ans ou moins", inconnu: "âge du logement à vérifier" }[etat.age]));
    if (c.parcours.includes("revenus")) {
      const k = c.categorie;
      if (["1", "2", "3"].includes(k)) m.push(texte("revenus retenus {retenus} € (jusqu'à {plafond" + k + "} €)", { retenus: c.retenus }));
      if (k === "pret") m.push(texte("revenus retenus {retenus} € (plus de {plafond3} €)", { retenus: c.retenus }));
      if (k === "trop") m.push(texte("revenus de plus de {plafondMax} €"));
      if (k === "inconnu") m.push("revenus pas encore connus");
    }
    if (c.parcours.includes("enfants") && c.enfants) m.push(c.enfants === "3+" ? "3 enfants à charge ou plus" : "0 à 2 enfants à charge");
    const cas = R.autres.familles.filter((f) => c.cas.includes(f.cas)).map((f) => texte(f.court));
    if (cas.length) m.push(cas.join(", "));
    return m.length ? majuscule(m.join(" · ")) + "." : "Aucune réponse donnée.";
  }

  /* les prêts, avec leurs lignes selon les réponses */
  function prets(c) {
    const A = R.aides, org = c.organisme, part = c.renopack.part, k = c.categorie;
    const pack = { cle: "renopack", ...A.renopack, statut: c.renopack.statut, sources: selon(A.renopack, org), lignes: [], petites: [] };
    if (pack.statut === "non") pack.lignes = c.renopack.raisons.map((x) => A.renopack[x]);
    else {
      pack.lignes = [...(etat.habite === "non" ? [A.renopack.siHabiter] : []), A.renopack.montant];
      pack.part = part ? A.renopack.partConnue : A.renopack.partInconnue;
      pack.puces = [A.renopack.proprio, A.renopack.label];
      if (part) pack.petites.push(A.renopack.exemple);
      if (org !== "FLW") pack.puces.push(A.renopack.dateSWCS);
      if (org !== "SWCS") pack.puces.push(A.renopack.dateFLW);
    }
    const P = A.renopret;
    const pret = { cle: "renopret", ...P, statut: c.renopret.statut, petites: [], sources: selon(P, org) };
    if (etat.habite === "non" && org !== "SWCS") pret.sources = (org === "deux" ? P.sourcesSWCS : []).concat(P.sourcesFLWLoue);
    if (pret.statut === "non") pret.lignes = c.renopret.raisons.map((x) => P[x]);
    else {
      pret.petites.push(P.date);
      if (etat.habite === "non") pret.lignes = [P.texteLoue, P.plafondLoue];
      else if (k === "pret") pret.lignes = [P.texteRevenus];
      else if (["1", "2", "3"].includes(k)) pret.lignes = [P.texteSecond];
      else pret.lignes = [P.texte];
      pret.puces = [P.proprio, P.label];
    }
    const plus = { part, exempleReduction: part ? V.exemple * part / 100 : null };
    return [pack, pret].map((x) => ({ ...x,
      titre: texte(x.titre), gros: texte(x.gros),
      lignes: x.lignes.map((t) => texte(t, plus)), petites: x.petites.map((t) => texte(t, plus)),
      part: x.part && texte(x.part, plus), puces: (x.puces || []).map((t) => texte(t, plus)),
      conditions: x.conditions.map((t) => texte(t)) }));
  }
  const pretsMontres = (c) => { const p = prets(c); return c.prets.map((k) => p.find((x) => x.cle === k)); };
  const avisTextes = (c) => c.avis.length ? c.avis.map((a) => texte(R.avis[a])).concat(texte(R.avis.aide)) : [];

  /* toutes les autres aides, au même format, rangées par famille */
  function toutesLesAides(c) {
    const A = R.aides;
    const tva = { id: "tva", titre: texte(A.tva.titre), gros: texte(A.tva.gros), resume: [texte(A.tva.texte)], liste: A.tva.conditions.map((t) => texte(t)), sources: A.tva.sources };
    const mebarLigne = { demander: A.mebar.petits, habitant: A.mebar.habitant, petits: A.mebar.autres }[c.mebar.statut];
    const mebar = { id: "mebar", titre: texte(A.mebar.titre), resume: [texte(A.mebar.texte)].concat(mebarLigne ? [texte(mebarLigne)] : []), liste: A.mebar.conditions.map((t) => texte(t)), sources: A.mebar.sources };
    return R.autres.familles.map((f, i) => ({ titre: texte(f.titre), aides:
      (i === 0 ? [tva] : i === 1 ? [mebar] : []).concat(f.aides.map((a) => ({ id: a.id, titre: texte(a.titre), gros: a.gros && texte(a.gros),
        resume: [texte(a.qui)], lignes: [["Combien", texte(a.combien)], ["Où demander", texte(a.ou)], ["Comment", texte(a.comment)]], sources: a.sources }))) }))
      .filter((f) => f.aides.length);
  }
  const uneAide = (c, id) => { for (const f of toutesLesAides(c)) for (const a of f.aides) if (a.id === id) return a; return null; };
  function autresPossibles(c) {
    const cache = new Set(c.enAvant.concat(c.rien ? ["conseils"] : []));
    return toutesLesAides(c).map((f) => ({ ...f, aides: f.aides.filter((a) => !cache.has(a.id)) })).filter((f) => f.aides.length);
  }
  const detailAide = (a) => [
    a.lignes && el("dl", {}, a.lignes.map(([mot, t]) => el("div", {}, el("dt", {}, mot), el("dd", {}, t)))),
    a.liste && el("ul", {}, a.liste.map((t) => el("li", {}, t))),
    ligneSources(a.sources)];

  /* revenus de la première catégorie et Rénopack possible : l'expertise du prêteur peut remplacer l'audit */
  const petits = (c) => c.categorie === "1" && c.renopack.statut !== "non";
  const noteOrdre = (c) => texte(c.rien ? R.ordreNoteNon : R.ordreNote);
  function etapes(c) {
    const org = c.organisme;
    return R.etapes.map((e) => ({
      quoi: texte(e.quoi),
      ou: texte(org === "SWCS" && e.ouSWCS || org === "FLW" && e.ouFLW || e.ou),
      comment: texte(petits(c) ? (e.commentC1 || e.comment) + (e.commentPetits ? " " + e.commentPetits : "") : e.comment),
      sources: selon(e, org)
    }));
  }

  /* --- le résultat à l'écran --- */
  function cartePret(k, grande) {
    const conditions = el("details", { class: "conditions" }, el("summary", {}, "Les conditions", el("span", { class: "cache" }, " : " + k.titre)),
      el("ul", {}, k.conditions.map((t) => el("li", {}, t))));
    let part = null;
    if (k.part) {
      const i = k.part.indexOf(", si ");
      part = i > 0 && grande ? el("p", { class: "chiffre" }, k.part.slice(0, i), el("span", {}, " " + k.part.slice(i + 2))) : el("p", {}, k.part);
    }
    return el("article", { class: "pret " + (grande ? "grande" : "seconde"), "data-aide": k.cle, "data-statut": k.statut },
      el("div", { class: "pret-tete" }, el("h3", {}, k.titre), el("span", { class: "gros-bleu" }, k.gros), ETIQUETTES[k.statut] && el("span", { class: "etiquette" }, ETIQUETTES[k.statut])),
      k.lignes.map((t) => el("p", {}, t)), part, k.petites.map((t) => el("p", { class: "exemple" }, t)),
      k.puces.length ? el("ul", { class: "puces" }, k.puces.map((t) => el("li", {}, t))) : null,
      conditions, ligneSources(k.sources));
  }
  function carteRien(c) {
    const a = uneAide(c, "conseils");
    return el("article", { class: "pret rien", "data-aide": "conseils" },
      el("div", { class: "pret-tete" }, el("h3", {}, a.titre), a.gros && el("span", { class: "gros-vert" }, a.gros)),
      avisTextes(c).map((t) => el("p", {}, riche(t))),
      el("dl", {}, [["Pour qui", a.resume[0]]].concat(a.lignes).map(([mot, t]) => el("div", {}, el("dt", {}, mot), el("dd", {}, t)))),
      ligneSources(sansDoublon(a.sources.concat("guichets"))));
  }
  function petiteCarte(a) {
    return el("article", { class: "petite", "data-aide": a.id },
      el("h3", {}, a.titre), a.gros && el("p", { class: "gros" }, a.gros),
      a.resume.map((t) => el("p", {}, t)),
      el("details", {}, el("summary", {}, texte(R.resultat.detail), el("span", { class: "cache" }, " : " + a.titre)), detailAide(a)));
  }
  function aidePossible(a) {
    const d = el("details", { class: "possible", "data-aide": a.id }, el("summary", {}, el("span", { class: "nom" }, a.titre), a.gros && el("span", { class: "gros" }, a.gros)),
      el("div", { class: "possible-texte" }, a.resume.map((t) => el("p", {}, t)), detailAide(a)));
    d.open = ouvertes.has(a.id);
    d.addEventListener("toggle", () => { d.open ? ouvertes.add(a.id) : ouvertes.delete(a.id); preparerPapier(); });
    return d;
  }
  const replie = (titre, ...contenu) => el("details", { class: "replie" }, el("summary", {}, titre), el("div", { class: "replie-texte" }, ...contenu));

  function resultat() {
    const c = calculer(etat, R), RR = R.resultat, s = $("resultat");
    const imprimerHaut = el("button", { type: "button", class: "imprimer-petit" }, texte(RR.imprimer));
    const modifier = el("button", { type: "button", class: "lien" }, texte(RR.modifier));
    modifier.addEventListener("click", () => poser("travaux"));
    imprimerHaut.addEventListener("click", () => window.print());

    const avis = !c.rien && avisTextes(c);
    const possibles = autresPossibles(c), n = possibles.reduce((t, f) => t + f.aides.length, 0);
    const ouvrir = (titre, contenu, classe) => el("section", { class: classe }, el("h2", {}, titre, filet()), ...contenu);

    const imprimerBas = el("button", { type: "button", class: "imprimer" }, el("svg", {}), el("span", {}, texte(RR.imprimerListe)));
    imprimerBas.querySelector("svg").replaceWith(imprimante());
    imprimerBas.addEventListener("click", () => window.print());
    const recommencer = el("button", { type: "button", class: "lien" }, texte(RR.recommencer));
    recommencer.addEventListener("click", () => { etat = VIDE(); ouvertes.clear(); montrer("accueil"); });

    s.replaceChildren(...[
      el("div", { class: "r-tete" }, el("h1", { id: "r-titre", class: "titre", tabindex: "-1" }, texte(RR.titre)), imprimerHaut),
      el("p", { class: "vos-reponses" }, el("span", {}, texte(RR.reponses) + " " + vosReponses(c) + " "), modifier),
      avis && avis.length ? el("div", { class: "avis" }, avis.map((t) => el("p", {}, riche(t))), ligneSources(["guichets"])) : null,
      el("section", { class: "bloc-pret", "aria-label": "Le prêt" },
        c.rien ? carteRien(c) : pretsMontres(c).map((k, i) => cartePret(k, !i)),
        el("div", { class: "premiere" }, el("p", {}, el("strong", {}, texte(R.premiere.fort)), " " + texte(R.premiere.texte)), ligneSources([R.premiere.source]))),
      ouvrir(texte(RR.autres), [
        el("div", { class: "trois" }, c.enAvant.map((id) => petiteCarte(uneAide(c, id)))),
        c.renopack.statut !== "non" ? el("div", { class: "cumul" }, el("p", {}, riche(texte(R.autres.cumul))), ligneSources(R.autres.sourcesCumul)) : null,
        n ? el("details", { class: "possibles" }, el("summary", {}, texte(RR.voirAutres, { n })),
          el("div", { class: "possibles-texte" }, el("p", { class: "aide" }, texte(R.autres.intro)),
            possibles.map((f) => el("div", { class: "famille" }, el("h3", {}, f.titre), f.aides.map(aidePossible))))) : null], "autres"),
      etat.travaux.length ? replie(texte(RR.savoirNombre, { n: etat.travaux.length }),
        el("ul", { class: "savoir" }, etat.travaux.map((t) => el("li", { "data-travail": t }, el("p", {}, riche(texte(R.travaux[t].savoir))), ligneSources(R.travaux[t].sources)))),
        el("p", {}, texte(R.travauxHors))) : null,
      el("section", { class: "ordre" }, el("h2", {}, "L'ordre à suivre, pour ne rien perdre", filet()),
        el("p", { class: "aide" }, texte(RR.ordreAide) + " " + noteOrdre(c)),
        el("ol", { class: "etapes" }, etapes(c).map((e, i) => el("li", {}, el("details", { class: "etape" },
          el("summary", {}, el("span", { class: "rond", "aria-hidden": "true" }, String(i + 1)), el("span", { class: "quoi" }, el("strong", {}, e.quoi), el("span", { class: "ou" }, e.ou))),
          el("div", { class: "comment" }, el("p", {}, riche(e.comment)), ligneSources(e.sources))))))),
      el("section", { class: "pieges" }, el("h2", {}, triangle(), "Les pièges à éviter"),
        el("ul", {}, R.pieges.map((p) => el("li", {}, texte(p.texte)))),
        ligneSources(sansDoublon(R.pieges.flatMap((p) => p.sources)))),
      replie(texte(R.ancienne.titre), el("p", {}, texte(R.ancienne.texte)), ligneSources(R.ancienne.sources)),
      replie(texte(RR.documents), el("ul", {}, documents(c).map((t) => el("li", {}, riche(t)))), el("p", { class: "aide" }, texte(R.documentsNote))),
      el("div", { class: "fin" }, imprimerBas, el("p", { class: "aide" }, texte(RR.imprimerNote)),
        el("p", { class: "aide" }, recommencer, " · " + texte(R.avertissement)))].filter(Boolean));
    s.dataset.resultat = JSON.stringify({ prets: c.prets, rien: c.rien, enAvant: c.enAvant, organisme: c.organisme, categorie: c.categorie, autres: n });
    montrer("resultat");
    preparerPapier();
  }
  const documents = (c) => R.documents.filter((x) => !x.siPasHabite || etat.habite === "non").map((x) => texte(petits(c) && x.texteC1 || x.texte));

  function dessin(vue, traits) {
    const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", vue); svg.setAttribute("aria-hidden", "true");
    for (const t of traits) { const p = document.createElementNS(ns, "path"); for (const [k, v] of Object.entries(t)) p.setAttribute(k, v); svg.append(p); }
    return svg;
  }
  const triangle = () => dessin("0 0 48 44", [{ d: "M24 3 46 41H2z", fill: "#B07A2A", stroke: "#B07A2A", "stroke-width": "4", "stroke-linejoin": "round" }, { d: "M24 15v13", stroke: "#fff", "stroke-width": "5", "stroke-linecap": "round" }, { d: "M24 33a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8z", fill: "#fff" }]);
  const imprimante = () => dessin("0 0 48 48", [{ d: "M13 17V5h22v12", fill: "none", stroke: "#fff", "stroke-width": "4" }, { d: "M8 16h32a4 4 0 0 1 4 4v15h-8v-7H12v7H4V20a4 4 0 0 1 4-4z", fill: "#fff" }, { d: "M14 30h20v13H14z", fill: "none", stroke: "#fff", "stroke-width": "4" }]);

  /* --- sur papier : tout est déplié --- */
  function preparerPapier() {
    const c = calculer(etat, R), RR = R.resultat;
    const d = new Date(), deux = (n) => String(n).padStart(2, "0");
    const bloc = (titre, ...suite) => el("section", {}, el("h2", {}, titre), ...suite);
    const statut = (k) => ETIQUETTES[k.statut] && k.statut !== "completer" ? el("span", {}, " (" + minuscule(ETIQUETTES[k.statut]) + ")") : null;
    const toutes = toutesLesAides(c).flatMap((f) => f.aides);
    const montrees = c.enAvant.concat(c.rien ? ["conseils"] : []);
    const imprimees = toutes.filter((a) => montrees.includes(a.id) || ouvertes.has(a.id));
    imprimees.sort((a, b) => (montrees.includes(b.id) - montrees.includes(a.id)));
    const absentes = toutes.filter((a) => !imprimees.includes(a));
    const aidePapier = (a) => el("div", { class: "p-aide p-autre" },
      el("p", {}, el("strong", {}, a.titre + (a.gros ? "\u00a0: " + a.gros : ""))),
      a.resume.map((t, i) => el("p", {}, a.lignes && !i ? el("em", {}, "Pour qui\u00a0: ") : null, t)),
      (a.lignes || []).map(([mot, t]) => el("p", {}, el("em", {}, mot + "\u00a0: "), t)),
      a.liste ? el("ul", {}, a.liste.map((t) => el("li", {}, t))) : null, sourcesPapier(a.sources));
    const avis = avisTextes(c);
    $("papier").replaceChildren(
      el("h1", {}, "Mes prêts pour rénover"),
      el("p", {}, "Ma liste, imprimée le " + deux(d.getDate()) + "/" + deux(d.getMonth() + 1) + "/" + d.getFullYear() + ". " + texte(R.avertissement)),
      el("p", { class: "p-mention" }, texte(R.mention)),
      bloc("Mes réponses", el("p", {}, vosReponses(c))),
      ...(avis.length ? [el("section", { class: "p-avis" }, avis.map((t) => el("p", {}, riche(t))))] : []),
      bloc(c.rien ? "Le prêt : pas prévu dans votre cas" : "Le prêt",
        ...(c.rien ? [] : pretsMontres(c).map((k) => el("div", { class: "p-aide" },
          el("h3", {}, k.titre + "\u00a0: " + k.gros, statut(k)),
          el("p", {}, k.lignes.concat(k.part ? [k.part] : [], k.petites).join(" ")),
          k.puces.length ? el("ul", {}, k.puces.map((t) => el("li", {}, t))) : null,
          el("p", { class: "p-sous" }, "Les conditions\u00a0:"),
          el("ul", {}, k.conditions.map((t) => el("li", {}, t))),
          sourcesPapier(k.sources)))),
        el("p", {}, el("strong", {}, texte(R.premiere.fort)), " " + texte(R.premiere.texte))),
      bloc(texte(RR.autres),
        absentes.length ? el("p", { class: "p-reste" }, el("strong", {}, espaces(texte(RR.nonIncluses) + absentes.map((a) => a.titre).join(", ") + "."))) : null,
        c.renopack.statut !== "non" ? el("p", {}, riche(texte(R.autres.cumul))) : null,
        imprimees.map(aidePapier)),
      ...(etat.travaux.length ? [bloc(texte(RR.savoir),
        etat.travaux.map((t) => el("div", { class: "p-aide" }, el("p", {}, riche(texte(R.travaux[t].savoir))), sourcesPapier(R.travaux[t].sources))),
        el("p", {}, texte(R.travauxHors)))] : []),
      bloc("L'ordre à suivre, pour ne rien perdre", el("p", {}, noteOrdre(c)),
        el("ol", { class: "p-etapes" }, etapes(c).map((e) => el("li", {},
          el("strong", {}, e.quoi),
          el("p", {}, el("em", {}, "Où aller, qui trouver\u00a0: "), e.ou + "."),
          el("p", {}, el("em", {}, "Comment faire\u00a0: "), riche(e.comment)), sourcesPapier(e.sources))))),
      el("div", { class: "p-fin" }, bloc(texte(RR.documents),
        el("ul", {}, documents(c).map((t) => el("li", {}, riche(t)))),
        el("p", {}, texte(R.documentsNote)))),
      bloc("Les pièges à éviter", el("ul", {}, R.pieges.map((x) => el("li", {}, texte(x.texte)))), sourcesPapier(sansDoublon(R.pieges.flatMap((p) => p.sources)))),
      bloc(texte(R.ancienne.titre), el("p", {}, texte(R.ancienne.texte)), sourcesPapier(R.ancienne.sources)),
      el("p", { class: "p-mention" }, texte(R.mention)));
  }

  /* --- démarrage --- */
  $("gratuit").textContent = texte(R.gratuit);
  document.querySelectorAll("[data-mention]").forEach((e) => { e.textContent = texte(R.mention); });
  poserAccueil();
  montrer("accueil");
  window.scrollTo(0, 0);
})();
