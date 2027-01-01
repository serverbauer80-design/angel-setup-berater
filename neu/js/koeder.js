/* ============================================================
   Köder: Berater · Meine Köder · Rigs (eigener Bereich #koeder)
   Der Berater braucht nichts Erfasstes: Art, Länge und Gewicht ergeben
   die Anforderung, ../berater.js bewertet damit deine AKTUELLEN Kombis.
   „Meine Köder“: Startliste aus koederwissen.js, darüber deine
   Änderungen in extras.koeder { id: {…} | {weg:true} } (mit Cloud).
   Fotos liegen im selben Speicher wie die Boxfotos (nur dieses Gerät).
   ============================================================ */
import { extras, extrasSetzen, lese, schreibe } from "./store.js";
import { komma, heuteISO } from "./setups.js";
import { ARTEN, ART, GEWAESSER, RIGS, RIG, STARTKOEDER, kopfgewicht, bleiFuer, hakengroesse, zielfische, rigsFuer } from "./koederwissen.js";
import { rechtFuer, TOPMONATE } from "./lage.js";
import { schaubildSVG } from "./schaubild.js";
import { knotenLinks } from "./knoten.js";
import { box, kleinteileFotosLaden, fotoLoeschen } from "./kleinteile.js";
import { blatt, feld, auswahl } from "./edit.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const zahl = v => { const n = parseFloat(String(v ?? "").replace(",", ".").trim()); return n > 0 ? n : null; };
const rund = v => v < 10 ? Math.round(v * 2) / 2 : Math.round(v);
const spanne = ([a, b]) => rund(a) === rund(b) ? `${komma(rund(a))} g` : `${komma(rund(a))}–${komma(rund(b))} g`;

/* Welche Bilder gibt es zu einem Rig? (neu/bilder/rigs, auch in sw.js eintragen) */
const BILDER = {
  dropshot: { montage: ["dropshot-montage"], fuehrung: ["dropshot-fuehrung"] },
  freerig: { montage: ["freerig-montage"], fuehrung: ["freerig-anheben", "freerig-absinken"] },
  cheburashka: { montage: ["cheburashka-montage"], fuehrung: ["cheburashka-fuehrung"] },
  carolina: { montage: ["carolina-montage"], fuehrung: ["carolina-fuehrung"] }
};

/* ---------- Zustand ---------- */
const KEY = "neu_koeder_ansicht_v1";
const kst = { tab: "berater", art: "shad", l: 10, g: null, gw: "kanal", ...(lese(KEY, {}) || {}), rig: null, offen: null, suche: "" };
if(!ART[kst.art]) kst.art = "shad";
const merke = () => schreibe(KEY, { tab: kst.tab, art: kst.art, l: kst.l, g: kst.g, gw: kst.gw });
export function rigOeffnen(id){ if(RIG[id]){ kst.tab = "rigs"; kst.rig = id; } }

/* ---------- Anforderung an die Rute ---------- */
/* Hartköder ohne Gewichtsangabe grob aus der Länge schätzen; sonst typisches Gewicht */
const HART = { wobbler: l => .014 * l ** 3, swimbait: l => .0085 * l ** 3, jerk: l => l < 10 ? .05 * l ** 3 : .03 * l ** 3, popper: l => .04 * l ** 3 };
const TYPISCH = { chatter: 14, spinner: 7, blinker: 18, spintail: 14, spoon: 2.5 };
export function gewichte(artId, l, g, gw, rig){
  const a = ART[artId];
  if(a.gummi){
    const laenge = l || 10, eigen = g || a.dichte * laenge ** 3;
    const kopf = rig ? bleiFuer(rig, laenge, gw) : kopfgewicht(laenge, gw);
    return { kopf, eigen, gesamt: [eigen + kopf[0], eigen + kopf[1]], geschaetzt: !g };
  }
  const eigen = g || (HART[artId] && l ? HART[artId](l) : TYPISCH[artId] || HART[artId](10));
  const dazu = a.anhaenger || [0, 0];
  return { eigen, gesamt: [eigen + dazu[0], eigen + dazu[1]], geschaetzt: !g };
}
/* fürs Sortieren: Hecht braucht kräftige Schnur, kleine Köder feine */
function anforderung(artId, l, gew, fische){
  const a = ART[artId], b = gew.gesamt[1];
  if(a.forelle) return { koeder: { alle: gew.gesamt.map(rund) }, schnur: { geflecht: [2, 7], mono: [1.5, 4], fc: [1.5, 4] }, laenge: a.rute.laenge, aktion: a.rute.aktion, freilauf: "nein", kat: ["forelle"] };
  const mefo = fische[0] === "meerforelle";
  const kg = fische[0] === "hecht" ? (b > 35 ? [12, 30] : [8, 18]) : b < 12 ? [3.5, 9] : [5, 14];
  return { koeder: { alle: gew.gesamt.map(rund) }, schnur: mefo ? { geflecht: [6, 14], mono: [4, 8] } : { geflecht: kg }, laenge: a.rute.laenge, aktion: a.rute.aktion, freilauf: "nein", kat: ["raubfisch"], spezial: a.gummi && b > 11 ? /shad|gummi/i : null };
}
export function ruten(artId, l, g, gw, rig){
  const gew = gewichte(artId, l, g, gw, rig), fische = zielfische(artId, l || (ART[artId].gummi ? 10 : 0));
  return { gew, fische, liste: BERATER.ranglisteFrei(anforderung(artId, l, gew, fische)) };
}

/* ---------- Bausteine ---------- */
const nameVon = s => esc(String(s.name || "").replace(/\s*\([^)]*\)\s*$/, "").replace(/ · [\d,]+ m$/, ""));
function setupsHTML(liste){
  const gut = liste.filter(x => x.stufe === 0), gelb = liste.filter(x => x.stufe === 1);
  const zeigen = [...gut.slice(0, 3), ...gelb.slice(0, gut.length ? Math.max(0, 2 - gut.length) : 2)];
  if(!zeigen.length) return `<p class="kd-keine"><b>Keine deiner Kombis passt.</b> Meist ist der Köder dann zu schwer oder zu leicht für deine Ruten. Prüfe Gewicht und Gewässer.</p>`;
  return `<ul class="kd-ruten">${zeigen.map((x, i) => {
    const r = RUTEN.find(y => y.id === x.setup.ruteId), wg = r && r.wg ? `WG ${komma(r.wg[0])}–${komma(r.wg[1])} g` : "";
    return `<li class="${i ? "" : "erste"}"><button type="button" data-kd-setup="${x.setup.key}">
      <span class="amp ${x.stufe ? "y" : "g"}"></span><span><b>${nameVon(x.setup)}</b>
      <small>${esc([i ? "" : (x.stufe ? "geht, mit Abstrichen" : "beste Wahl"), r && r.laenge ? komma(Number(r.laenge).toFixed(2)) + " m" : "", wg].filter(Boolean).join(" · "))}</small>
      ${x.gruende.length ? `<small class="kd-aber">${esc(x.gruende[0].replace(/([\d,]+)–\1 g/, "$1 g"))}</small>` : ""}</span><span aria-hidden="true">›</span></button></li>`;
  }).join("")}</ul>`;
}
function fischeHTML(ids){
  const iso = heuteISO(), mon = +iso.slice(5, 7);
  return `<ul class="kd-fische">${ids.map(id => {
    const f = FISCHE.find(x => x.id === id); if(!f) return "";
    const s = rechtFuer(id, mon, iso).status, top = (TOPMONATE[id] || []).includes(mon);
    const [kl, t] = s === "schonzeit" ? ["zustand-verkauf", "Schonzeit"] : s === "geschuetzt" ? ["zustand-verkauf", "geschützt"] : s === "achtung" ? ["warn", "Regeln prüfen"] : top ? ["frei", "Top-Monat"] : ["", "möglich"];
    return `<li><b>${esc(f.name)}</b><span class="pill ${kl}">${t}</span></li>`;
  }).join("")}</ul><p class="hinweis-klein">Stand heute für Schleswig-Holstein. Es zählt immer die Regel am Gewässer.</p>`;
}
const vorfachText = fische => fische[0] === "hecht" ? "Stahl oder Titan, 30–40 cm, mindestens 9 kg. Fluorocarbon in üblicher Stärke hält Hechtzähnen nicht stand."
  : fische[0] === "forelle" ? "Fluorocarbon 0,16–0,20 mm, 80–100 cm."
  : fische[0] === "meerforelle" ? "Fluorocarbon 0,28–0,30 mm, 1 m."
  : fische.includes("hecht") ? "Fluorocarbon 0,28–0,30 mm, 80–100 cm. Sind Hechte da: feines Stahl oder Titan."
  : "Fluorocarbon 0,22–0,28 mm, 80–100 cm. Sind Hechte da: feines Stahl oder Titan.";

/* Die komplette Empfehlung zu einem Köder */
function empfehlungHTML(artId, l, g, gw, tipp){
  const a = ART[artId], { gew, fische, liste } = ruten(artId, l, g, gw);
  const kalt = [11, 12, 1, 2, 3, 4].includes(+heuteISO().slice(5, 7));
  const rigs = a.gummi ? rigsFuer(artId, l) : [];
  const gwName = GEWAESSER.find(x => x[0] === gw)[1];
  const montage = a.gummi
    ? `<dl class="kd-werte"><div><dt>Kopf / Blei</dt><dd>${spanne(gew.kopf)} <small>${esc(gwName)}</small></dd></div>
        <div><dt>Haken</dt><dd>${hakengroesse(l || 10)}</dd></div>
        <div><dt>Wurfgewicht gesamt</dt><dd>${spanne(gew.gesamt)}</dd></div></dl>
       <p><b>Vorfach:</b> ${vorfachText(fische)}</p>
       ${rigs.length ? `<p class="kd-rigtitel">Passende Rigs, antippen für den Aufbau:</p><div class="kd-rigs">${rigs.map(r => `<button type="button" class="chip" data-kd-rig="${r.id}">${esc(r.name)}</button>`).join("")}</div>` : ""}`
    : `<dl class="kd-werte"><div><dt>Wurfgewicht</dt><dd>${spanne(gew.gesamt)}${gew.geschaetzt ? " <small>geschätzt</small>" : ""}</dd></div>
        <div><dt>Verbindung</dt><dd>${artId === "spinner" || artId === "blinker" ? "Wirbel mit Snap" : artId === "spoon" ? "kleiner Snap" : "Snap ohne Wirbel"}</dd></div></dl>
       <p><b>Vorfach:</b> ${vorfachText(fische)}</p>`;
  return `<div class="kd-erg">
    <div class="w-box"><h3>Deine Rute dafür</h3>${setupsHTML(liste)}</div>
    <div class="w-box"><h3>Montage</h3>${montage}</div>
    <div class="w-box"><h3>So führst du ihn</h3><ol>${a.fuehrung.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <p><b>${kalt ? "Jetzt, im kalten Wasser" : "Jetzt, im warmen Wasser"}:</b> ${esc(kalt ? a.kalt : a.warm)}</p>
      ${tipp ? `<p class="kd-tipp">${esc(tipp)}</p>` : ""}</div>
    <div class="w-box"><h3>Welche Fische?</h3>${fischeHTML(fische)}</div>
  </div>${a.gummi && gew.geschaetzt && !l ? `<p class="hinweis-klein">Ohne Länge gerechnet mit 10 cm.</p>` : ""}`;
}
const gwChips = () => `<div class="kd-gw" role="group" aria-label="Gewässer">${GEWAESSER.map(([k, n]) => `<button type="button" class="chip ${kst.gw === k ? "on" : ""}" data-kd-gw="${k}" aria-pressed="${kst.gw === k}">${n}</button>`).join("")}</div>`;

/* ---------- Berater ---------- */
function beraterHTML(){
  const a = ART[kst.art];
  return `<p class="lead-klein">Köder in der Hand? Art antippen, Länge und Gewicht eintragen. Du musst ihn nicht speichern.</p>
    <div class="kd-arten" role="group" aria-label="Köderart">${ARTEN.map(x => `<button type="button" class="${x.id === kst.art ? "on" : ""}" aria-pressed="${x.id === kst.art}" data-kd-art="${x.id}"><b>${esc(x.name)}</b><small>${esc(x.info)}</small></button>`).join("")}</div>
    <div class="kd-masse">
      <label class="feld"><span>Länge (cm)</span><input data-kd-mass="l" inputmode="decimal" autocomplete="off" value="${kst.l ? komma(kst.l) : ""}" placeholder="z. B. 9"></label>
      <label class="feld"><span>${a.gummi ? "Gewicht ohne Kopf (g)" : "Gewicht (g)"}</span><input data-kd-mass="g" inputmode="decimal" autocomplete="off" value="${kst.g ? komma(kst.g) : ""}" placeholder="${a.gummi ? "leer = geschätzt" : "steht auf der Packung"}"></label>
    </div>${gwChips()}
    <div id="kd-ergebnis">${empfehlungHTML(kst.art, kst.l, kst.g, kst.gw)}</div>
    <button type="button" class="knopf prim kd-speichern" data-kd-neu="berater">In „Meine Köder“ speichern</button>`;
}

/* ---------- Meine Köder ---------- */
export function meineKoeder(){
  const u = extras().koeder || {}, start = new Set(STARTKOEDER.map(k => k.id));
  return [...STARTKOEDER.map(k => ({ ...k, ...(u[k.id] || {}) })), ...Object.entries(u).filter(([id]) => !start.has(id)).map(([id, k]) => ({ ...k, id }))]
    .filter(k => !k.weg && ART[k.art] && k.name).sort((a, b) => a.name.localeCompare(b.name, "de"));
}
const masse = k => [ART[k.art].name, k.l ? komma(k.l) + " cm" : "", k.g ? komma(k.g) + " g" : "", k.farbe].filter(Boolean).join(" · ");
function listeHTML(){
  const q = kst.suche.toLowerCase(), boxen = Object.fromEntries(box().boxen.map(b => [b.id, b.name]));
  const l = meineKoeder().filter(k => !q || `${k.name} ${masse(k)} ${boxen[k.boxId] || ""} ${k.tipp || ""}`.toLowerCase().includes(q));
  if(!l.length) return `<p class="leer">${q ? "Kein Köder gefunden." : "Noch keine Köder gespeichert."}</p>`;
  return `<ul class="kd-liste">${l.map(k => { const auf = kst.offen === k.id; return `<li class="${auf ? "auf" : ""}" id="kd-${esc(k.id)}">
    <button type="button" class="kd-kopf" data-kd-auf="${esc(k.id)}" aria-expanded="${auf}"><img data-kt-foto="koeder:${esc(k.id)}" alt="" hidden><span><b>${esc(k.name)}</b><small>${esc(masse(k))}</small>${boxen[k.boxId] ? `<small>Box: ${esc(boxen[k.boxId])}</small>` : ""}</span><span aria-hidden="true">${auf ? "▴" : "▾"}</span></button>
    ${auf ? `<div class="kd-detail">${gwChips()}${empfehlungHTML(k.art, k.l, k.g, kst.gw, k.tipp)}
      <div class="akt-zeile"><button type="button" class="knopf klein" data-kd-edit="${esc(k.id)}">Bearbeiten</button>
        <label class="knopf klein">Foto<input type="file" accept="image/*" data-kt-foto-neu="koeder:${esc(k.id)}" hidden></label>
        <button type="button" class="knopf klein warn" data-kd-weg="${esc(k.id)}">Löschen</button></div></div>` : ""}</li>`; }).join("")}</ul>`;
}
function meineHTML(){
  return `<p class="lead-klein">Nur die Köder, die du wirklich fischst. Antippen zeigt Rute, Montage und Führung.</p>
    <div class="kd-werkzeug"><input type="search" data-kd-suche placeholder="Name, Art, Farbe, Box, Notiz …" aria-label="Köder suchen" value="${esc(kst.suche)}">
      <button type="button" class="knopf" data-kd-neu="leer">+ Köder</button></div>
    <div id="kd-liste">${listeHTML()}</div>`;
}
function formular(k, neu, fertig, toast){
  blatt(neu ? "Köder speichern" : "Köder bearbeiten", `<div class="feld-raster">
    ${feld("name", "Name", k.name, { pflicht: true, breit: true, ph: "z. B. Fat Lui Chili Cheese" })}
    ${auswahl("art", "Art", ARTEN.map(a => [a.id, a.name]), k.art, { breit: true })}
    ${feld("l", "Länge (cm)", k.l ? komma(k.l) : "", { im: "decimal" })}${feld("g", "Gewicht (g)", k.g ? komma(k.g) : "", { im: "decimal", ph: "falls bekannt" })}
    ${feld("farbe", "Farbe", k.farbe, { breit: true })}
    ${auswahl("boxId", "Box", [["", "keine"], ...box().boxen.map(b => [b.id, b.name])], k.boxId || "", { breit: true })}
    ${feld("tipp", "Notiz", k.tipp, { breit: true, textarea: true, rows: 3 })}</div>
    <div class="blatt-akt"><button class="knopf prim">Speichern</button></div>`, fd => {
    const t = n => String(fd.get(n) || "").trim(), name = t("name");
    if(!name) return "Bitte einen Namen eintragen.";
    if((t("l") && !zahl(t("l"))) || (t("g") && !zahl(t("g")))) return "Länge und Gewicht bitte als Zahl eintragen.";
    const id = k.id || "k" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    extrasSetzen(e => { e.koeder = { ...(e.koeder || {}), [id]: { name, art: t("art"), l: zahl(t("l")), g: zahl(t("g")), farbe: t("farbe"), boxId: t("boxId"), tipp: t("tipp") } }; });
    kst.tab = "meine"; kst.offen = id; kst.suche = ""; merke(); toast && toast("Köder gespeichert"); fertig();
    const el = document.getElementById("kd-" + id); if(el) el.scrollIntoView({ block: "start" });
  });
}

/* ---------- Rigs ---------- */
const bildHTML = (n, titel) => `<button type="button" class="kd-bild" data-kd-bild="${n}" aria-label="${esc(titel)} vergrößern"><img src="./bilder/rigs/${n}.webp" alt="${esc(titel)}" loading="lazy"></button>`;
function rigListeHTML(){
  return `<p class="lead-klein">Zehn Montagen für Gummiköder. Für den Anfang reichen Jigkopf, Dropshot und Cheburashka.</p>
    <div class="w-karten">${RIGS.map(r => `<button type="button" class="w-karte kd-rigkarte" data-kd-rig="${r.id}"><b>${esc(r.name)}</b><span>${esc(r.kurz)}</span><small>${esc(r.wo)}</small></button>`).join("")}</div>`;
}
function rigHTML(r){
  const b = BILDER[r.id], l = Math.min(r.l[1], Math.max(r.l[0], 8)), art = r.arten[0];
  const { liste } = ruten(art, l, null, kst.gw, r);
  const passend = meineKoeder().filter(k => ART[k.art].gummi && k.l && rigsFuer(k.art, k.l).includes(r));
  return `<button type="button" class="knopf leise kd-zurueck" data-kd-rig="">‹ Alle Rigs</button>
    <h2>${esc(r.name)}</h2><p class="lead-klein">${esc(r.kurz)}</p>
    <p><b>Stark, weil:</b> ${esc(r.staerke)}.<br><b>Wo:</b> ${esc(r.wo)}.</p>
    ${gwChips()}
    <div class="kd-zwei"><div class="w-box"><h3>Aufbau</h3>${schaubildSVG(r.bild, r.name)}${b ? b.montage.map(n => bildHTML(n, r.name + ": Montage")).join("") : ""}</div>
    <div class="kd-spalte"><div class="w-box"><h3>Blei nach Köderlänge</h3><table class="kd-tab"><tbody>${[6, 8, 10, 12, 15].filter(x => x >= r.l[0] && x <= r.l[1]).map(x => `<tr><th>${x} cm</th><td>${spanne(bleiFuer(r, x, kst.gw))}</td><td>Haken ${hakengroesse(x)}</td></tr>`).join("")}</tbody></table>
        <p class="hinweis-klein">So schwer wie nötig, so leicht wie möglich.</p></div>
      <div class="w-box"><h3>Teile</h3><ul>${r.teile.map(([n, d]) => `<li><b>${esc(n)}</b>: ${esc(d)}</li>`).join("")}</ul></div></div></div>
    <div class="kd-zwei"><div class="w-box"><h3>So baust du es</h3><ol>${r.schritte.map(s => `<li>${knotenLinks(esc(s))}</li>`).join("")}</ol></div>
    <div class="w-box"><h3>So führst du es</h3><ol>${r.fuehrung.map(s => `<li>${esc(s)}</li>`).join("")}</ol>${b ? `<div class="kd-bilder${b.fuehrung.length > 1 ? " zwei" : ""}">${b.fuehrung.map(n => bildHTML(n, r.name + ": Köderführung")).join("")}</div>` : ""}</div></div>
    <div class="w-box fehler-box"><h3>Typischer Fehler</h3><p>${esc(r.fehler)}</p></div>
    <div class="kd-zwei"><div class="w-box"><h3>Deine Rute dafür</h3><p class="hinweis-klein">Gerechnet mit ${esc(ART[art].name)}, ${l} cm.</p>${setupsHTML(liste)}</div>
    <div class="w-box"><h3>Passende Köder</h3><p>${r.arten.map(x => esc(ART[x].name)).join(", ")}, ${r.l[0]}–${r.l[1]} cm.</p>${passend.length ? `<p class="kd-rigtitel">Aus deiner Sammlung:</p><div class="kd-rigs">${passend.map(k => `<button type="button" class="chip" data-kd-zeig="${esc(k.id)}">${esc(k.name)}</button>`).join("")}</div>` : ""}</div></div>
    ${r.id === "dropshot" ? `<p><a href="#wissen/dropshot">Mehr zum Dropshot-Angeln im Wissen ›</a></p>` : ""}`;
}

/* ---------- Seite und Ereignisse ---------- */
export function koederSeiteHTML(){
  setTimeout(kleinteileFotosLaden, 0);
  const n = meineKoeder().length;
  return `<div class="koeder"><div class="kd-tabs" role="tablist" aria-label="Köder">${[["berater", "Berater"], ["meine", `Meine Köder <i>${n}</i>`], ["rigs", "Rigs"]].map(([k, t]) => `<button type="button" role="tab" aria-selected="${kst.tab === k}" class="${kst.tab === k ? "on" : ""}" data-kd-tab="${k}">${t}</button>`).join("")}</div>
    ${kst.tab === "meine" ? meineHTML() : kst.tab === "rigs" ? (kst.rig ? rigHTML(RIG[kst.rig]) : rigListeHTML()) : beraterHTML()}</div>`;
}
function bildGross(n){
  const d = document.createElement("dialog"); d.className = "kd-gross";
  d.innerHTML = `<button type="button" class="rund" aria-label="Schließen">✕</button><div><img src="./bilder/rigs/${n}.webp" alt=""></div>`;
  d.addEventListener("click", e => { if(e.target === d || e.target.closest("button")) d.close(); });
  d.addEventListener("close", () => d.remove());
  document.body.append(d); d.showModal();
}
/* true = verarbeitet. neu() zeichnet, zuSetup(key) springt zur Kombi */
export function koederKlick(e, { neu, zuSetup, toast }){
  const el = e.target.closest("[data-kd-tab],[data-kd-art],[data-kd-gw],[data-kd-rig],[data-kd-setup],[data-kd-auf],[data-kd-edit],[data-kd-weg],[data-kd-neu],[data-kd-bild],[data-kd-zeig]");
  if(!el) return false;
  const d = el.dataset, oben = () => window.scrollTo(0, 0);
  if(d.kdSetup){ zuSetup(d.kdSetup); return true; }
  if(d.kdBild){ bildGross(d.kdBild); return true; }
  if(d.kdNeu){ formular(d.kdNeu === "berater" ? { art: kst.art, l: kst.l, g: kst.g } : { art: "shad" }, true, neu, toast); return true; }
  if(d.kdEdit){ formular(meineKoeder().find(k => k.id === d.kdEdit), false, neu, toast); return true; }
  if(d.kdWeg){
    const k = meineKoeder().find(x => x.id === d.kdWeg);
    if(!k || !confirm(`„${k.name}“ aus deiner Sammlung löschen?`)) return true;
    extrasSetzen(x => { x.koeder = { ...(x.koeder || {}) }; if(STARTKOEDER.some(s => s.id === k.id)) x.koeder[k.id] = { weg: true }; else delete x.koeder[k.id]; });
    fotoLoeschen("koeder:" + k.id); kst.offen = null; neu(); return true;
  }
  if(d.kdTab){ kst.tab = d.kdTab; kst.rig = null; merke(); neu(); oben(); return true; }
  if(d.kdArt){
    kst.art = d.kdArt; kst.g = null; merke(); neu();
    const m = document.querySelector(".kd-masse"); if(m && m.getBoundingClientRect().top > innerHeight - 140) m.scrollIntoView({ block: "start", behavior: "smooth" });
    return true;
  }
  if(d.kdGw){ kst.gw = d.kdGw; merke(); neu(); return true; }
  if(d.kdRig !== undefined){ kst.tab = "rigs"; kst.rig = d.kdRig || null; merke(); neu(); oben(); return true; }
  const id = d.kdZeig || d.kdAuf;
  kst.offen = d.kdAuf && kst.offen === id ? null : id; kst.tab = "meine"; kst.suche = d.kdZeig ? "" : kst.suche; merke(); neu();
  const li = document.getElementById("kd-" + id); if(li && kst.offen) li.scrollIntoView({ block: "start" });
  return true;
}
/* Tippen in Länge, Gewicht, Suche: nur das Ergebnis neu, damit die Tastatur offen bleibt */
export function koederEingabe(e){
  const t = e.target;
  if(t.matches("[data-kd-suche]")){ kst.suche = t.value.trim(); document.getElementById("kd-liste").innerHTML = listeHTML(); kleinteileFotosLaden(); return true; }
  if(!t.matches("[data-kd-mass]")) return false;
  kst[t.dataset.kdMass] = zahl(t.value); merke();
  document.getElementById("kd-ergebnis").innerHTML = empfehlungHTML(kst.art, kst.l, kst.g, kst.gw);
  return true;
}
