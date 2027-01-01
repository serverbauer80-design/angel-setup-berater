/* ============================================================
   Biss-Auswertung (Fangbuch, Reiter „Bisse“)
   Liest die Ereignisse der Live-Ausflüge: Fehlbisse und Fänge je Köder
   und je Setup. Quote = Fehlbisse / (Fehlbisse + Fänge). Der Knopf
   „Biss“ sagt nicht, wie es ausging, und zählt deshalb nicht mit.
   Seit Version neu-70 merkt sich jedes Ereignis Köder (k) und Setup (s);
   ältere werden aus den Wechsel-Einträgen davor abgeleitet.
   ============================================================ */
import { alleFaenge } from "./fangbuch.js";
import { ausfluege } from "./tagebuch.js";
import { alleSetups } from "./setups.js";
import { meineKoeder } from "./koeder.js";
import { ART, hakengroesse } from "./koederwissen.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const norm = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
const MIN = 4;                       // ab so vielen Fehlbissen + Fängen wird bewertet
const VIELE = .6, MITTEL = .35;      // Faustwerte für die Einstufung
const setupName = s => s.titel + (s.zusatz ? " (" + s.zusatz + ")" : "");

/* Ereignisse eines Ausflugs mit Köder und Setup */
function mitKontext(a, setups){
  const er = a.ereignisse || [];
  let k = er.some(e => e.typ === "koeder") ? "" : String(a.koeder || "");
  let s = er.some(e => e.typ === "setup") ? "" : a.setup || "";
  return er.map(e => {
    if(e.typ === "koeder") k = e.text;
    if(e.typ === "setup"){ const t = setups.find(x => setupName(x) === e.text); s = t ? t.key : ""; }
    return { ...e, k: e.k !== undefined ? e.k : k, s: e.s !== undefined ? e.s : s };
  });
}

export function bissBilanz(){
  const setups = alleSetups();
  const live = ausfluege().filter(a => a.live && Array.isArray(a.ereignisse));
  const ids = new Set(live.map(a => a.id));
  const koeder = new Map(), proSetup = new Map();
  const sum = { ausfluege: live.length, biss: 0, fehl: 0, fang: 0 };
  const zaehle = (m, key, name, was) => { if(!key) return; if(!m.has(key)) m.set(key, { key, name, biss: 0, fehl: 0, fang: 0 }); m.get(key)[was]++; };
  const nimm = (k, s, was) => {
    sum[was]++;
    zaehle(koeder, norm(k), String(k || "").trim(), was);
    const st = setups.find(x => x.key === s);
    if(st) zaehle(proSetup, s, setupName(st), was);
  };
  live.forEach(a => mitKontext(a, setups).forEach(e => { if(e.typ === "biss") nimm(e.k, e.s, "biss"); if(e.typ === "fehlbiss") nimm(e.k, e.s, "fehl"); }));
  alleFaenge().filter(c => c.ausflugId && ids.has(c.ausflugId)).forEach(c => nimm(c.koeder, c.setup, "fang"));
  const fertig = m => [...m.values()].filter(x => x.fehl + x.fang).map(x => ({ ...x, n: x.fehl + x.fang, quote: x.fehl / (x.fehl + x.fang) }))
    .sort((a, b) => (b.n >= MIN) - (a.n >= MIN) || b.quote - a.quote || b.n - a.n);
  return { sum, koeder: fertig(koeder), setups: fertig(proSetup) };
}

/* ---------- Was hilft? ---------- */
function koederTyp(name){
  const n = norm(name), k = meineKoeder().find(x => norm(x.name) === n);
  const cm = /(\d+(?:[.,]\d+)?)\s*cm/.exec(n);
  const l = k && k.l ? +k.l : cm ? parseFloat(cm[1].replace(",", ".")) : null;
  if(k && ART[k.art]) return { typ: ART[k.art].gummi ? "gummi" : "kunst", l };
  if(/gummi|shad|twister|pintail|creature|krebs|no.?action/.test(n)) return { typ: "gummi", l };
  if(/wobbler|spoon|blinker|spinner|jerk|popper|chatter|pilker|swimbait/.test(n)) return { typ: "kunst", l };
  if(/wurm|würm|made|mais|teig|köderfisch|köfi|krabbe|garnele|boilie|brot|pellet|bienenmade/.test(n)) return { typ: "natur", l };
  return { typ: "", l };
}
export function tippsKoeder(name){
  const { typ, l } = koederTyp(name);
  if(typ === "gummi") return [
    l ? `Haken prüfen: Zu ${String(l).replace(".", ",")} cm passt etwa Größe ${hakengroesse(l)}.` : "Haken prüfen: Die Spitze sollte etwa in der Mitte des Köders austreten.",
    l && l >= 12 ? "Einen Zusatzdrilling (Stinger) im hinteren Drittel montieren, wenn er am Gewässer erlaubt ist." : "Eine Nummer kleineren Köder probieren. Oft packen die Fische nur den Schwanz.",
    "Beim Absinken die Schnur straff halten und sofort anschlagen."];
  if(typ === "kunst") return [
    "Hakenspitzen am Daumennagel prüfen: Rutscht die Spitze ab, schärfen oder tauschen.",
    "Erst anschlagen, wenn du das Gewicht des Fisches spürst, und gleichmäßig weiterkurbeln.",
    "Langsamer führen oder kleineren Köder nehmen."];
  if(typ === "natur") return [
    "Kleineren Köder oder kleineren Haken nehmen, damit der Fisch beides ganz aufnimmt.",
    "Die Hakenspitze muss frei herausschauen.",
    "Widerstand verringern: feinere Pose, leichteres Blei oder freie Schnur."];
  return ["Hakenspitze prüfen und eine Nummer kleineren Köder probieren.", "Schnur straff halten, damit der Anschlag ankommt."];
}
function tippSetup(key){
  const s = alleSetups().find(x => x.key === key);
  if(!s) return "";
  const akt = s.rute && s.rute.aktion;
  if(s.art === "mono" || s.art === "fc") return "Diese Schnur dehnt sich: auf Entfernung lose Schnur aufnehmen und kräftiger anschlagen.";
  if(s.art === "geflecht" && akt === "schnell") return "Straffe Rute und Schnur ohne Dehnung: Bremse etwas weicher stellen und nicht zu hart anschlagen.";
  if(akt === "parabolisch") return "Die weiche Rute dämpft den Anschlag: lose Schnur aufnehmen und die Rute weiter durchziehen.";
  return "Bremse und Hakenschärfe prüfen und die Schnur beim Anschlag straff halten.";
}

/* Live-Modus: ab drei Fehlbissen mit demselben Köder ohne Fang dazwischen */
export function liveBissTipp(l, faenge){
  let n = 0, seit = "";
  l.ereignisse.forEach(e => { if(e.typ === "koeder"){ n = 0; seit = e.z; } if(e.typ === "fehlbiss"){ if(!n) seit = e.z; n++; } });
  if(n < 3 || faenge.some(c => (c.uhrzeit || "") >= seit)) return "";
  const t = tippsKoeder(l.koeder);
  return `<p class="bi-live"><b>${n} Fehlbisse in Folge.</b> ${esc(t[0])} ${esc(t[1])}</p>`;
}

/* ---------- Seite ---------- */
const prozent = q => Math.round(q * 100) + " %";
function zeile(x, name, tipps){
  const sicher = x.n >= MIN;
  const [f, t] = !sicher ? ["", "noch zu wenig Daten"] : x.quote >= VIELE ? ["r", "viele Fehlbisse"] : x.quote >= MITTEL ? ["y", "einige Fehlbisse"] : ["g", "Bisse sitzen"];
  return `<li class="bi-zeile"><div class="bi-kopf"><b>${name}</b><span class="pill ${f === "r" ? "zustand-verkauf" : f === "y" ? "warn" : f === "g" ? "frei" : ""}">${t}</span></div>
    <div class="bi-balken" role="img" aria-label="${x.fehl} Fehlbisse, ${x.fang} Fänge"><span class="fehl" style="flex:${x.fehl}"></span><span class="fang" style="flex:${x.fang}"></span></div>
    <small>${x.fehl} ${x.fehl === 1 ? "Fehlbiss" : "Fehlbisse"} · ${x.fang} ${x.fang === 1 ? "Fang" : "Fänge"}${sicher ? ` · ${prozent(x.quote)} verloren` : ""}</small>
    ${sicher && x.quote >= MITTEL ? `<div class="bi-tipps"><b>Das kannst du ändern</b><ul>${tipps.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}</li>`;
}
export function bisseHTML(){
  const b = bissBilanz();
  const erklaerung = `<p class="hinweis-klein">Tippe im Live-Modus auf „Fehlbiss“, wenn du angeschlagen hast und kein Fisch hing, und auf „Fang!“, wenn er hing. „Biss“ ist für Zupfer ohne Anschlag und zählt hier nicht in die Quote.</p>`;
  if(!(b.sum.fehl + b.sum.fang)) return `<p class="leer">Noch keine Bisse aus dem Live-Modus. Starte ihn beim nächsten Angeln unter „Heute“ – danach siehst du hier, bei welchem Köder und Setup du Fische verlierst.</p>${erklaerung}`;
  const ges = b.sum.fehl + b.sum.fang;
  const top = b.koeder.filter(x => x.n >= MIN);
  const beste = top.length > 1 ? top.reduce((a, x) => x.quote < a.quote ? x : a) : null;
  return `<section class="fb-stat"><h3>Aus ${b.sum.ausfluege} ${b.sum.ausfluege === 1 ? "Live-Ausflug" : "Live-Ausflügen"}</h3>
      <div class="live-zahlen"><div><b>${b.sum.fehl}</b><span>Fehlbisse</span></div><div><b>${b.sum.fang}</b><span>Fänge</span></div><div><b>${ges >= MIN ? prozent(b.sum.fehl / ges) : "–"}</b><span>verloren</span></div></div>
      ${b.sum.biss ? `<p class="hinweis-klein">Dazu ${b.sum.biss} ${b.sum.biss === 1 ? "Biss" : "Bisse"} ohne Anschlag.</p>` : ""}
      ${beste && beste.quote < top[0].quote ? `<p>Am besten hängen die Fische bei dir an <b>${esc(beste.name)}</b>.</p>` : ""}${erklaerung}</section>
    ${b.koeder.length ? `<section class="fb-stat"><h3>Nach Köder</h3><ul class="bi-liste">${b.koeder.slice(0, 10).map(x => zeile(x, esc(x.name), tippsKoeder(x.name))).join("")}</ul></section>` : ""}
    ${b.setups.length ? `<section class="fb-stat"><h3>Nach Setup</h3><ul class="bi-liste">${b.setups.slice(0, 10).map(x => zeile(x, `<a href="#rutenwand/${esc(x.key)}">${esc(x.name)}</a>`, [tippSetup(x.key)])).join("")}</ul></section>` : ""}
    <p class="hinweis-klein">Bewertet wird ab ${MIN} Fehlbissen und Fängen zusammen. Die Tipps sind Faustregeln. Ändere immer nur eine Sache, dann siehst du, was geholfen hat.</p>`;
}
