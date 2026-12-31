/* ============================================================
   Setup-Modell
   Liest die gemeinsame data.js (RUTEN, ROLLEN, AKTUELL, FISCHE …) und
   bereitet daraus das auf, was die Rutenwand braucht: Kennzahlen,
   Schnurart, Zustand, baugleiche Setups als eine Karte (×2).
   ============================================================ */
import { pflege } from "./store.js";

/* Immer frisch nachschlagen: RUTEN/ROLLEN werden nach jeder Änderung neu gefüllt */
const ruteMitId  = id => RUTEN.find(r => r.id === id) || null;
const rolleMitId = id => ROLLEN.find(r => r.id === id) || null;

export const KATEGORIEN = SETUP_KATEGORIEN;
export const katByKey = Object.fromEntries(SETUP_KATEGORIEN.map(k => [k.key, k]));

export const WARTUNG_TAGE = 180;
export const SCHNUR_TAGE  = 120;

export function tageSeit(iso){
  if(!iso) return null;
  const t = new Date(iso + "T00:00:00").getTime();
  if(isNaN(t)) return null;
  return Math.floor((Date.now() - t) / 86400000);
}
export function heuteISO(){
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
export function datumDE(iso){
  if(!iso) return "";
  const [y, m, d] = iso.split("-");
  return `${+d}.${+m}.${y}`;
}
export const komma = v => String(v).replace(".", ",");

/* "Daiwa Ninja LT 4000-C · Frontbremse" -> "Daiwa Ninja LT 4000-C" */
export const ersterTeil = t => String(t || "").split(" · ")[0].trim();

/* Schnurart aus dem Freitext der Rolle ablesen */
export function schnurArt(text, kategorie){
  const t = String(text || "").toLowerCase();
  if(kategorie === "stippe") return "fest";
  if(/vorbespult/.test(t)) return "ab Werk";
  if(/fluoro|\bfc\b/.test(t) && !/geflocht|braid/.test(t)) return "fc";
  if(/geflocht|braid|x8/.test(t)) return "geflecht";
  if(/mono|gtm/.test(t)) return "mono";
  if(/vorbespult/.test(t)) return "ab Werk";
  return "";
}
export const ART_LABEL = { geflecht:"Geflecht", mono:"Mono", fc:"Fluoro", fest:"fest an der Spitze", "ab Werk":"ab Werk" };

export function schnurDurchmesser(text){
  const m = String(text || "").match(/0,\d{2,3}/);
  return m ? m[0] : "";
}

/* Bezeichnung in Klammern, z. B. "(Grundangeln 1)" oder "(wird verkauft)" */
function zusatz(name){
  const m = String(name).match(/\(([^)]+)\)\s*$/);
  return m ? m[1] : "";
}

function zustandVon(s, rolle){
  if(/verkauf/i.test(s.name) || /verkauf/i.test(s.rolleText || "")) return "verkauf";
  if(s.unvollstaendig) return "offen";
  if(!rolle && s.kategorie !== "stippe") return "ohneRolle";
  return "bereit";
}
export const ZUSTAND_LABEL = { bereit:"bereit", verkauf:"wird verkauft", offen:"unvollständig", ohneRolle:"ohne Rolle" };

function baue(s){
  const rute  = ruteMitId(s.ruteId);
  const rolle = s.rolleId ? rolleMitId(s.rolleId) : null;
  const schnurText = rolle ? rolle.schnur : (s.schnurText || "");
  return {
    key: s.key,
    roh: s,
    kategorie: s.kategorie,
    rute, rolle,
    titel: rute ? rute.name : s.name.split(" · ")[0],
    zusatz: zusatz(s.name),
    laenge: rute && rute.laenge ? rute.laenge : null,
    wg: rute && rute.wg ? rute.wg : null,
    rolleName: rolle ? rolle.name : ersterTeil(s.rolleText || ""),
    schnurText,
    art: schnurArt(schnurText, s.kategorie),
    dm: schnurDurchmesser(schnurText),
    schnurInfo: rolle ? (rolle.schnurInfo || AUSR.parseSchnur(rolle.schnur)) : null,
    zustand: zustandVon(s, rolle)
  };
}

/* Gerätetext („Name (Modell) · 2,50 m · WG … · 172 g · …“) in einzelne
   Angaben zerlegen. Der Text ist frei änderbar: Was keine Regel erkennt,
   landet unter „Weiteres“ und geht nie verloren. */
/* [Bezeichnung, Muster, true = nur der Teil in der Klammer ist der Wert] */
const GEWICHT = /^(ca\. )?\d+([.,]\d+)? g$/;
const RUTE_REGELN = [
  ["Teile", /^\d+(-teilig| Segmente)$/],
  ["Gewicht", GEWICHT],
  ["Transportlänge", /^Transportlänge (.+)$/, true],
  ["Ringe", /^(\d+) Ringe$/, true],
  ["Ringe", /Ringe$/],
  ["Testkurve", /^\d+([.,]\d+)? lb\b/],
  ["Spitzen", /Wechselspitzen/],
  ["Bauart", /rute\b/i]
];
const ROLLE_REGELN = [
  ["Bauart", /^(Spinn?rolle|Baitrunner.*)$/],
  ["Übersetzung", /^Übersetzung (.+)$/, true],
  ["Schnureinzug", /^Schnureinzug (.+)$/, true],
  ["Bremse", /^(Front|Heck)bremse$/],
  ["Bremskraft", /^Bremskraft (.+)$/, true],
  ["Kugellager", /^([\d+]+) Kugellager$/, true],
  ["Gewicht", GEWICHT],
  ["Schnurfassung", /^Schnurfassung (.+)$/, true]
];
function zerlege(teile, regeln){
  const map = new Map(), rest = [];
  teile.forEach(t => {
    const regel = regeln.find(([, re]) => re.test(t));
    if(!regel){ rest.push(t); return; }
    const wert = regel[2] ? t.match(regel[1])[1] : t;
    map.set(regel[0], map.has(regel[0]) ? map.get(regel[0]) + " · " + wert : wert);
  });
  const reihenfolge = [...new Set(regeln.map(r => r[0]))];
  const out = reihenfolge.filter(k => map.has(k)).map(k => [k, map.get(k)]);
  if(rest.length) out.push(["Weiteres", rest.join(" · ")]);
  return out;
}
const teileVon = text => String(text || "").split(" · ").map(t => t.trim()).filter(Boolean);
const zahlDE = x => parseFloat(String(x).replace(",", "."));

/* Schnur genau, aber ohne angehängte Bemerkung („ – schließt die Lücke …“) */
export function schnurGenau(text){ return String(text || "").split(" – ")[0].trim(); }

/* Kennung in Klammern hinter dem Namen („Ultegra 4000 (ULT4000D)“) aus dem Text */
function kennungAusText(teile, name){
  if(!teile[0] || !teile[0].startsWith(name)) return "";
  return teile.shift().slice(name.length).trim().replace(/^\((.*)\)$/, "$1");
}
/* Modell- und Artikelnummer gehören fest zum Gerät, nicht zum Setup */
function nummern(g, ausText){
  const m = g.modell ?? ausText;
  return [["Modellnr.", m], ["Artikelnr.", g.artNr], ["EAN", g.ean]].filter(([, v]) => v);
}

/* Alle Angaben zur Rute; Länge und Wurfgewicht aus dem Text entfallen, wenn
   sie den Feldern entsprechen (die werden eigens angezeigt) */
export function ruteAngaben(rute){
  if(!rute) return [];
  const notiz = rute.aktionNotiz || "";
  const teile = teileVon(rute.text);
  const nr = nummern(rute, kennungAusText(teile, rute.name));
  const rest = teile.map(t => {
    const l = t.match(/^(\d+(?:[.,]\d+)?) m(?: (.+))?$/);
    return l && rute.laenge && zahlDE(l[1]) === rute.laenge ? (l[2] || "") : t;
  }).filter(t => {
    if(!t) return false;
    const w = t.match(/^WG (?:(\d+(?:[.,]\d+)?)–|bis )(\d+(?:[.,]\d+)?) g$/);
    if(w && rute.wg && zahlDE(w[2]) === rute.wg[1] && (!w[1] || zahlDE(w[1]) === rute.wg[0])) return false;
    const a = t.match(/^(.+?)e Aktion$/);
    return !(a && notiz.includes(a[1]));
  });
  return nr.concat(zerlege(rest, RUTE_REGELN));
}
export function rolleAngaben(rolle){
  if(!rolle) return [];
  const teile = teileVon(rolle.text);
  const nr = nummern(rolle, kennungAusText(teile, rolle.name));
  return nr.concat(zerlege(teile, ROLLE_REGELN));
}
/* Suchtext: findet Geräte auch über ihre Nummern */
export function nummernText(g){ return g ? [g.modell, g.artNr, g.ean].filter(Boolean).join(" ") : ""; }

/* Alle Setups, in der Reihenfolge der Kategorien */
export function alleSetups(){
  const liste = Object.values(AKTUELL).map(baue);
  const rang = Object.fromEntries(SETUP_KATEGORIEN.map((k, i) => [k.key, i]));
  return liste.sort((a, b) => (rang[a.kategorie] ?? 99) - (rang[b.kategorie] ?? 99));
}

/* Jedes Setup ist eine eigene Karte – auch baugleiche (z. B. die zwei
   Berkley Flex), damit eine Änderung an einer Rute nicht beide betrifft.
   Die Gruppen-Struktur (glieder) bleibt, falls später wieder gebündelt
   werden soll. */
export function gruppiere(setups){
  return setups.map(s => ({ id: s.key, glieder: [s], kopf: s }));
}

/* Pflegezustand eines Setups: Tage seit Wartung/Schnurwechsel, fällig? */
export function pflegeVon(key, ohneSchnur, rolleSeit){
  const w = AUSR.wartungVon(key, pflege.wartung[key]);   /* gehört zur Rolle, wandert beim Umbau mit */
  /* Schnurdatum hängt an der Rolle (wandert beim Umbau mit); die alte App
     trägt es am Setup ein – es gilt das jüngere von beiden */
  const a = pflege.schnur[key] || null, b = rolleSeit || null;
  const sc = a && b ? (a > b ? a : b) : (a || b);
  const wt = tageSeit(w), st = tageSeit(sc);
  return {
    wartung: w, wartungTage: wt, wartungFaellig: wt !== null && wt > WARTUNG_TAGE,
    schnur: sc, schnurTage: st, schnurFaellig: !ohneSchnur && st !== null && st > SCHNUR_TAGE
  };
}

/* Rollen, die auf keinem Setup montiert sind */
export function freieRollen(){
  const montiert = new Set(Object.values(AKTUELL).map(s => s.rolleId).filter(Boolean));
  return ROLLEN.filter(r => !montiert.has(r.id));
}

/* Ansätze aus FISCHE, die dieses Setup verwenden */
export function ansaetzeFuer(keys){
  const ks = new Set(keys);
  const out = [];
  FISCHE.forEach(f => (f.ansaetze || []).forEach(a => { if(ks.has(a.setup)) out.push({ fisch: f, ansatz: a }); }));
  return out;
}

/* Fänge einem Setup zuordnen: über Fischart + Berater-Methode.
   Fänge ohne Methode oder mit eigener Methode lassen sich nicht zuordnen. */
export function faengeFuer(keys, catches){
  const ks = new Set(keys);
  const passend = new Set();
  FISCHE.forEach(f => (f.ansaetze || []).forEach(a => { if(ks.has(a.setup)) passend.add(f.id + "::" + a.methode); }));
  return catches.filter(c => passend.has((c.fischId || "") + "::" + (c.methode || "")));
}

/* ---------- Rute + Rolle bewerten ----------
   Dieselben Faustregeln wie in der Werkstatt der bisherigen App
   (bewerteKombo in app.js), damit beide dasselbe Urteil fällen. */
function wgZuGroesse(wgMax){
  if(wgMax <= 6)  return [1000, 2500];
  if(wgMax <= 12) return [1000, 3000];
  if(wgMax <= 25) return [2000, 3500];
  if(wgMax <= 50) return [2500, 4000];
  if(wgMax <= 80) return [3000, 5000];
  return [3500, 6000];
}
export function bewerteKombo(rute, rolle){
  if(!rute || !rolle || !rute.wg || !rolle.groesse) return null;
  const gruende = [];
  let stufe = 0;
  let [min, max] = wgZuGroesse(rute.wg[1]);
  if(rute.laenge >= 3.6){ min += 500; max += 500; gruende.push("lange Rute braucht Gegengewicht"); }
  else if(rute.laenge <= 2.0){ min = Math.max(500, min - 500); max -= 500; gruende.push("kurze Rute will eine leichte Rolle"); }
  const g = rolle.groesse;
  if(g < min){ const w = min - g; stufe = w > 1000 ? 2 : 1; gruende.unshift(`Rolle ${w > 1000 ? "deutlich " : ""}zu klein (passend ${min}–${max})`); }
  else if(g > max){ const w = g - max; stufe = w > 1000 ? 2 : 1; gruende.unshift(`Rolle ${w > 1000 ? "deutlich " : ""}zu groß (passend ${min}–${max})`); }
  else gruende.unshift(`Größe passt zu ${komma(rute.wg[0])}–${komma(rute.wg[1])} g`);
  const passiv = rute.kategorie === "ansitz" || rute.kategorie === "pose";
  if(rolle.freilauf && passiv) gruende.push("Freilauf passt zur Rute im Halter");
  else if(rolle.freilauf && !passiv){ stufe = Math.min(2, stufe + 1); gruende.push("Freilauf bringt beim aktiven Führen nichts"); }
  else if(!rolle.freilauf && passiv) gruende.push("ohne Freilauf: Bügel offen oder Schnurclip");
  const bew = (typeof KOMBO_BEWUSST !== "undefined" ? KOMBO_BEWUSST : []).find(k => k.ruten.includes(rute.id) && k.rollen.includes(rolle.id));
  if(bew && stufe > 0){
    gruende.unshift("Bewusst so gewählt: " + bew.text);
    for(let k = gruende.length - 1; k > 0; k--) if(/^Freilauf bringt/.test(gruende[k])) gruende.splice(k, 1);
    stufe = 0;
  }
  return { stufe, urteil: ["passt", "geht", "passt nicht"][stufe], gruende };
}

/* Wer trägt diese Rolle gerade? */
export function rolleMontiertAuf(rolleId){
  const s = Object.values(AKTUELL).find(x => x.rolleId === rolleId);
  return s ? s : null;
}

/* Wurfgewicht auf gleichmäßiger Skala ab 0 g: Balkenlänge = echte Spanne in Gramm.
   Je Gruppe (Raubfisch, Forelle …) eine eigene Skala bis zur schwersten Rute,
   sonst wären die Balken der leichten Forellenruten kaum zu sehen. */
const WG_STUFEN = [5, 10, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 250, 300, 400, 500];
export function wgSkala(setups, kategorie){
  const max = Math.max(0, ...setups.filter(s => s.kategorie === kategorie && s.wg).map(s => +s.wg[1] || 0));
  return WG_STUFEN.find(x => x >= max) || max;
}
export function wgPos(v, max){ return Math.max(0, Math.min(100, v / max * 100)); }
