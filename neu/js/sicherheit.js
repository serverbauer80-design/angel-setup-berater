/* ============================================================
   Sicherheit am Wasser
   1. Warnung vor Gewitter und starken Böen (Open-Meteo, Wettercode
      95–99 und Böen je Stunde) auf „Heute“ und im Live-Modus. Im
      Live-Modus wird alle zehn Minuten nachgesehen, solange die App
      offen ist. Eine Vorhersage ersetzt keine amtliche Warnung.
   2. Notfallkarte #wissen/notfall: 112, Standort zum Vorlesen,
      Erste Hilfe. Alles außer dem Standort steht im Code, geht also
      auch ohne Netz.
   Erste-Hilfe-Angaben abgeglichen am 1.1.2027 mit ADAC, VDE,
   Apotheken Umschau, MSD Manual und gesundheit.gv.at. Wo sich
   Quellen widersprechen, steht hier die vorsichtigere Variante.
   ============================================================ */
import { ladeWetter, orteListe, tagISO } from "./lage.js";
import { lese } from "./store.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const BOEN_GELB = 50, BOEN_ROT = 65;   // km/h: DWD-Stufen Windböen und Sturmböen
const LIVE_STUNDEN = 4;
const TAKT = 10 * 60 * 1000;

/* ---------- Warnung ---------- */
const stundeISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 13);

/* Gefahren in einem Zeitraum (Stunden als „JJJJ-MM-TTThh“, beide Enden eingeschlossen) */
export function gefahren(w, von, bis){
  const h = w && w.hourly;
  if(!h || !h.time) return null;
  const g = { gewitter: null, boen: 0, boenUm: "" };
  h.time.forEach((t, i) => {
    const s = t.slice(0, 13);
    if(s < von || s > bis) return;
    const code = h.weather_code ? h.weather_code[i] : null;
    if(code >= 95){ if(!g.gewitter) g.gewitter = { von: s, bis: s }; else g.gewitter.bis = s; }
    const b = h.wind_gusts_10m ? h.wind_gusts_10m[i] : null;
    if(b != null && b > g.boen){ g.boen = b; g.boenUm = s; }
  });
  return g;
}
const uhr = s => +s.slice(11, 13) + " Uhr";
const endeUhr = s => (+s.slice(11, 13) + 1) + " Uhr";

function hinweise(g, kueste){
  if(!g) return [];
  const out = [];
  if(g.gewitter) out.push({ stufe: "rot", titel: `Gewitter möglich von ${uhr(g.gewitter.von)} bis ${endeUhr(g.gewitter.bis)}`,
    text: "Beim ersten Donner Rute ablegen, weg vom Wasser und ins Auto oder in ein festes Gebäude. Erst weiterangeln, wenn 30 Minuten kein Donner zu hören war." });
  if(g.boen >= BOEN_ROT) out.push({ stufe: "rot", titel: `Sturmböen bis ${Math.round(g.boen)} km/h gegen ${uhr(g.boenUm)}`,
    text: kueste ? "Nicht waten und nicht auf Molen oder Steinschüttungen gehen. Besser an einem anderen Tag angeln." : "Nicht unter Bäumen stehen, Äste können abbrechen. Besser an einem anderen Tag angeln." });
  else if(g.boen >= BOEN_GELB) out.push({ stufe: "gelb", titel: `Starke Böen bis ${Math.round(g.boen)} km/h gegen ${uhr(g.boenUm)}`,
    text: kueste ? "Nicht waten und Abstand zu Molenkanten halten." : "Abstand zu alten Bäumen halten, Schirm und Ruten sichern." });
  return out;
}
const warnKarte = h => `<div class="si-warn ${h.stufe}" role="${h.stufe === "rot" ? "alert" : "status"}"><b>${esc(h.titel)}</b><span>${esc(h.text)}</span></div>`;

/* für „Heute“: heute ab jetzt, sonst der ganze Tag */
export function warnungTagHTML(w, tag, ort){
  const iso = tagISO(tag);
  const l = hinweise(gefahren(w, tag === 0 ? stundeISO(new Date()) : iso + "T00", iso + "T23"), ort.kueste);
  if(!l.length) return "";
  return l.map(warnKarte).join("") + `<p class="hinweis-klein">Vorhersage von Open-Meteo. Amtliche Warnungen: <a href="https://www.dwd.de/warnungen" target="_blank" rel="noopener">Deutscher Wetterdienst</a>.</p>`;
}

/* für den Live-Modus: die nächsten Stunden, aus dem Wetter-Speicher */
function liveHinweise(l){
  const c = (lese("neu_wetter_cache_v1", {}) || {})[l.ortId];
  if(!c) return { l: [], stand: null };
  const ort = orteListe().find(o => o.id === l.ortId) || {};
  const jetzt = new Date();
  return { l: hinweise(gefahren(c.data, stundeISO(jetzt), stundeISO(new Date(jetzt.getTime() + LIVE_STUNDEN * 3600000))), ort.kueste), stand: c.t };
}
export function liveWarnungHTML(l){
  const h = liveHinweise(l);
  const alt = !h.stand || Date.now() - h.stand > 2 * 3600000;
  return h.l.map(warnKarte).join("") + (alt ? `<p class="hinweis-klein">${h.stand ? "Die Vorhersage ist älter als zwei Stunden" : "Für diesen Ort ist keine Vorhersage geladen"} – achte selbst auf Wolken und Donner.</p>` : "");
}

/* Wächter: nur aktiv, solange der Live-Modus läuft und die App offen ist */
export function starteWaechter({ live, toast }){
  let gemeldet = "";
  const pruefe = async () => {
    const l = live();
    if(!l){ gemeldet = ""; return; }
    const ort = orteListe().find(o => o.id === l.ortId);
    if(ort){ try { await ladeWetter(ort); } catch(e){} }
    const akt = live(); if(!akt) return;
    const platz = document.getElementById("live-warnung");
    if(platz) platz.innerHTML = liveWarnungHTML(akt);
    const rot = liveHinweise(akt).l.filter(x => x.stufe === "rot");
    const art = akt.id + rot.map(x => x.titel.split(" ")[0]).join("+");
    if(rot.length && art !== gemeldet) toast("Achtung: " + rot[0].titel);
    gemeldet = rot.length ? art : "";
  };
  setInterval(pruefe, TAKT);
  document.addEventListener("visibilitychange", () => { if(!document.hidden) pruefe(); });
  pruefe();
  return pruefe;
}

/* ---------- Notfallkarte ---------- */
export const notfallKnopfHTML = () => `<a class="knopf si-knopf" href="#wissen/notfall">Notfall</a>`;

const HILFE = [
  { id: "atmung", titel: "Bewusstlos, keine normale Atmung", sofort: true,
    schritte: ["Laut ansprechen und an den Schultern schütteln. Atmung prüfen, höchstens 10 Sekunden. Schnappatmung zählt als keine Atmung.",
      "112 anrufen und das Telefon auf Lautsprecher stellen. Die Leitstelle leitet dich an.",
      "Mitte des Brustkorbs 5–6 cm tief drücken, 100- bis 120-mal pro Minute, dazwischen ganz entlasten.",
      "Wenn du es kannst: nach 30-mal Drücken 2-mal beatmen. Sonst ohne Pause weiterdrücken.",
      "Weitermachen, bis der Rettungsdienst übernimmt."],
    achtung: "Aus dem Wasser gerettet und keine normale Atmung: Wenn du beatmen kannst, mit 5 Beatmungen beginnen, dann 30-mal drücken und 2-mal beatmen im Wechsel." },
  { id: "wasser", titel: "Jemand ist ins Wasser gefallen", sofort: true,
    schritte: ["112 anrufen oder jemanden damit beauftragen.",
      "Nicht hinterherspringen. Etwas Schwimmendes zuwerfen oder Kescherstange, Ast oder Seil reichen. Dabei selbst hinlegen und festhalten.",
      "Die Person im Auge behalten und die Stelle merken.",
      "An Land Atmung prüfen. Atmet sie normal, aber ist bewusstlos: stabile Seitenlage.",
      "Nasse Kleidung vorsichtig aus, zudecken und vor Wind schützen."],
    achtung: "Du selbst bist gefallen: Ruhe bewahren, Gesicht über Wasser halten, um Hilfe rufen, zur flachsten Uferstelle." },
  { id: "kalt", titel: "Unterkühlung",
    schritte: ["Starkes Zittern, Verwirrung oder Schläfrigkeit: 112 anrufen.",
      "An einen warmen, windstillen Ort bringen und so wenig wie möglich bewegen.",
      "Nasse Kleidung vorsichtig gegen trockene tauschen, in Decken oder Rettungsdecke hüllen, auch den Kopf.",
      "Nur wenn die Person wach ist und sicher schlucken kann: warme, süße Getränke ohne Alkohol."],
    achtung: "Arme und Beine nicht reiben. Kein heißes Bad, keine Wärmflasche und kein Alkohol." },
  { id: "haken", titel: "Haken in der Haut",
    schritte: ["Schnur durchschneiden, damit kein Zug auf den Haken kommt. Hat der Köder weitere Haken, diese abdecken.",
      "Steckt der Widerhaken in der Haut: Haken stecken lassen, nicht ziehen und nicht drehen.",
      "Stelle locker abdecken und ruhig halten.",
      "Zum Arzt oder in die Notaufnahme, dort auch den Tetanusschutz prüfen lassen."],
    achtung: "Haken im oder am Auge: nicht berühren, 112 anrufen. Auch bei Hals, Gesicht, Gelenk oder starker Blutung nichts selbst versuchen." },
  { id: "blutung", titel: "Starke Blutung",
    schritte: ["Mit einem sauberen Tuch fest auf die Wunde drücken, am besten mit Handschuhen.",
      "112 anrufen.", "Druckverband anlegen. Blutet es durch, weiter fest drücken.", "Hinlegen und zudecken."],
    achtung: "Steckt etwas in der Wunde, zum Beispiel ein Messer: nicht herausziehen, sondern daneben drücken." },
  { id: "blitz", titel: "Gewitter und Blitzschlag",
    schritte: ["Rute ablegen, Ufer und Boot verlassen.",
      "Ins Auto oder in ein festes Gebäude. Mindestens 10 m Abstand zu Bäumen und 3 m zu Zäunen, Masten und anderen Personen.",
      "Kein Schutz da: in einer Senke hinhocken, Füße dicht zusammen, Arme um die Beine.",
      "30 Minuten nach dem letzten Donner warten.",
      "Nach einem Blitzschlag immer 112 anrufen, auch wenn die Person unverletzt wirkt. Atmung prüfen."],
    achtung: "Liegen weniger als 30 Sekunden zwischen Blitz und Donner, ist das Gewitter gefährlich nah." },
  { id: "petermann", titel: "Stich vom Petermännchen (Küste)",
    schritte: ["Sichtbaren Stachel vorsichtig entfernen.",
      "Stelle in warmes Wasser halten, so warm wie gut erträglich und höchstens 45 °C. Vorher mit der gesunden Hand prüfen, damit du dich nicht verbrühst.",
      "Zum Arzt gehen."],
    achtung: "Atemnot, Schwindel, Herzrasen oder Schwellung im Gesicht: 112 anrufen." }
];

let ortung = { status: "aus" };
const grad = (v, plus, minus) => { const a = Math.abs(v), g = Math.floor(a); return `${g}° ${((a - g) * 60).toFixed(3).replace(".", ",")}′ ${v >= 0 ? plus : minus}`; };
const dez = v => v.toFixed(5).replace(".", ",");

function gewaehlterOrt(){
  const live = lese("neu_live_v1", null), heute = lese("neu_heute_v1", {}) || {};
  return orteListe().find(o => o.id === ((live && live.ortId) || heute.ort)) || null;
}
function standortInhalt(){
  const o = gewaehlterOrt();
  const ersatz = o ? `<p class="hinweis-klein">In der App gewählt: <b>${esc(o.name)}</b>, ungefähr ${dez(o.lat)} / ${dez(o.lng)}. Das ist nicht dein gemessener Standort.</p>` : "";
  if(ortung.status === "laeuft") return `<p>Standort wird gemessen …</p>${ersatz}`;
  if(ortung.status === "fehler") return `<p class="si-fehler">${esc(ortung.text)}</p>${ersatz}<button type="button" class="knopf" data-si-ort>Noch einmal messen</button>`;
  if(ortung.status === "da") return `<dl class="si-koord"><div><dt>Nord</dt><dd>${dez(ortung.lat)}</dd></div><div><dt>Ost</dt><dd>${dez(ortung.lng)}</dd></div></dl>
    <p class="hinweis-klein">In Grad und Minuten: ${grad(ortung.lat, "N", "S")}, ${grad(ortung.lng, "O", "W")}</p>
    <p class="hinweis-klein">Gemessen um ${new Date(ortung.t).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })} Uhr, auf etwa ${Math.round(ortung.genau)} m genau.</p>
    <div class="akt-zeile"><button type="button" class="knopf" data-si-kopieren>Kopieren</button><button type="button" class="knopf leise" data-si-ort>Neu messen</button>
    <a class="knopf leise" href="https://www.openstreetmap.org/?mlat=${ortung.lat}&mlon=${ortung.lng}#map=17/${ortung.lat}/${ortung.lng}" target="_blank" rel="noopener">Auf der Karte</a></div>`;
  return `${ersatz}<button type="button" class="knopf" data-si-ort>Standort messen</button>`;
}
function zeigeStandort(){ const e = document.getElementById("si-standort"); if(e) e.innerHTML = standortInhalt(); }

export function standortMessen(){
  if(!navigator.geolocation){ ortung = { status: "fehler", text: "Dieser Browser kann den Standort nicht messen." }; zeigeStandort(); return; }
  ortung = { status: "laeuft" }; zeigeStandort();
  navigator.geolocation.getCurrentPosition(
    p => { ortung = { status: "da", lat: p.coords.latitude, lng: p.coords.longitude, genau: p.coords.accuracy, t: p.timestamp || Date.now() }; zeigeStandort(); },
    e => { ortung = { status: "fehler", text: e.code === 1 ? "Der Standort ist für diese App nicht freigegeben." : "Der Standort konnte nicht gemessen werden." }; zeigeStandort(); },
    { enableHighAccuracy: true, timeout: 20000, maximumAge: 30000 });
}

export function notfallHTML(){
  return `<section class="wissen si">
    <a class="zurueck sichtbar" href="#wissen">‹ Wissen</a>
    <h2>Notfall am Wasser</h2>
    <a class="knopf si-112" href="tel:112">112 anrufen</a>
    <p class="hinweis-klein">Gilt auch in Dänemark, kostenlos und ohne Vorwahl.</p>
    <div class="w-box"><h3>Dein Standort zum Vorlesen</h3><div id="si-standort" class="si-standort" aria-live="polite">${standortInhalt()}</div></div>
    <div class="w-box"><h3>Das fragt die Leitstelle</h3><ul>
      <li><b>Wo</b> ist es? Gewässer, nächster Ort, Zufahrt und die Koordinaten oben.</li>
      <li><b>Was</b> ist passiert?</li><li><b>Wie viele</b> Verletzte, welche Verletzungen?</li>
      <li><b>Nicht auflegen</b>, bis die Leitstelle das Gespräch beendet.</li></ul></div>
    <h3 class="w-zwischen">Erste Hilfe</h3>
    <div class="si-liste">${HILFE.map(h => `<details class="si-hilfe${h.sofort ? " sofort" : ""}"><summary>${esc(h.titel)}</summary>
      <ol class="w-schritte">${h.schritte.map(s => `<li>${esc(s)}</li>`).join("")}</ol><p class="si-achtung">${esc(h.achtung)}</p></details>`).join("")}</div>
    <div class="w-box"><h3>Weitere Nummern</h3><ul>
      <li><a href="tel:116117">116 117</a> – ärztlicher Bereitschaftsdienst in Deutschland, wenn es nicht lebensbedrohlich ist</li>
      <li><a href="tel:+49421536870">0421 53687-0</a> – Seenotleitung Bremen bei Notfällen auf See</li></ul></div>
    <p class="hinweis-klein">Merkhilfe, kein Ersatz für einen Erste-Hilfe-Kurs. Im Zweifel 112 anrufen und der Leitstelle folgen.</p>
  </section>`;
}
export function notfallKarteHTML(){
  return `<div class="w-gruppe"><h3>Sicherheit <span>auch ohne Netz</span></h3><div class="w-karten"><a class="w-karte si-karte" href="#wissen/notfall"><b>Notfall am Wasser</b><span>112, Standort zum Vorlesen und Erste Hilfe bei Haken, Unterkühlung, Sturz ins Wasser und Gewitter.</span></a></div></div>`;
}
/* Beim Öffnen der Karte gleich messen – im Notfall zählt jeder Griff */
export function notfallNachladen(){ if(ortung.status !== "laeuft" && !(ortung.status === "da" && Date.now() - ortung.t < 60000)) standortMessen(); }

export function sicherheitKlick(e, toast){
  if(e.target.closest("[data-si-ort]")){ standortMessen(); return true; }
  if(e.target.closest("[data-si-kopieren]")){
    const t = `${ortung.lat.toFixed(5)}, ${ortung.lng.toFixed(5)}`;
    if(navigator.clipboard) navigator.clipboard.writeText(t).then(() => toast("Standort kopiert"), () => toast("Kopieren nicht möglich – bitte vorlesen"));
    else toast("Kopieren nicht möglich – bitte vorlesen");
    return true;
  }
  return false;
}
