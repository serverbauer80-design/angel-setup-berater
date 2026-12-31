/* ============================================================
   Schnellfang per Sprache
   „Barsch, 28, Gummifisch“ sagen – die App füllt den Fang vor.
   Erkennung: Sprachdienst des Browsers (je nach Handy über Apple
   oder Google, braucht dann Empfang). Gibt es ihn nicht, geht
   dasselbe Feld über das Mikrofon der Tastatur oder getippt.
   fangAusText() ist reine Textauswertung ohne Netz.
   ============================================================ */
import { blatt } from "./edit.js";
import { meineKoeder } from "./koeder.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const de = n => String(n).replace(".", ",");
export const MIKRO = `<svg class="mikro" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>`;

/* ---------- Zahlwörter ---------- */
const ZAHLWORT = (() => {
  const e = ["", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
  const z = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
  const m = { eins: 1, zwo: 2, hundert: 100 };
  const wort = n => n < 20 ? e[n] : (n % 10 ? e[n % 10] + "und" : "") + z[Math.floor(n / 10)];
  for(let n = 2; n < 100; n++) m[wort(n)] = n;
  for(let n = 1; n < 100; n++){ const w = n === 1 ? "eins" : wort(n); m["hundert" + w] = m["einhundert" + w] = 100 + n; }
  m.einhundert = 100;
  return m;
})();

/* ---------- Wörter ---------- */
const FISCHWORT = [
  ["zander", "zander|zandern|sander"], ["hecht", "hechte?n?"], ["barsch", "barsche?n?|flussbarsche?|egli"],
  ["meerforelle", "meerforellen?|mefos?"], ["forelle", "forellen?|regenbogenforellen?|bachforellen?|lachsforellen?|refos?"],
  ["rapfen", "rapfen|schied"], ["doebel", "döbel|dübel|aitel"], ["aal", "aale?|aal"], ["quappe", "quappen?|rutten?|trüschen?"],
  ["karpfen", "karpfen|spiegelkarpfen|schuppenkarpfen"], ["schleie", "schleien?"], ["rotauge", "rotaugen?|plötzen?"],
  ["wels", "welse?|waller"], ["dorsch", "dorsche?n?"], ["hering", "heringe?n?|makrelen?"], ["wolfsbarsch", "wolfsbarsche?"],
  ["flunder", "flundern?|schollen?|butt|plattfische?"], ["hornhecht", "hornhechte?"]
];
const ANDERE = [["Brasse", "brassen?|brachsen?"], ["Rotfeder", "rotfedern?"], ["Kaulbarsch", "kaulbarsche?"], ["Güster", "güstern?"], ["Grundel", "grundeln?"],
  ["Karausche", "karauschen?"], ["Barbe", "barben?"], ["Ukelei", "ukeleis?"], ["Saibling", "saiblinge?"], ["Stör", "störe?"], ["Aland", "alande?"]];
const VOR = "(?<![a-zäöüß0-9])", NACH = "(?![a-zäöüß])";
const KOEDERWORT = new RegExp(VOR + "([a-zäöüß]*(?:gummifische?|gummiköder|wobbler|spinner|blinker|köderfisch|jerkbait|jerk|chatterbait|chatter|spinnerbait|swimbait|crankbait|softbait|twister|shad|jigkopf|jigspinner|creature|pintail|popper|stickbait|pilker|tauwurm|tauwürmer|rotwurm|wattwurm|wattwürmer|wurm|würmer|maden?|mais|boilies?|pellets?|spoon|streamer|krebs|garnele|fetzen|heringspaternoster|paternoster)|teig|fliege|gummi|bienenmaden?)" + NACH);

function findeFisch(t, ab = 0){
  let best = null;
  const pruefe = (muster, wert) => { const m = new RegExp(VOR + "(?:" + muster + ")" + NACH).exec(t.slice(ab)); if(m && (!best || m.index + ab < best.i)) best = { ...wert, i: m.index + ab, n: m[0].length }; };
  FISCHWORT.forEach(([id, m]) => pruefe(m, { fischId: id }));
  ANDERE.forEach(([name, m]) => pruefe(m, { andere: name }));
  return best;
}

/* Köder aus der eigenen Sammlung: zwei Namensteile oder ein eindeutiger */
const ALLGEMEIN = /^(shad|bait|softbait|swimbait|street|fisch|gummifisch|barsch|zander|hecht|forelle|spinner|blinker|wobbler|jerk|spoon|paddler|creature)$/;
function sammlungsKoeder(t){
  let liste = []; try { liste = meineKoeder(); } catch(e){}
  const teile = liste.map(k => ({ name: k.name, w: [...new Set(String(k.name).toLowerCase().split(/[^a-zäöüß0-9ø]+/).filter(x => x.length >= 3 && !/^\d/.test(x)))] }));
  const haeufig = {}; teile.forEach(k => k.w.forEach(w => haeufig[w] = (haeufig[w] || 0) + 1));
  let best = null;
  teile.forEach(k => {
    const da = k.w.map(w => ({ w, i: t.search(new RegExp(VOR + w + NACH)) })).filter(x => x.i >= 0);
    const eindeutig = da.some(x => x.w.length >= 5 && haeufig[x.w] === 1 && !ALLGEMEIN.test(x.w));
    if((da.length >= 2 && da.some(x => !ALLGEMEIN.test(x.w))) || eindeutig){
      const i = Math.min(...da.map(x => x.i)), ende = Math.max(...da.map(x => x.i + x.w.length));
      if(!best || da.length > best.n) best = { name: k.name, i, ende, n: da.length };
    }
  });
  return best;
}

const zahlen = (t) => [...t.matchAll(/(?<![\d.,:])(\d{1,3}(?:[.,]\d+)?)\s*(cm|zentimeter|er(?![a-zäöüß]))?(?![\d:]|[.,]\d)/g)]
  .map(m => ({ n: parseFloat(m[1].replace(",", ".")), cm: !!m[2], i: m.index, l: m[0].length }));

/* Gesprochener Satz → { fischId | andere, laenge, gewicht, koeder, zurueck, uhrzeit } */
export function fangAusText(roh){
  const r = {};
  let t = " " + String(roh || "").replace(/\s+/g, " ").trim() + " ";
  t = t.replace(/[A-Za-zÄÖÜäöüß]+/g, w => ZAHLWORT[w.toLowerCase()] ?? w);
  t = t.replace(/(\d+)\s+komma\s+(\d+)/gi, "$1,$2");
  const nimm = (re, fn) => { t = t.replace(re, (...a) => { const x = fn(...a); return x === false ? a[0] : " , "; }); };

  nimm(/(?:\bum\s+)?(\d{1,2})(?:[:.](\d{2}))?\s*uhr(?:\s+(\d{1,2})(?!\s*(?:cm|zenti|kilo|kg|g\b|gramm)))?/i, (_, h, m1, m2) => {
    if(+h > 23 || +(m1 || m2 || 0) > 59) return false;
    r.uhrzeit = String(+h).padStart(2, "0") + ":" + String(m1 || m2 || 0).padStart(2, "0");
  });
  nimm(/(?:nicht\s+zurück\s?gesetzt|mitgenommen|entnommen|abgeschlagen)/i, () => { r.zurueck = false; });
  nimm(/(?:wieder\s+)?(?:zurück\s?gesetzt|zurück\s+ins\s+wasser|released?|schwimmt\s+wieder|freigelassen)/i, () => { if(r.zurueck === undefined) r.zurueck = true; else return false; });
  /* „1 Meter 10“, „1,10 m“ */
  nimm(/(?<![\d,.])(1|einen|ein|2)(?:[.,](\d{1,2}))?\s*(?:meter|m)(?![a-zäöüß])(?:\s+(\d{1,2})(?!\s*(?:kilo|kg|g\b|gramm|,\d)))?/i, (_, m, k, c) => {
    r.laenge = (m === "2" ? 200 : 100) + (k ? +k.padEnd(2, "0") : +(c || 0));
  });
  nimm(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilo(?:gramm)?)(?![a-zäöüß])(?:\s+(\d{3})(?:\s*(?:g|gramm))?(?![a-zäöüß\d]))?/i, (_, k, g) => { r.gewicht = parseFloat(k.replace(",", ".")) + (g ? +g / 1000 : 0); });
  nimm(/(\d+(?:[.,]\d+)?)\s*(?:pfund|pfünder)(?![a-zäöüß])/i, (_, p) => { if(r.gewicht) return false; r.gewicht = parseFloat(p.replace(",", ".")) / 2; });

  let k = t.toLowerCase();
  /* Köder suchen */
  const eigen = sammlungsKoeder(k), wort = KOEDERWORT.exec(k);
  let von = -1;
  if(eigen) von = eigen.i; else if(wort) von = wort.index;
  const davor = /(?<![a-zäöüß])(?:auf|mit)\s+(?:(?:einem|einen|nem|den|dem)\s+)?(?!\d)/g;
  let m; while((m = davor.exec(k))){
    const ende = m.index + m[0].length;
    if(von < 0 || (ende <= von && k.slice(ende, von).trim().split(/\s+/).length <= 3 && !/[,\d]/.test(k.slice(ende, von)))){ von = ende; break; }
  }
  /* Fischart: vor dem Köder, sonst dahinter („Gummifisch, Barsch 28“) */
  let f = findeFisch(von >= 0 ? k.slice(0, von) : k), bis = k.length;
  if(!f && von >= 0){ f = findeFisch(k, von + (wort && wort.index >= von ? wort.index - von + wort[0].length : 1)); if(f) bis = f.i; }
  if(f){ if(f.fischId) r.fischId = f.fischId; else r.andere = f.andere; }

  /* Gramm gehört nur vor dem Köder zum Fisch, dahinter ist es das Ködergewicht */
  const kopfEnde = von >= 0 ? von : k.length;
  let fischTeil = k.slice(0, kopfEnde) + (bis < k.length ? " " + k.slice(bis) : "");
  fischTeil = fischTeil.replace(/(\d+)\s*(?:g|gramm)(?![a-zäöüß])/, (_, g) => { if(!r.gewicht) r.gewicht = +g / 1000; return " "; });

  let koederText = von >= 0 ? t.slice(von, bis) : "";
  if(r.laenge === undefined){
    const fPos = f && f.i < kopfEnde ? f.i : -1;
    const z = zahlen(fischTeil).filter(x => x.n >= 3 && (x.cm || x.n > 5 || x.i > fPos));
    const treffer = z.find(x => x.cm) || z[0];
    if(treffer) r.laenge = treffer.n;
    else if(koederText){
      /* „Barsch Gummifisch 10 cm 28 cm“: die letzte Zahl ist der Fisch; eine einzelne nur, wenn sie zu groß für den Köder ist */
      const kz = zahlen(koederText.replace(/\d+(?:[.,]\d+)?\s*(?:g|gramm)(?![a-zäöüß])/gi, x => "x".repeat(x.length)));
      const x = kz.length > 1 ? kz[kz.length - 1] : kz[0] && kz[0].n >= 20 ? kz[0] : null;
      if(x){ r.laenge = x.n; koederText = koederText.slice(0, x.i) + koederText.slice(x.i + x.l); }
    }
  }
  if(eigen) r.koeder = eigen.name;
  else {
    koederText = koederText.replace(/\s*,\s*(?=,|$)/g, " ").replace(/\s+,/g, ",").replace(/\s+/g, " ").replace(/^[\s,.]+|[\s,.]+$/g, "").replace(/\s+(?:und|gefangen|gebissen|auf|mit)$/i, "");
    if(koederText.length > 2) r.koeder = koederText[0].toUpperCase() + koederText.slice(1);
  }
  if(r.laenge !== undefined && (r.laenge <= 0 || r.laenge > 300)) delete r.laenge;
  if(r.gewicht !== undefined){ r.gewicht = Math.round(r.gewicht * 1000) / 1000; if(r.gewicht <= 0 || r.gewicht > 100) delete r.gewicht; }
  return r;
}

const artName = r => r.andere || (r.fischId ? (FISCHE.find(f => f.id === r.fischId) || {}).name : "") || "";
function erkanntHTML(r, text){
  if(!text.trim()) return `<p class="hinweis-klein">Beispiele: „Barsch, 28, Gummifisch“ · „Hecht 72 Zentimeter, 2,5 Kilo, auf Wobbler, zurückgesetzt“</p>`;
  const z = [["Fischart", artName(r)], ["Länge", r.laenge !== undefined ? de(r.laenge) + " cm" : ""], ["Gewicht", r.gewicht !== undefined ? de(r.gewicht) + " kg" : ""],
    ["Köder", r.koeder || ""], ["Uhrzeit", r.uhrzeit || ""], ["Zurückgesetzt", r.zurueck === undefined ? "" : r.zurueck ? "ja" : "nein"]];
  return `<dl class="sp-liste">${z.filter(([k, w], i) => w || i < 2).map(([k, w]) => `<div><dt>${k}</dt><dd${w ? "" : ` class="fehlt"`}>${esc(w || "nicht erkannt")}</dd></div>`).join("")}</dl>`;
}

/* ---------- Dialog ---------- */
const Erkennung = () => window.SpeechRecognition || window.webkitSpeechRecognition || null;

/* fertig(r) bekommt die erkannten Angaben, danach öffnet sich das Fang-Formular */
export function schnellfangOeffnen(fertig){
  const R = Erkennung();
  let rec = null, laeuft = false, basis = "", offen = true;
  const dlg = blatt("Fang ansagen", `
    <button type="button" class="sp-knopf" data-sp-start>${MIKRO}<span></span></button>
    <p class="sp-status" role="status"></p>
    <label class="feld"><span>Verstanden (kannst du auch tippen)</span><textarea name="text" id="f-sptext" rows="2" placeholder="Barsch, 28, Gummifisch" autocomplete="off"></textarea></label>
    <div class="sp-erkannt"></div>
    <div class="blatt-akt"><button type="submit" class="knopf prim">Weiter zum Fang</button></div>`,
    fd => {
      const text = String(fd.get("text") || "");
      const r = fangAusText(text);
      if(!text.trim()) return "Sag oder tippe erst, was du gefangen hast.";
      setTimeout(() => fertig(r), 50);
      return null;
    });
  const q = s => dlg.querySelector(s);
  const form = q("form"), feld = q("textarea"), knopf = q(".sp-knopf"), status = q(".sp-status");
  const zeige = () => { q(".sp-erkannt").innerHTML = erkanntHTML(fangAusText(feld.value), feld.value); };
  const stand = (an, text) => { laeuft = an; knopf.classList.toggle("an", an); knopf.querySelector("span").textContent = an ? "Ich höre zu …" : feld.value.trim() ? "Nochmal sprechen" : "Sprechen"; if(text !== undefined) status.textContent = text; };
  const ohneDienst = text => { knopf.hidden = true; status.textContent = text + " Tippe ins Feld und nutze das Mikrofon auf deiner Tastatur."; };
  const stopp = () => { offen = false; if(rec){ try { rec.abort(); } catch(e){} rec = null; } };
  dlg.addEventListener("close", stopp, { once: true });

  function start(){
    if(laeuft){ try { rec.stop(); } catch(e){} return; }
    basis = feld.value.trim();
    let fehler = "", getippt = false, neu = "";
    const eigene = rec = new R();
    rec.lang = "de-DE"; rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
    const beiTippen = () => { getippt = true; };
    feld.addEventListener("input", beiTippen);
    rec.onresult = e => {
      if(!offen || getippt) return;
      neu = [...e.results].map(x => x[0].transcript).join(" ").trim();
      /* Neue Ansage mit Fischart ersetzt die alte, sonst ergänzt sie. Maße kommen nach vorn,
         damit „12 Zentimeter“ nicht als Köderlänge zählt */
      const f = fangAusText(neu);
      feld.value = !basis || f.fischId || f.andere ? neu : f.koeder ? basis + ", " + neu : neu + ", " + basis;
      zeige();
    };
    rec.onerror = e => { fehler = e.error; };
    rec.onend = () => {
      feld.removeEventListener("input", beiTippen);
      if(!offen || rec !== eigene) return;
      stand(false, "");
      if(["not-allowed", "service-not-allowed", "language-not-supported", "audio-capture"].includes(fehler))
        return ohneDienst(fehler === "not-allowed" ? "Das Mikrofon ist für die App nicht freigegeben." : "Die Spracherkennung geht auf diesem Gerät hier nicht.");
      if(fehler === "network"){ status.textContent = "Kein Empfang für die Spracherkennung. Tippe kurz ein, was du gefangen hast."; return; }
      if(!neu){ status.textContent = "Nichts verstanden. Versuch es nochmal, möglichst nah am Mikrofon."; return; }
      const r = fangAusText(feld.value);
      if((r.fischId || r.andere) && r.laenge !== undefined && !getippt){ form.requestSubmit(); return; }
      status.textContent = !(r.fischId || r.andere) ? "Die Fischart habe ich nicht erkannt. Sag sie nochmal oder geh weiter." : "Die Länge fehlt noch. Sag nur die Zentimeter oder geh weiter.";
    };
    try { rec.start(); stand(true, "Art, Länge und Köder nennen."); }
    catch(e){ stand(false); ohneDienst("Die Spracherkennung ließ sich nicht starten."); }
  }
  feld.addEventListener("input", () => { zeige(); if(!laeuft) stand(false); });
  knopf.addEventListener("click", start);
  zeige();
  if(R){ stand(false, ""); start(); } else ohneDienst("Dieser Browser hat keine eigene Spracherkennung.");
}
