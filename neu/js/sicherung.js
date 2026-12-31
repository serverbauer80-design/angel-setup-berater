/* ============================================================
   Sicherung: alles in eine Datei – und zurück
   Enthält Ausrüstung, Pflege, Fänge, Spots, Ausflüge, Scheine,
   Kleinteile, Notizen und alle Fotos, die nur auf diesem Gerät liegen.
   Nicht enthalten: Login, Wetter-/Karten-Zwischenspeicher.

   Zurückspielen: Listen (Fänge, Spots, Ausflüge, Scheine, Unterlagen,
   Fotos) werden nach id zusammengeführt – die Sicherung gewinnt, neuere
   Einträge bleiben. Ausrüstung, Kleinteile, Ziele, Tasche und Pflege
   gelten danach wieder wie gesichert, auch auf den anderen Geräten.
   ============================================================ */
import { lese, schreibe } from "./store.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const TYP = "angel-setup-berater-sicherung";
const ZULETZT_KEY = "neu_sicherung_zuletzt_v1";
/* Mit Zeitstempel synchronisiert: beim Zurückspielen „jetzt geändert“, damit die Cloud sie nicht überschreibt */
const MIT_ZEIT = ["ausruestung_v1", "neu_extras_v1", "neu_tasche_v1", "neu_kleinteile_v1"];
const EINFACH = ["wartung_v1", "schnur_v1", "dk_puttake_notizen_v1", "mein_inventar_v1", "zubehoer_check_v1", "packliste_check_v1", "angel_baitcast_status_v1",
  "werkstatt_v1", "werkstatt_frei_v1", "werkstatt_modus_v1", "heute_ort_v1", "neu_theme_v1", "neu_rutenwand_filter_v1", "neu_werkstatt_v1", "neu_startpunkt_v1",
  "neu_kt_check_v1", "neu_kueste_see_v1", "neu_truebung_v1", "neu_pflege_quitt_v1", "neu_live_v1", "neu_berater_v1", "neu_fangbuch_v1", "neu_heute_v1", "neu_karte_v1"];
const FAENGE = "meine_faenge_v1", SCHEINE = "neu_scheine_v1";
const ALLE = [...MIT_ZEIT, ...EINFACH, FAENGE, SCHEINE];

/* ---------- IndexedDB ---------- */
const DBS = {
  ausfluege:  { db: "angeltagebuch_db", store: "eintraege", anlegen: d => d.createObjectStore("eintraege", { keyPath: "id" }) },
  unterlagen: { db: "angel_unterlagen_v1", store: "docs", anlegen: d => d.createObjectStore("docs", { keyPath: "id" }).createIndex("created", "created") },
  boxen:      { db: "rutenwand_fotos", store: "boxen", ohneId: true, anlegen: d => d.createObjectStore("boxen") }
};
function oeffne(x){
  return new Promise((ok, nein) => {
    const r = indexedDB.open(x.db, 1);
    r.onupgradeneeded = () => x.anlegen(r.result);
    r.onsuccess = () => ok(r.result); r.onerror = () => nein(r.error); r.onblocked = () => nein(new Error("Speicher ist gerade belegt"));
  });
}
async function dbLesen(x){
  const d = await oeffne(x);
  try {
    return await new Promise((ok, nein) => {
      const s = d.transaction(x.store).objectStore(x.store), w = s.getAll(), k = s.getAllKeys();
      k.onsuccess = () => ok(x.ohneId ? Object.fromEntries(k.result.map((id, i) => [id, w.result[i]])) : w.result);
      s.transaction.onerror = () => nein(s.transaction.error);
    });
  } finally { d.close(); }
}
async function dbSchreiben(x, daten){
  const d = await oeffne(x);
  try {
    await new Promise((ok, nein) => {
      const tx = d.transaction(x.store, "readwrite"), s = tx.objectStore(x.store);
      if(x.ohneId) Object.entries(daten).forEach(([id, w]) => s.put(w, id)); else daten.forEach(e => s.put(e));
      tx.oncomplete = ok; tx.onerror = tx.onabort = () => nein(tx.error || new Error("Speichern abgebrochen"));
    });
  } finally { d.close(); }
}

/* Binärdaten (PDFs der alten App) <-> Text für die JSON-Datei */
const alsDataUrl = blob => new Promise((ok, nein) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = () => nein(r.error); r.readAsDataURL(blob); });
async function verpacke(w){
  if(w instanceof Blob) return { __bin: "blob", daten: await alsDataUrl(w) };
  if(w instanceof ArrayBuffer || ArrayBuffer.isView(w)) return { __bin: "puffer", daten: await alsDataUrl(new Blob([w])) };
  if(Array.isArray(w)) return Promise.all(w.map(verpacke));
  if(w && typeof w === "object"){ const o = {}; for(const [k, v] of Object.entries(w)) o[k] = await verpacke(v); return o; }
  return w;
}
function entpacke(w){
  if(Array.isArray(w)) return w.map(entpacke);
  if(w && typeof w === "object"){
    if(w.__bin && typeof w.daten === "string"){
      const [kopf, b64 = ""] = w.daten.split(","), roh = atob(b64), b = new Uint8Array(roh.length);
      for(let i = 0; i < roh.length; i++) b[i] = roh.charCodeAt(i);
      return w.__bin === "blob" ? new Blob([b], { type: (kopf.match(/^data:([^;,]*)/) || [])[1] || "" }) : b.buffer;
    }
    return Object.fromEntries(Object.entries(w).map(([k, v]) => [k, entpacke(v)]));
  }
  return w;
}

/* ---------- Sichern ---------- */
export async function sicherungBauen(){
  const speicher = {}, db = {};
  ALLE.forEach(k => { const v = localStorage.getItem(k); if(v !== null) speicher[k] = v; });
  /* Ausrüstung noch nie in der App geändert: aktuellen Stand trotzdem mitnehmen */
  if(!speicher.ausruestung_v1) speicher.ausruestung_v1 = JSON.stringify(AUSR.stand());
  for(const [name, x] of Object.entries(DBS)) db[name] = await verpacke(await dbLesen(x));
  return { typ: TYP, version: 1, erstellt: new Date().toISOString(), speicher, db };
}
/* true = gespeichert/geteilt, false = abgebrochen */
async function ausgeben(s){
  const t = new Date(), zwei = n => String(n).padStart(2, "0");
  const name = `Angel-Sicherung_${t.getFullYear()}-${zwei(t.getMonth() + 1)}-${zwei(t.getDate())}_${zwei(t.getHours())}${zwei(t.getMinutes())}.json`;
  const datei = new File([JSON.stringify(s)], name, { type: "application/json" });
  /* Handy: Teilen-Menü (Dateien, Cloud-Ordner, Mail). Sonst normaler Download */
  if(navigator.maxTouchPoints > 0 && navigator.canShare && navigator.canShare({ files: [datei] })){
    try { await navigator.share({ files: [datei], title: "Angel-Sicherung" }); return true; }
    catch(e){ if(e.name === "AbortError") return false; }
  }
  const url = URL.createObjectURL(datei), a = document.createElement("a");
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  return true;
}

/* ---------- Lesen & Zählen ---------- */
const parse = (s, k, sonst) => { try { return JSON.parse(s.speicher[k]) ?? sonst; } catch(e){ return sonst; } };
export function sicherungPruefen(text){
  let s; try { s = JSON.parse(text); } catch(e){ throw new Error("Die Datei ist keine Angel-Sicherung oder beschädigt."); }
  if(!s || s.typ !== TYP || !s.speicher || typeof s.speicher !== "object" || !s.db) throw new Error("Die Datei ist keine Angel-Sicherung.");
  if(s.version !== 1) throw new Error("Diese Sicherung stammt aus einer neueren App-Version. Bitte die App erst aktualisieren.");
  const a = parse(s, "ausruestung_v1", null);
  if(a && (a.version !== 1 || !Array.isArray(a.ruten) || !Array.isArray(a.rollen) || !a.setups)) throw new Error("Die Ausrüstung in der Datei ist beschädigt.");
  if(s.speicher[FAENGE] && !Array.isArray((parse(s, FAENGE, {}) || {}).catches)) throw new Error("Die Fänge in der Datei sind beschädigt.");
  for(const n of ["ausfluege", "unterlagen"]) if(!Array.isArray(s.db[n])) s.db[n] = [];
  if(!s.db.boxen || typeof s.db.boxen !== "object") s.db.boxen = {};
  return s;
}
function zaehlen(s){
  const a = parse(s, "ausruestung_v1", {}) || {}, f = parse(s, FAENGE, {}) || {}, sch = parse(s, SCHEINE, []) || [];
  const aktiv = l => (l || []).filter(x => x.status !== "verkauft").length;
  const fotos = (f.catches || []).filter(c => c.foto).length + s.db.ausfluege.filter(e => e.foto).length + Object.keys(s.db.boxen).length + sch.reduce((n, x) => n + !!x.foto + !!x.foto2, 0);
  return [["Ruten", aktiv(a.ruten)], ["Rollen", aktiv(a.rollen)], ["Fänge", (f.catches || []).length], ["Spots", (f.spots || []).length], ["Ausflüge", s.db.ausfluege.length], ["Scheine", sch.length + s.db.unterlagen.length], ["Fotos", fotos]];
}

/* ---------- Zurückspielen ---------- */
const mische = (hier, dort) => { const m = new Map((hier || []).map(x => [x.id, x])); (dort || []).forEach(x => m.set(x.id, { ...(m.get(x.id) || {}), ...x })); return [...m.values()]; };
export async function sicherungEinspielen(s){
  const neu = {}, jetzt = new Date().toISOString();
  MIT_ZEIT.forEach(k => { const v = parse(s, k, null); if(v) neu[k] = JSON.stringify({ ...v, geaendert: jetzt }); });
  EINFACH.forEach(k => { if(typeof s.speicher[k] === "string") neu[k] = s.speicher[k]; });
  const f = parse(s, FAENGE, null);
  if(f){
    const hier = lese(FAENGE, null) || {};
    neu[FAENGE] = JSON.stringify({ ...hier, ...f, catches: mische(hier.catches, f.catches), spots: mische(hier.spots, f.spots) });
  }
  const sch = parse(s, SCHEINE, null);
  /* inCloud zurücksetzen, sonst gelten in der Cloud gelöschte Scheine beim Abgleich als gelöscht */
  if(Array.isArray(sch)) neu[SCHEINE] = JSON.stringify(mische(lese(SCHEINE, []), sch.map(x => ({ ...x, inCloud: false, geaendert: jetzt }))));
  neu.neu_sync_offen_v1 = JSON.stringify({ faenge: true, dk: true, pflege: true });

  /* Alles oder nichts: passt es nicht in den Speicher, bleibt der alte Stand */
  const vorher = Object.fromEntries(Object.keys(neu).map(k => [k, localStorage.getItem(k)]));
  const zurueck = () => {
    Object.keys(neu).forEach(k => localStorage.removeItem(k));
    Object.entries(vorher).forEach(([k, v]) => { if(v !== null) localStorage.setItem(k, v); });
  };
  try { Object.entries(neu).forEach(([k, v]) => localStorage.setItem(k, v)); }
  catch(e){ zurueck(); throw new Error("Der Speicher auf diesem Gerät reicht nicht. Es wurde nichts geändert."); }
  try { for(const [name, x] of Object.entries(DBS)) await dbSchreiben(x, entpacke(s.db[name])); }
  catch(e){ zurueck(); throw new Error("Zurückspielen fehlgeschlagen, dein bisheriger Stand gilt weiter."); }
}

/* ---------- Bedienung (im Dialog „Abgleich & Sicherung“) ---------- */
const wann = iso => new Date(iso).toLocaleString("de-DE", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
let bereit = null;   // geprüfte Datei, wartet auf Bestätigung
export function sicherungHTML(){
  bereit = null;
  const z = lese(ZULETZT_KEY, null);
  return `<section class="sicherung" id="sicherung"><h3>Sicherung</h3>
    <p>Alles in eine Datei: Ausrüstung, Fänge, Ausflüge, Scheine – und die Fotos, die nur auf diesem Gerät liegen.</p>
    <p class="hinweis-klein">${z ? "Letzte Sicherung: " + esc(wann(z)) : "Noch keine Sicherung gemacht."} Die Datei enthält deine Scheine, also privat aufbewahren.</p>
    <div class="alt-knoepfe"><button type="button" class="knopf prim" data-sich="machen">Jetzt sichern</button>
      <label class="knopf sich-datei">Zurückspielen<input type="file" class="vh" id="sich-datei" accept=".json,application/json"></label></div>
    <div id="sich-info" aria-live="polite"></div></section>`;
}
const info = html => { const el = document.getElementById("sich-info"); if(el) el.innerHTML = html; };
async function machen(knopf, toast){
  knopf.disabled = true;
  try {
    const s = await sicherungBauen();
    if(await ausgeben(s)){ schreibe(ZULETZT_KEY, s.erstellt); toast("Sicherung erstellt"); }
  } catch(e){ info(`<p class="fehler">Sichern fehlgeschlagen: ${esc(e.message)}</p>`); }
  knopf.disabled = false;
}
export function sicherungKlick(e, toast){
  const k = e.target.closest("[data-sich]"); if(!k) return false;
  if(k.dataset.sich === "machen") machen(k, toast);
  if(k.dataset.sich === "abbrechen"){ bereit = null; info(""); }
  if(k.dataset.sich === "los" && bereit){
    k.disabled = true;
    sicherungEinspielen(bereit).then(() => location.reload(), err => { bereit = null; info(`<p class="fehler">${esc(err.message)}</p>`); });
  }
  return true;
}
export async function sicherungDatei(e){
  if(e.target.id !== "sich-datei") return;
  const d = e.target.files[0]; e.target.value = "";
  if(!d) return;
  try {
    const s = sicherungPruefen(await d.text());
    const hier = zaehlen(await sicherungBauen()), dort = zaehlen(s);
    bereit = s;
    info(`<div class="sich-vorschau"><p><b>Sicherung vom ${esc(wann(s.erstellt))}</b></p>
      <table><thead><tr><th></th><th>Datei</th><th>jetzt hier</th></tr></thead><tbody>${dort.map(([n, w], i) => `<tr><th>${n}</th><td>${w}</td><td>${hier[i][1]}</td></tr>`).join("")}</tbody></table>
      <p class="hinweis-klein">Fänge, Spots, Ausflüge und Scheine werden ergänzt, neuere bleiben. Ausrüstung, Kleinteile, Ziele und Pflege gelten danach wieder wie am Tag der Sicherung, mit Login auf allen Geräten.</p>
      <div class="alt-knoepfe"><button type="button" class="knopf prim" data-sich="los">Zurückspielen</button><button type="button" class="knopf" data-sich="abbrechen">Abbrechen</button></div></div>`);
    document.querySelector("#sich-info [data-sich=los]").scrollIntoView({ block: "nearest" });
  } catch(err){ bereit = null; info(`<p class="fehler">${esc(err.message)}</p>`); }
}
