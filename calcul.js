/* Le calcul seul : des réponses vers un résultat. Aucun montant ici, tout vient de regles.js.
   reponses = {
     travaux: [...], habite: "oui|non|", age: "oui|non|inconnu|",
     revenu: nombre ou null (total des revenus imposables du ménage, par an),
     aCharge: nombre de personnes à charge, revenusInconnu: true si « Je ne sais pas encore »,
     enfants: "0-2|3+|", cas: [...] (les cas particuliers, ou ["aucun"])
   } */

/* La catégorie de revenus : "1", "2", "3", "pret" (Rénoprêt seulement), "trop" (pas de prêt),
   "inconnu" (« Je ne sais pas encore ») ou "" (pas de réponse) */
function categorieRevenus(r, v) {
  if (r.revenusInconnu) return { categorie: "inconnu", retenus: null };
  if (typeof r.revenu !== "number" || !(r.revenu >= 0)) return { categorie: "", retenus: null };
  if (r.revenu > v.plafondMax) return { categorie: "trop", retenus: r.revenu };
  const retenus = Math.max(0, r.revenu - v.parPersonne * (r.aCharge || 0));
  const categorie = retenus <= v.plafond1 ? "1" : retenus <= v.plafond2 ? "2" : retenus <= v.plafond3 ? "3" : "pret";
  return { categorie, retenus };
}

/* Les questions posées, dans l'ordre, avec les réponses déjà données (sauts S1 à S3) */
function parcours(r, regles) {
  const q = ["travaux", "habite", "age"];
  if (r.age !== "non") {
    q.push("revenus");
    const { categorie } = categorieRevenus(r, regles.valeurs);
    const enfantsUtile = categorie === "" || categorie === "inconnu" || (categorie !== "trop" && (r.aCharge || 0) >= 3);
    if (enfantsUtile) q.push("enfants");
  }
  q.push("cas");
  return q;
}

/* Les cas proposés à la dernière question (saut S4) */
function casProposes(r, regles) {
  return regles.autres.familles.filter((f) => f.cas && f.aides.length && (!f.siPasHabite || r.habite === "non")).map((f) => f.cas);
}

function calculer(reponses, regles) {
  const r = Object.assign({ travaux: [], habite: "", age: "", revenu: null, aCharge: 0, revenusInconnu: false, enfants: "", cas: [] }, reponses);
  const v = regles.valeurs;
  const poses = parcours(r, regles);
  /* une réponse à une question qui n'est plus posée ne compte plus */
  const { categorie, retenus } = poses.includes("revenus") ? categorieRevenus(r, v) : { categorie: "", retenus: null };
  const enfants = poses.includes("enfants") ? r.enfants
    : ["1", "2", "3", "pret"].includes(categorie) ? "0-2" : "";
  const proposes = casProposes(r, regles);
  const cas = r.cas.filter((x) => proposes.includes(x));
  const { habite, age } = r;

  const manque = [!r.travaux.length && "travaux", !habite && "habite", !age && "age",
    poses.includes("revenus") && !categorie && "revenus", poses.includes("enfants") && !enfants && "enfants",
    !r.cas.length && "cas"].filter(Boolean);
  const incomplet = !habite || !age || (poses.includes("revenus") && !categorie);

  const raisons = [];
  if (age === "non") raisons.push("nonAge");
  if (categorie === "pret" || categorie === "trop") raisons.push("nonRevenus");
  const raisonsPret = [];
  if (age === "non") raisonsPret.push("nonAge");
  if (categorie === "trop") raisonsPret.push("nonRevenus");

  const suite = incomplet ? "completer" : age === "inconnu" ? "verifier" : "possible";
  /* pas encore habité : le Rénopack reste possible si la personne va y habiter */
  const suitePack = suite === "possible" && habite === "non" ? "verifier" : suite;
  const part = { 1: v.part1, 2: v.part2, 3: v.part3 }[categorie] || null;

  const avis = [];
  if (age === "non") avis.push("ageNon");
  if (age === "inconnu") avis.push("ageInconnu");
  if (categorie === "pret") avis.push("revenusPret");
  if (categorie === "trop") avis.push("revenusTrop");
  if (habite === "non" && age !== "non" && categorie !== "trop") avis.push(categorie === "pret" ? "pasHabiteRevenusHauts" : "pasHabite");

  const renopack = { statut: raisons.length ? "non" : suitePack, raisons, part };
  const renopret = { statut: raisonsPret.length ? "non" : suite, raisons: raisonsPret };
  const mebar = { statut: habite === "non" ? "habitant" : categorie === "1" ? "demander" : ["2", "3", "pret", "trop"].includes(categorie) ? "petits" : "condition" };
  const rien = renopack.statut === "non" && renopret.statut === "non";

  /* le prêt mis en avant, puis l'autre prêt s'il reste possible */
  const prets = ["renopack", "renopret"].filter((k) => ({ renopack, renopret })[k].statut !== "non");

  /* les 3 petites cartes, dans l'ordre : cas choisis, MEBAR, toit, TVA, conseils */
  const enAvant = [];
  for (const f of regles.autres.familles) if (cas.includes(f.cas)) enAvant.push(...f.aides.map((a) => a.id));
  if (mebar.statut === "demander") enAvant.push("mebar");
  if (r.travaux.includes("toiture")) enAvant.push("toit");
  enAvant.push("tva");
  if (!rien) enAvant.push("conseils");

  return {
    renopack, renopret,
    tva: { statut: "condition" },
    mebar,
    rien, prets,
    categorie, retenus,
    enfants,
    organisme: enfants === "0-2" ? "SWCS" : enfants === "3+" ? "FLW" : "deux",
    cas,
    avis,
    enAvant: enAvant.slice(0, 3),
    savoir: r.travaux.slice(),
    parcours: poses,
    manque
  };
}

if (typeof module !== "undefined") module.exports = { calculer, parcours, categorieRevenus, casProposes };
