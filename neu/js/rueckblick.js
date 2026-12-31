/* ============================================================
   Angeltag-Rückblick
   Nach dem Ausflug drei kurze Fragen: Was lief? Was fehlte? Was
   nächstes Mal? Liegt am Ausflug (rueckblick), wandert also mit
   dem Login mit. „Heute“ zeigt die Antworten, sobald derselbe Ort
   gewählt ist.
   ============================================================ */
import { ausfluege, speichereAusflug } from "./tagebuch.js";
import { blatt, feld } from "./edit.js";
import { heuteISO, datumDE } from "./setups.js";
import { ladeFaengeDaten } from "./store.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const FRAGEN = [["naechstes", "Nächstes Mal"], ["fehlte", "Gefehlt hat"], ["lief", "Gut lief"]];
export const hatRueckblick = a => !!(a && a.rueckblick && FRAGEN.some(([k]) => a.rueckblick[k]));
const ortName = a => a.gewaesser || (ladeFaengeDaten().spots.find(s => s.id === a.spotId) || {}).name || "";

const zeilen = r => `<dl class="rb-liste">${FRAGEN.filter(([k]) => r[k]).map(([k, l]) => `<div class="${k}"><dt>${l}</dt><dd>${esc(r[k])}</dd></div>`).join("")}</dl>`;

export function rueckblickBearbeiten(id, toast){
  const a = ausfluege().find(x => x.id === id); if(!a) return;
  const r = a.rueckblick || {};
  const wo = ortName(a);
  blatt("Rückblick", `
    <p class="rb-wo">${esc([wo, datumDE(a.datum)].filter(Boolean).join(" · "))}</p>
    <div class="feld-raster">
      ${feld("lief", "Was lief?", r.lief || "", { breit: true, textarea: true, rows: 2, ph: "z. B. Bisse an der Steinpackung, kurz vor Dunkelheit" })}
      ${feld("fehlte", "Was fehlte?", r.fehlte || "", { breit: true, textarea: true, rows: 2, ph: "z. B. schwerere Jigköpfe, Kopflampe" })}
      ${feld("naechstes", "Was nächstes Mal?", r.naechstes || "", { breit: true, textarea: true, rows: 2, ph: "z. B. früher da sein, zuerst links vom Steg" })}
    </div>
    <p class="hinweis-klein">Stichworte reichen. Du siehst sie wieder, wenn du bei „Heute“ diesen Ort wählst.</p>
    <div class="blatt-akt"><button type="submit" class="knopf prim">Speichern</button></div>`,
    fd => {
      const neu = Object.fromEntries(FRAGEN.map(([k]) => [k, String(fd.get(k) || "").trim()]));
      if(!FRAGEN.some(([k]) => neu[k]) && !hatRueckblick(a)) return "Schreib mindestens ein Stichwort. Mit ✕ schließt du ohne Rückblick.";
      /* frisch nachsehen: der Ausflug kann inzwischen abgeglichen worden sein */
      const jetzt = ausfluege().find(x => x.id === id) || a;
      speichereAusflug({ ...jetzt, rueckblick: neu });
      toast("Rückblick gespeichert");
      return null;
    });
}

/* Verlauf im Fangbuch */
export function rueckblickZeile(a){
  return hatRueckblick(a)
    ? `<button type="button" class="rb-verlauf" data-rb="${esc(a.id)}" aria-label="Rückblick bearbeiten">${zeilen(a.rueckblick)}</button>`
    : `<button type="button" class="knopf leise fb-plus" data-rb="${esc(a.id)}">+ Rückblick</button>`;
}

const amOrt = (a, ort) => ort.id.startsWith("spot_") ? a.spotId === ort.id.slice(5) : a.ortId === ort.id || (!a.spotId && a.gewaesser === ort.name);
const neueste = l => l.slice().sort((a, b) => String(b.datum + (b.von || "")).localeCompare(String(a.datum + (a.von || ""))));

/* „Heute“: offener Rückblick der letzten drei Tage + Antworten vom gewählten Ort */
export function rueckblickHeuteHTML(ort){
  const grenze = new Date(heuteISO() + "T12:00:00"); grenze.setDate(grenze.getDate() - 3);
  const ab = grenze.toISOString().slice(0, 10);
  const offen = neueste(ausfluege().filter(a => a.datum >= ab && a.datum <= heuteISO() && a.bis && !a.rueckblick))[0];
  const hier = neueste(ausfluege().filter(a => hatRueckblick(a) && amOrt(a, ort)));
  const [letzter, ...rest] = hier;
  return (offen ? `<div class="h-karte rb-offen"><div><b>Wie war’s${ortName(offen) ? ` – ${esc(ortName(offen))}` : ""}?</b><span>${esc(datumDE(offen.datum))} · drei kurze Fragen für das nächste Mal</span></div>
      <div class="akt-zeile"><button type="button" class="knopf prim" data-rb="${esc(offen.id)}">Rückblick eintragen</button><button type="button" class="knopf leise" data-rb-weg="${esc(offen.id)}">Nicht nötig</button></div></div>` : "")
    + (letzter ? `<div class="h-karte rb-karte"><div class="rb-kopf"><h3>Vom letzten Mal hier</h3><button type="button" class="knopf leise klein" data-rb="${esc(letzter.id)}">${esc(datumDE(letzter.datum))} ›</button></div>
      ${zeilen(letzter.rueckblick)}
      ${rest.length ? `<details><summary>Frühere Besuche (${rest.length})</summary>${rest.slice(0, 5).map(a => `<p class="rb-datum">${esc(datumDE(a.datum))}</p>${zeilen(a.rueckblick)}`).join("")}</details>` : ""}</div>` : "");
}

export function rueckblickKlick(e, toast){
  const w = e.target.closest("[data-rb-weg]");
  if(w){ const a = ausfluege().find(x => x.id === w.dataset.rbWeg); if(a) speichereAusflug({ ...a, rueckblick: { weg: true } }); return true; }
  const b = e.target.closest("[data-rb]");
  if(b){ rueckblickBearbeiten(b.dataset.rb, toast); return true; }
  return false;
}
