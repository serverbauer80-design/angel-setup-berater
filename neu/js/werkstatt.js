/* ============================================================
   Werkstatt (Rutenwand, Ansicht „Werkstatt“) – Kombis ausprobieren
   Bis zu drei Ablagefelder. Am PC Rute/Rolle aus der Liste ins Feld
   ziehen, auf dem Handy antippen (landet im aktiven Feld). Die App
   bewertet sofort: Rollengröße/Balance (bewerteKombo) und für welche
   Fische/Methoden die Kombi taugt (BERATER.pruefe) – inkl. „besser als
   jetzt“. Nichts ändert sich an den echten Setups, außer du tippst
   „Als Setup übernehmen“ (montiert die Rolle wirklich auf die Rute).
   Die Ablage merkt sich der Browser (nur dieses Gerät).
   ============================================================ */
import { bewerteKombo } from "./setups.js";
import { montiere } from "./edit.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const komma = v => String(v).replace(".", ",");
const meter = v => komma(Number(v).toFixed(2)) + " m";
const KEY = "neu_werkstatt_v1";
const kurz = n => String(n || "").split(" (")[0];

const ws = (() => {
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch(e){}
  const leer = () => ({ rute: null, rolle: null });
  return { felder: s && Array.isArray(s.felder) && s.felder.length === 3 ? s.felder : [leer(), leer(), leer()], aktiv: s && s.aktiv >= 0 && s.aktiv < 3 ? s.aktiv : 0, palette: "ruten" };
})();
const merke = () => { try { localStorage.setItem(KEY, JSON.stringify({ felder: ws.felder, aktiv: ws.aktiv })); } catch(e){} };
const breit = () => matchMedia("(min-width: 900px)").matches;

const rute = id => id && RUTEN.find(r => r.id === id) || null;
const rolle = id => id && ROLLEN.find(r => r.id === id) || null;
const setupVonRute = id => Object.values(AKTUELL).find(s => s.ruteId === id) || null;
const setupVonRolle = id => Object.values(AKTUELL).find(s => s.rolleId === id) || null;
const KAT_RANG = () => Object.fromEntries((typeof SETUP_KATEGORIEN !== "undefined" ? SETUP_KATEGORIEN : []).map((k, i) => [k.key, i]));

/* Für welche Fische/Methoden taugt die Kombi? Bestes Ergebnis je Fisch */
function eignung(r, ro){
  const set = { key: "werkstatt", name: "", ruteId: r.id, rolleId: ro.id, kategorie: (setupVonRute(r.id) || {}).kategorie || r.kategorie };
  const jeFisch = new Map();
  FISCHE.forEach(f => (f.ansaetze || []).forEach(a => {
    if(!BERATER.anforderung(a)) return;
    const p = BERATER.pruefe(set, a, null); if(!p || p.stufe > 1) return;
    const jetzt = BERATER.bewerte(a, null);
    const jetztStufe = jetzt && jetzt.liste[0] ? jetzt.liste[0].stufe : 2;
    const e = { fisch: kurz(f.name), methode: a.methode.split(" – ").slice(-1)[0], stufe: p.stufe, score: p.score, besser: p.stufe < jetztStufe, gruende: p.gruende };
    const alt = jeFisch.get(f.id);
    if(!alt || e.stufe < alt.stufe || (e.stufe === alt.stufe && e.score > alt.score)) jeFisch.set(f.id, e);
  }));
  return [...jeFisch.values()].sort((a, b) => a.stufe - b.stufe || b.besser - a.besser || b.score - a.score);
}

function feldHTML(f, i){
  const r = rute(f.rute), ro = rolle(f.rolle);
  const ziel = (art, inhalt, leerText) => `<div class="ws-ziel${inhalt ? " voll" : ""}" data-ws-drop="${i}" data-ws-art="${art}">${inhalt || `<span class="ws-leer">${leerText}</span>`}</div>`;
  const teil = (name, sub, art) => `<b>${esc(name)}</b><small>${esc(sub)}</small><button type="button" class="ws-weg" data-ws-weg="${i}" data-ws-art="${art}" aria-label="Entfernen">✕</button>`;
  const rInhalt = r ? teil(r.name, [r.laenge ? meter(r.laenge) : "", r.wg ? `${komma(r.wg[0])}–${komma(r.wg[1])} g` : ""].filter(Boolean).join(" · "), "rute") : "";
  const roInhalt = ro ? teil(ro.name, [ro.groesse ? "Größe " + ro.groesse : "", ro.schnur || "keine Schnur"].filter(Boolean).join(" · "), "rolle") : "";
  let ergebnis = "";
  if(r && ro){
    const k = bewerteKombo(r, ro);
    const liste = eignung(r, ro);
    const gruen = liste.filter(x => x.stufe === 0), gelb = liste.filter(x => x.stufe === 1);
    const s = setupVonRute(r.id), echt = s && s.rolleId === ro.id;
    const auf = setupVonRolle(ro.id);
    const z = x => `<li class="${x.stufe ? "y" : "g"}"><i class="amp ${x.stufe ? "y" : "g"}"></i><span><b>${esc(x.fisch)}</b> · ${esc(x.methode)}${x.besser ? ` <em class="ws-besser">besser als jetzt</em>` : ""}${x.stufe && x.gruende[0] ? `<small>${esc(x.gruende[0])}</small>` : ""}</span></li>`;
    ergebnis = `<div class="ws-erg">
      ${k ? `<div class="ws-kombo s${k.stufe}"><b>Balance: ${esc(k.urteil)}</b><span>${esc(k.gruende.join(" · "))}</span></div>` : `<div class="ws-kombo"><span>Für die Balance fehlen Angaben (Wurfgewicht oder Rollengröße).</span></div>`}
      ${gruen.length ? `<h4>Passt für ${gruen.length} ${gruen.length === 1 ? "Fisch" : "Fische"}</h4><ul class="ws-fische">${gruen.map(z).join("")}</ul>` : `<p class="hinweis-klein">Für keinen Fisch ohne Abstriche.</p>`}
      ${gelb.length ? `<details><summary>Mit Abstrichen: ${gelb.length}</summary><ul class="ws-fische">${gelb.map(z).join("")}</ul></details>` : ""}
      ${echt ? `<p class="ws-echt">✓ So ist es schon montiert.</p>`
        : s ? `<button type="button" class="knopf prim ws-uebernehmen" data-ws-uebernehmen="${i}">Als Setup übernehmen</button>
          <small class="ws-folge">${esc([s.rolleId ? `${kurz((rolle(s.rolleId) || {}).name)} kommt von der Rute runter und liegt dann frei` : "", auf ? `die Rolle wird von „${kurz((rute(auf.ruteId) || {}).name || auf.name)}“ abgenommen` : ""].filter(Boolean).join(" · ") || "Rolle wird montiert")}</small>` : ""}
    </div>`;
  } else ergebnis = `<p class="hinweis-klein ws-tipp">${breit() ? "Rute und Rolle aus der Liste hierher ziehen – oder antippen." : "Unten eine Rute und eine Rolle antippen."}</p>`;
  return `<section class="ws-feld${i === ws.aktiv ? " aktiv" : ""}" data-ws-feld="${i}">
    <div class="ws-kopf"><b>Kombi ${i + 1}</b>${(r || ro) ? `<button type="button" class="knopf klein leise" data-ws-leeren="${i}">Leeren</button>` : ""}</div>
    ${ziel("rute", rInhalt, "Rute")}${ziel("rolle", roInhalt, "Rolle")}${ergebnis}
  </section>`;
}

function paletteHTML(){
  const rang = KAT_RANG();
  const ruten = RUTEN.filter(r => r.kategorie !== "stippe").slice().sort((a, b) => (rang[a.kategorie] ?? 99) - (rang[b.kategorie] ?? 99) || (a.laenge || 0) - (b.laenge || 0));
  const rollen = ROLLEN.slice().sort((a, b) => (a.groesse || 0) - (b.groesse || 0) || a.name.localeCompare(b.name, "de"));
  const inFeld = new Set(ws.felder.flatMap(f => [f.rute, f.rolle]).filter(Boolean));
  const item = (art, x, sub) => `<button type="button" class="ws-teil${inFeld.has(x.id) ? " drin" : ""}" draggable="true" data-ws-teil="${art}:${esc(x.id)}"><b>${esc(x.name)}</b><small>${esc(sub)}</small></button>`;
  const rListe = ruten.map(r => item("rute", r, [r.laenge ? meter(r.laenge) : "", r.wg ? `${komma(r.wg[0])}–${komma(r.wg[1])} g` : "", (setupVonRute(r.id) || {}).rolleId ? "" : "ohne Rolle"].filter(Boolean).join(" · "))).join("");
  const roListe = rollen.map(ro => { const s = setupVonRolle(ro.id); return item("rolle", ro, [ro.groesse ? "Gr. " + ro.groesse : "", ro.freilauf ? "Freilauf" : "", s ? "auf " + kurz((rute(s.ruteId) || {}).name || "") : "frei"].filter(Boolean).join(" · ")); }).join("");
  return `<div class="ws-palette">
    <div class="rw-ansicht ws-pal-tabs">${[["ruten", `Ruten ${ruten.length}`], ["rollen", `Rollen ${rollen.length}`]].map(([k, l]) => `<button type="button" class="${ws.palette === k ? "on" : ""}" data-ws-palette="${k}">${l}</button>`).join("")}</div>
    <div class="ws-spalten" data-pal="${ws.palette}"><div class="ws-liste ws-ruten"><h3>Ruten</h3>${rListe}</div><div class="ws-liste ws-rollen"><h3>Rollen</h3>${roListe}</div></div>
  </div>`;
}

export function werkstattHTML(){
  return `<div class="ws">
    <p class="hinweis-klein ws-intro">Spielwiese: Kombis zusammenstellen und vergleichen. An deinen Setups ändert sich nichts, bis du „Als Setup übernehmen“ tippst.</p>
    <div class="chips ws-wahl">${[0, 1, 2].map(i => `<button type="button" class="chip${i === ws.aktiv ? " on" : ""}" data-ws-aktiv="${i}">Kombi ${i + 1}${ws.felder[i].rute && ws.felder[i].rolle ? " ✓" : ""}</button>`).join("")}</div>
    <div class="ws-raster">
      <div class="ws-felder">${ws.felder.map(feldHTML).join("")}</div>
      ${paletteHTML()}
    </div>
  </div>`;
}

/* Teil in ein Feld legen */
function ablegen(i, art, id){
  const f = ws.felder[i]; if(!f) return;
  f[art] = id; ws.aktiv = i; merke();
}

let neuZeichnen = () => {}, toast = () => {};
function nachAblegenMobil(art){
  if(breit()) return;
  const f = ws.felder[ws.aktiv];
  if(art === "rute" && !f.rolle){ ws.palette = "rollen"; neuZeichnen(); const p = document.querySelector(".ws-palette"); if(p) p.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
  if(art === "rolle" && !f.rute){ ws.palette = "ruten"; neuZeichnen(); const p = document.querySelector(".ws-palette"); if(p) p.scrollIntoView({ block: "start", behavior: "smooth" }); return; }
  neuZeichnen();
  const el = document.querySelector(`[data-ws-feld="${ws.aktiv}"]`); if(el) el.scrollIntoView({ block: "start", behavior: "smooth" });
}

/* true = verarbeitet */
export function werkstattKlick(e){
  const t = e.target;
  const teil = t.closest("[data-ws-teil]");
  if(teil){ const [art, id] = teil.dataset.wsTeil.split(":"); ablegen(ws.aktiv, art, id); if(breit()) neuZeichnen(); else nachAblegenMobil(art); return true; }
  const weg = t.closest("[data-ws-weg]");
  if(weg){ ws.felder[+weg.dataset.wsWeg][weg.dataset.wsArt] = null; merke(); neuZeichnen(); return true; }
  const lee = t.closest("[data-ws-leeren]");
  if(lee){ ws.felder[+lee.dataset.wsLeeren] = { rute: null, rolle: null }; merke(); neuZeichnen(); return true; }
  const ak = t.closest("[data-ws-aktiv]");
  if(ak){ ws.aktiv = +ak.dataset.wsAktiv; ws.palette = ws.felder[ws.aktiv].rute && !ws.felder[ws.aktiv].rolle ? "rollen" : "ruten"; merke(); neuZeichnen(); return true; }
  const pal = t.closest("[data-ws-palette]");
  if(pal){ ws.palette = pal.dataset.wsPalette; neuZeichnen(); return true; }
  const ue = t.closest("[data-ws-uebernehmen]");
  if(ue){
    const f = ws.felder[+ue.dataset.wsUebernehmen];
    const s = setupVonRute(f.rute); if(!s) return true;
    const auf = setupVonRolle(f.rolle);
    /* montiere() fragt selbst nach, wenn die Rolle woanders sitzt; sonst hier nachfragen, wenn eine andere Rolle runter muss */
    if(s.rolleId && s.rolleId !== f.rolle && !(auf && auf.key !== s.key)){
      if(!confirm(`„${kurz((rolle(s.rolleId) || {}).name)}“ von der Rute nehmen und „${kurz((rolle(f.rolle) || {}).name)}“ montieren?`)) return true;
    }
    montiere(s.key, f.rolle);
    neuZeichnen();
    return true;
  }
  /* Antippen eines Feldes macht es aktiv */
  const fe = t.closest("[data-ws-feld]");
  if(fe && +fe.dataset.wsFeld !== ws.aktiv && !t.closest("button,a,summary")){ ws.aktiv = +fe.dataset.wsFeld; merke(); neuZeichnen(); return true; }
  return false;
}

/* Ziehen & Ablegen (PC). Einmal registrieren. */
export function initWerkstatt(zeichnen, toastFn){
  neuZeichnen = zeichnen; toast = toastFn || toast;
  document.addEventListener("dragstart", e => {
    const t = e.target.closest && e.target.closest("[data-ws-teil]"); if(!t) return;
    e.dataTransfer.setData("text/plain", t.dataset.wsTeil); e.dataTransfer.effectAllowed = "copy";
    document.body.classList.add("ws-zieht", "ws-zieht-" + t.dataset.wsTeil.split(":")[0]);
  });
  document.addEventListener("dragend", () => { document.body.classList.remove("ws-zieht", "ws-zieht-rute", "ws-zieht-rolle"); document.querySelectorAll(".ws-ziel.ueber").forEach(x => x.classList.remove("ueber")); });
  const zielVon = e => e.target.closest && (e.target.closest("[data-ws-drop]") || (e.target.closest("[data-ws-feld]") ? e.target.closest("[data-ws-feld]") : null));
  document.addEventListener("dragover", e => {
    const z = zielVon(e); if(!z) return;
    e.preventDefault(); e.dataTransfer.dropEffect = "copy";
    document.querySelectorAll(".ws-ziel.ueber").forEach(x => x !== z && x.classList.remove("ueber"));
    if(z.classList.contains("ws-ziel")) z.classList.add("ueber");
  });
  document.addEventListener("drop", e => {
    const z = zielVon(e); if(!z) return;
    e.preventDefault();
    const [art, id] = String(e.dataTransfer.getData("text/plain") || "").split(":");
    if(!["rute", "rolle"].includes(art) || !id) return;
    const i = +(z.dataset.wsDrop ?? z.dataset.wsFeld);
    ablegen(i, art, id);
    document.body.classList.remove("ws-zieht", "ws-zieht-rute", "ws-zieht-rolle");
    neuZeichnen();
  });
}
