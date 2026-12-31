/* ============================================================
   Rutenwand, Ansicht „Ruten & Rollen“ – Inventar auf einen Blick
   Alle Ruten (nach Einsatz gruppiert, mit Länge, Wurfgewicht, Aktion
   und montierter Rolle) und alle Rollen (nach Größe, mit Schnur und
   auf welcher Rute sie sitzen bzw. „frei“).
   Rute antippen = Setup öffnen, Rolle antippen = Rolle bearbeiten.
   Daten: Globals RUTEN, ROLLEN, AKTUELL, SETUP_KATEGORIEN (ausruestung.js).
   ============================================================ */
import { schnurGenau } from "./setups.js";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const komma = v => String(v).replace(".", ",");
const meter = v => komma(Number(v).toFixed(2)) + " m";
const AKTION = { schnell: "schnelle Aktion", mittel: "mittlere Aktion", parabolisch: "parabolisch" };

function setupVonRute(id){ return Object.values(AKTUELL).find(s => s.ruteId === id) || null; }
function setupVonRolle(id){ return Object.values(AKTUELL).find(s => s.rolleId === id) || null; }
function ruteName(id){ const r = RUTEN.find(x => x.id === id); return r ? r.name : ""; }

export function inventarHTML(teil){
  const ruten = RUTEN.slice(), rollen = ROLLEN.slice();
  const frei = rollen.filter(r => !setupVonRolle(r.id));
  const ohne = ruten.filter(r => { const s = setupVonRute(r.id); return s && !s.rolleId && s.kategorie !== "stippe" && r.kategorie !== "stippe"; });

  const zeileRute = r => {
    const s = setupVonRute(r.id);
    const ro = s && s.rolleId ? ROLLEN.find(x => x.id === s.rolleId) : null;
    const meta = [r.laenge ? meter(r.laenge) : "", r.wg ? `${komma(r.wg[0])}–${komma(r.wg[1])} g` : "", AKTION[r.aktion] || ""].filter(Boolean).join(" · ");
    const rolle = r.kategorie === "stippe" ? `<span class="inv-ok">Stippe – ohne Rolle</span>`
      : ro ? `<span>Rolle: ${esc(ro.name)}</span>${ro.schnur ? `<span>Schnur: ${esc(schnurGenau(ro.schnur))}</span>` : ""}` : `<span class="pill zustand-ohneRolle">ohne Rolle</span>`;
    const inhalt = `<b>${esc(r.name)}</b><small>${esc(meta)}</small>${rolle}`;
    return s ? `<a class="inv-zeile" href="#rutenwand/${esc(s.key)}">${inhalt}<i aria-hidden="true">›</i></a>` : `<div class="inv-zeile">${inhalt}</div>`;
  };

  const kats = (typeof SETUP_KATEGORIEN !== "undefined" ? SETUP_KATEGORIEN : []).map(k => ({ ...k, ruten: ruten.filter(r => (setupVonRute(r.id)?.kategorie || r.kategorie) === k.key).sort((a, b) => (a.laenge || 0) - (b.laenge || 0)) }));
  const bekannt = new Set(kats.flatMap(k => k.ruten.map(r => r.id)));
  const rest = ruten.filter(r => !bekannt.has(r.id));

  const zeileRolle = r => {
    const s = setupVonRolle(r.id);
    const meta = [r.groesse ? "Größe " + r.groesse : "", r.freilauf ? "Freilauf" : "", r.salzwasser === true ? "salzwasserfest" : ""].filter(Boolean).join(" · ");
    return `<button type="button" class="inv-zeile" data-rolle-bearb="${esc(r.id)}"><b>${esc(r.name)}</b>
      <small>${esc(meta)}</small><span>Schnur: ${esc(r.schnur || "keine eingetragen")}</span>
      ${s ? `<span>auf: ${esc(ruteName(s.ruteId) || s.name)}</span>` : `<span class="pill frei">frei</span>`}<i aria-hidden="true">›</i></button>`;
  };

  const kopf = kacheln => `<div class="fang-kopf inv-kopf" style="grid-template-columns:repeat(${kacheln.length},1fr)">${kacheln.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("")}</div>`;
  if(teil === "rollen") return `<div class="inv">
    ${kopf([[rollen.length, "Rollen"], [rollen.length - frei.length, "montiert"], [frei.length, "frei"]])}
    <section class="gruppe"><p class="gruppe-hinweis">Nach Größe. Antippen zum Bearbeiten, Schnur wechseln oder umsetzen.</p>
      <div class="inv-liste">${rollen.sort((a, b) => (a.groesse || 0) - (b.groesse || 0) || a.name.localeCompare(b.name, "de")).map(zeileRolle).join("")}</div>
    </section>
  </div>`;
  return `<div class="inv">
    ${kopf([[ruten.length, "Ruten"], [ruten.length - ohne.length, "mit Rolle"], [ohne.length, "ohne Rolle"]])}
    <section class="gruppe"><p class="gruppe-hinweis">Nach Einsatz, kurz nach lang. Antippen öffnet das Setup.</p>
      ${kats.filter(k => k.ruten.length).map(k => `<h3 class="inv-kat">${esc(k.titel)} <span>${k.ruten.length}</span></h3><div class="inv-liste">${k.ruten.map(zeileRute).join("")}</div>`).join("")}
      ${rest.length ? `<h3 class="inv-kat">Sonstige <span>${rest.length}</span></h3><div class="inv-liste">${rest.map(zeileRute).join("")}</div>` : ""}
    </section>
  </div>`;
}
