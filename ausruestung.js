/* ============================================================
   Ausrüstung aus der App (gemeinsam für alte und neue Oberfläche)

   Bis zur ersten Änderung in der App gilt der Stand aus data.js
   (RUTEN, ROLLEN, AKTUELL). Sobald du in der App etwas umbaust,
   anlegst, änderst oder verkaufst, wird der komplette Stand unter
   "ausruestung_v1" gespeichert (und per Login synchronisiert) – ab
   dann ist DAS die Wahrheit, data.js nur noch die Ausgangsbasis.

   Beim Laden werden RUTEN, ROLLEN und AKTUELL an Ort und Stelle
   mit dem gespeicherten Stand neu gefüllt. Der übrige Code beider
   Apps arbeitet unverändert mit diesen drei Globals.
   Verkaufte Ruten/Rollen stehen im Archiv, nicht in den Globals.

   Muss nach data.js und vor app.js / neu/js geladen werden.
   ============================================================ */
const AUSR = (function(){
  const KEY = "ausruestung_v1";
  const kopie = o => JSON.parse(JSON.stringify(o));

  /* Abgeleitete Textfelder, die verknuepfe() in data.js an die Setups hängt */
  const ABGELEITET = ["rute", "rolle", "schnur"];

  function setupRoh(s){
    const o = kopie(s);
    ABGELEITET.forEach(k => delete o[k]);
    return o;
  }

  /* Stand aus data.js einfrieren, bevor irgendetwas überschrieben wird */
  const CODE = {
    version: 1,
    geaendert: null,
    ruten: RUTEN.map(r => ({ ...kopie(r), status: "aktiv" })),
    rollen: ROLLEN.map(r => ({ ...kopie(r), status: "aktiv", schnurInfo: parseSchnur(r.schnur), schnurVerlauf: [] })),
    setups: Object.fromEntries(Object.values(AKTUELL).map(s => [s.key, setupRoh(s)]))
  };

  /* ---------- Schnur ---------- */
  function schnurArt(t){
    t = String(t || "").toLowerCase();
    if(/vorbespult/.test(t)) return "";
    if(/fluoro|\bfc\b/.test(t) && !/geflocht|braid/.test(t)) return "fc";
    if(/geflocht|braid|x8/.test(t)) return "geflecht";
    if(/mono|gtm/.test(t)) return "mono";
    return "";
  }
  function parseSchnur(text){
    const t = String(text || "");
    const dm = (t.match(/0,\d{2,3}/) || [""])[0];
    const lm = t.match(/(\d{2,4})\s*m(?!m)\b/);
    let bez = dm ? t.split(dm)[0] : t.split(/ [–·(]/)[0];
    bez = bez.replace(/\s+$/, "").replace(/[–·,]$/, "").trim();
    const info = { bezeichnung: bez, art: schnurArt(t), dm, laenge: lm ? +lm[1] : null, seit: null };
    const kg = t.match(/(\d+(?:,\d+)?)\s*kg\b/);          // Tragkraft laut Hersteller, falls im Text genannt
    if(kg) info.tragkraft = parseFloat(kg[1].replace(",", "."));
    return info;
  }
  const ART_TEXT = { geflecht: "geflochten", mono: "monofil", fc: "Fluorocarbon" };
  function schnurText(i){
    if(!i) return "";
    const bez = (i.bezeichnung || "").trim();
    const artSchon = /geflocht|braid|mono|fluoro|\bfc\b/i.test(bez);
    let t = bez;
    if(i.dm) t += (t ? " " : "") + i.dm + " mm";
    if(i.art && !artSchon) t += ` (${ART_TEXT[i.art] || i.art})`;
    if(i.laenge) t += ` · ${i.laenge} m`;
    return t.trim();
  }

  /* ---------- Laden / Speichern ---------- */
  function lies(){
    try { const s = JSON.parse(localStorage.getItem(KEY)); return (s && s.version === 1 && Array.isArray(s.ruten)) ? s : null; }
    catch(e){ return null; }
  }
  let gespeichert = lies();

  /* Aktueller Gesamtstand (gespeichert oder aus dem Code), immer als Kopie */
  function stand(){ return kopie(gespeichert || CODE); }

  /* ---------- Tragkraft schätzen ----------
     Grobe Richtwerte aus Durchmesser und Schnurart, wenn keine Herstellerangabe
     eingetragen ist. Geflecht-Durchmesser sind je Marke kaum vergleichbar –
     deshalb immer als „geschätzt“ gekennzeichnet. */
  function schaetzeTragkraft(art, dm){
    const d = typeof dm === "number" ? dm : parseFloat(String(dm || "").replace(",", "."));
    if(!d || !art) return null;
    if(art === "geflecht") return Math.round(d * 75 * 10) / 10;      // 0,10 ≈ 7,5 kg · 0,16 ≈ 12 kg
    if(art === "mono")     return Math.round(d * d * 90 * 10) / 10;  // 0,20 ≈ 3,6 kg · 0,35 ≈ 11 kg
    if(art === "fc")       return Math.round(d * d * 75 * 10) / 10;  // Fluorocarbon etwas schwächer
    return null;
  }
  /* Tragkraft der aktuellen Schnur: eingetragen oder geschätzt */
  function tragkraft(rolle){
    if(!rolle) return null;
    const i = rolle.schnurInfo || parseSchnur(rolle.schnur);
    if(i.tragkraft) return { kg: +i.tragkraft, quelle: "eingetragen" };
    const kg = schaetzeTragkraft(i.art || schnurArt(rolle.schnur), i.dm);
    return kg ? { kg, quelle: "geschätzt" } : null;
  }

  /* Vorbelegung aus data.js (GERAET_VORGABE) für Felder, die noch fehlen */
  function ergaenze(){
    const V = typeof GERAET_VORGABE !== "undefined" ? GERAET_VORGABE : { ruten: {}, rollen: {} };
    RUTEN.forEach(r => {
      const v = V.ruten[r.id];
      if(!v) return;
      if(r.aktion === undefined && v.aktion){ r.aktion = v.aktion; r.aktionQuelle = v.quelle || "geschätzt"; if(v.notiz) r.aktionNotiz = v.notiz; }
      if(r.feederspitze === undefined && v.feederspitze !== undefined) r.feederspitze = v.feederspitze;
      ["modell", "artNr", "ean"].forEach(k => { if(r[k] === undefined && v[k]) r[k] = v[k]; });
    });
    ROLLEN.forEach(r => {
      const v = V.rollen[r.id];
      if(!v) return;
      ["modell", "artNr", "ean"].forEach(k => { if(r[k] === undefined && v[k]) r[k] = v[k]; });
      if(r.salzwasser === undefined && v.salzwasser !== undefined){ r.salzwasser = v.salzwasser; r.salzQuelle = v.quelle || ""; }
    });
  }

  /* Globals RUTEN / ROLLEN / AKTUELL mit einem Stand füllen (nur aktive Teile) */
  function wendeAn(s){
    const ruten  = s.ruten.filter(r => r.status !== "verkauft");
    const rollen = s.rollen.filter(r => r.status !== "verkauft");
    const rById  = Object.fromEntries(ruten.map(r => [r.id, r]));
    const roById = Object.fromEntries(rollen.map(r => [r.id, r]));

    RUTEN.length = 0;  ruten.forEach(r => RUTEN.push(kopie(r)));
    ROLLEN.length = 0; rollen.forEach(r => { const o = kopie(r); delete o.schnurVerlauf; ROLLEN.push(o); });
    ergaenze();
    Object.keys(AKTUELL).forEach(k => delete AKTUELL[k]);

    Object.values(s.setups).forEach(roh => {
      const rute = rById[roh.ruteId];
      if(!rute) return;                         // Rute verkauft -> Setup im Archiv
      const o = kopie(roh);
      const rolle = o.rolleId ? roById[o.rolleId] : null;
      if(o.rolleId && !rolle) o.rolleId = null; // Rolle verkauft
      if(!o.rolleId && o.kategorie !== "stippe" && !o.rolleText){
        o.rolleText = "⚠️ noch keine Rolle montiert";
        o.schnurText = "⚠️ noch nicht bespult";
        o.unvollstaendig = true;
      }
      if(o.rolleId){ delete o.rolleText; delete o.schnurText; o.unvollstaendig = false; }
      o.rute   = rute.text;
      o.rolle  = rolle ? rolle.text : (o.rolleText || "");
      o.schnur = rolle ? rolle.schnur : (o.schnurText || "");
      AKTUELL[o.key] = o;
    });
  }

  const hoerer = new Set();
  function melde(quelle){ hoerer.forEach(fn => { try { fn(quelle); } catch(e){ console.error(e); } }); }

  /* Neuen Stand übernehmen: speichern, Globals neu füllen, Bescheid sagen */
  function speichere(s, quelle){
    s.version = 1;
    s.geaendert = new Date().toISOString();
    gespeichert = kopie(s);
    try { localStorage.setItem(KEY, JSON.stringify(gespeichert)); } catch(e){}
    wendeAn(gespeichert);
    melde(quelle || "lokal");
  }

  /* Stand von einem anderen Gerät: nur übernehmen, wenn er neuer ist.
     Gibt "neu" (übernommen), "aelter" (lokal ist neuer -> pushen) oder "gleich" zurück. */
  function vonRemote(r){
    if(!r || r.version !== 1 || !Array.isArray(r.ruten)) return "gleich";
    const lokal = gespeichert ? gespeichert.geaendert || "" : "";
    const fern = r.geaendert || "";
    if(fern === lokal) return "gleich";
    if(lokal && fern < lokal) return "aelter";
    gespeichert = kopie(r);
    try { localStorage.setItem(KEY, JSON.stringify(gespeichert)); } catch(e){}
    wendeAn(gespeichert);
    melde("remote");
    return "neu";
  }

  /* Andere Tabs derselben Domain */
  window.addEventListener("storage", e => {
    if(e.key !== KEY) return;
    gespeichert = lies();
    wendeAn(gespeichert || CODE);
    melde("tab");
  });

  /* Wartungs-/Schnurdaten hängen in schnur_v1 am Setup – beim ersten Speichern
     das Datum an die Rolle übernehmen, damit es beim Umbauen mitwandert. */
  function ersteSchnurDaten(s){
    let sc = {};
    try { sc = JSON.parse(localStorage.getItem("schnur_v1")) || {}; } catch(e){}
    Object.values(s.setups).forEach(set => {
      const r = s.rollen.find(x => x.id === set.rolleId);
      if(r && r.schnurInfo && !r.schnurInfo.seit && sc[set.key]) r.schnurInfo.seit = sc[set.key];
    });
  }

  /* ---------- Wartung und Montage-Verlauf ----------
     Die Wartung gehört zur Rolle, nicht zur Rute: rolle.wartung (Datum oder null).
     Fehlt das Feld noch, gilt der alte Eintrag am Setup (wartung_v1).
     rolle.montage merkt sich, wann die Rolle auf welchem Setup saß
     ([{ setup, seit }], seit null = von Anfang an) – damit zählen Angeltage
     für die Rolle, die an dem Tag wirklich dran war. */
  function heuteLokal(){ const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  const sitzplan = s => Object.fromEntries(Object.values(s.setups).filter(x => x.rolleId).map(x => [x.rolleId, x.key]));
  function montageMerken(vor, s){
    const nach = sitzplan(s), heute = heuteLokal();
    let alt = {};
    try { alt = JSON.parse(localStorage.getItem("wartung_v1")) || {}; } catch(e){}
    s.rollen.forEach(r => {
      const a = vor[r.id] || null, n = nach[r.id] || null;
      if(a === n) return;
      if(r.wartung === undefined) r.wartung = (a && alt[a]) || null;
      const h = r.montage = r.montage || [{ setup: a, seit: null }];
      const l = h.length;
      /* am selben Tag wieder zurückgebaut: als wäre nichts gewesen */
      if(l > 1 && h[l - 1].seit === heute && h[l - 2].setup === n) h.pop();
      else h.push({ setup: n, seit: heute });
    });
  }
  /* Saß die Rolle an diesem Tag auf dem Setup? Am Umbautag zählen beide Ruten. */
  function sassAuf(rolle, setupKey, datum){
    const h = rolle.montage;
    if(!h || !h.length){ const s = AKTUELL[setupKey]; return !!s && s.rolleId === rolle.id; }
    return h.some((x, i) => x.setup === setupKey && (!x.seit || x.seit <= datum) && (!h[i + 1] || datum <= h[i + 1].seit));
  }
  /* Wartungsdatum der Rolle auf einem Setup; Stippen ohne Rolle behalten den Eintrag am Setup */
  function wartungVon(setupKey, amSetup){
    const s = AKTUELL[setupKey];
    const r = s && s.rolleId ? ROLLEN.find(x => x.id === s.rolleId) : null;
    if(r) return (r.wartung !== undefined ? r.wartung : amSetup) || null;
    return s && s.kategorie === "stippe" ? amSetup || null : null;
  }

  function id(prefix){ return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  const meterText = v => String(Number(v).toFixed(2)).replace(".", ",") + " m";
  const komma = v => String(v).replace(".", ",");

  function ruteText(r){
    const teile = [r.name];
    if(r.laenge) teile.push(meterText(r.laenge));
    if(r.wg) teile.push(`WG ${komma(r.wg[0])}–${komma(r.wg[1])} g`);
    if(r.details) teile.push(r.details);
    return teile.join(" · ");
  }
  function setupName(rute, zusatz){
    return `${rute.name}${rute.laenge ? " · " + meterText(rute.laenge) : ""}${zusatz ? ` (${zusatz})` : ""}`;
  }

  /* ---------- Änderungen ----------
     Jede Funktion arbeitet auf einem frischen Stand und speichert ihn. */
  function aendere(fn){
    const s = stand();
    if(!gespeichert) ersteSchnurDaten(s);
    const vor = sitzplan(s);
    const ergebnis = fn(s);
    montageMerken(vor, s);
    speichere(s);
    return ergebnis;
  }

  const api = {
    KEY, CODE,
    stand, wendeAn, speichere, vonRemote,
    gespeichert: () => gespeichert ? kopie(gespeichert) : null,
    beiAenderung: fn => hoerer.add(fn),
    parseSchnur, schnurText, schnurArt, ruteText, setupName, tragkraft, schaetzeTragkraft,
    sassAuf, wartungVon,
    vorgabeRute: id => (typeof GERAET_VORGABE !== "undefined" && GERAET_VORGABE.ruten[id]) || null,

    /* Rolle auf ein Setup setzen (null = abnehmen). Sitzt sie woanders, wird sie dort abgenommen.
       Rückgabe: Schlüssel des Setups, von dem sie kam (oder null). */
    montiere(setupKey, rolleId){
      return aendere(s => {
        let vorher = null;
        if(rolleId) Object.values(s.setups).forEach(x => { if(x.rolleId === rolleId && x.key !== setupKey){ x.rolleId = null; delete x.unvollstaendig; vorher = x.key; } });
        const ziel = s.setups[setupKey];
        if(!ziel) return vorher;
        ziel.rolleId = rolleId || null;
        if(rolleId){ delete ziel.rolleText; delete ziel.schnurText; ziel.unvollstaendig = false; }
        else { delete ziel.rolleText; delete ziel.schnurText; }
        return vorher;
      });
    },

    /* Mehrere Umbauten auf einmal (Werkstatt der alten App): { ruteId: rolleId|null } */
    montiereNachRute(plan){
      return aendere(s => {
        const setupVonRute = Object.fromEntries(Object.values(s.setups).map(x => [x.ruteId, x]));
        Object.entries(plan).forEach(([ruteId, rolleId]) => {
          const x = setupVonRute[ruteId];
          if(!x || (x.rolleId || null) === (rolleId || null)) return;
          x.rolleId = rolleId || null;
          delete x.rolleText; delete x.schnurText; x.unvollstaendig = !rolleId;
        });
      });
    },

    neueRute(d){
      return aendere(s => {
        const r = { id: id("r_"), name: d.name, kategorie: d.kategorie, laenge: d.laenge || null, status: "aktiv",
          aktion: d.aktion || null, aktionQuelle: "du", feederspitze: !!d.feederspitze };
        if(d.wg) r.wg = d.wg;
        r.details = d.details || "";
        r.modell = d.modell || ""; r.artNr = d.artNr || ""; r.ean = d.ean || "";
        r.text = ruteText(r);
        s.ruten.push(r);
        const key = id("setup_");
        s.setups[key] = { key, kategorie: d.kategorie, name: setupName(r, d.zusatz), ruteId: r.id, rolleId: null,
          vorfach: "", extra: "", einsatz: d.einsatz || "" };
        if(d.kategorie === "stippe"){ s.setups[key].rolleText = "keine Rolle nötig – Schnur fest an der Rutenspitze"; s.setups[key].schnurText = ""; }
        return key;
      });
    },

    neueRolle(d){
      return aendere(s => {
        const info = { bezeichnung: d.schnur?.bezeichnung || "", art: d.schnur?.art || "", dm: d.schnur?.dm || "", laenge: d.schnur?.laenge || null, seit: d.schnur?.seit || null, tragkraft: d.schnur?.tragkraft || null };
        const r = { id: id("ro_"), name: d.name, groesse: d.groesse, freilauf: !!d.freilauf, status: "aktiv", salzwasser: d.salzwasser ?? null,
          text: [d.name, d.details].filter(Boolean).join(" · "), details: d.details || "", modell: d.modell || "", artNr: d.artNr || "", ean: d.ean || "",
          schnurInfo: info, schnur: schnurText(info), schnurVerlauf: [], wartung: d.wartung || null };
        s.rollen.push(r);
        return r.id;
      });
    },

    aendereRute(ruteId, d){
      aendere(s => {
        const r = s.ruten.find(x => x.id === ruteId); if(!r) return;
        const set = Object.values(s.setups).find(x => x.ruteId === ruteId);
        Object.assign(r, { name: d.name, laenge: d.laenge || null });
        if(d.aktion !== undefined){ if(d.aktion){ r.aktion = d.aktion; r.aktionQuelle = "du"; } else { r.aktion = null; r.aktionQuelle = "du"; } }
        if(d.feederspitze !== undefined) r.feederspitze = !!d.feederspitze;
        if(d.wg) r.wg = d.wg; else delete r.wg;
        if(d.details !== undefined) r.details = d.details;
        ["modell", "artNr", "ean"].forEach(k => { if(d[k] !== undefined) r[k] = d[k]; });
        r.text = d.textBehalten ? r.text : ruteText(r);
        if(set){
          set.kategorie = d.kategorie; r.kategorie = d.kategorie;
          set.name = setupName(r, d.zusatz);
          ["vorfach", "extra", "einsatz", "tippKompakt", "bewusst"].forEach(k => { if(d[k] !== undefined){ if(d[k]) set[k] = d[k]; else delete set[k]; } });
        }
      });
    },

    aendereRolle(rolleId, d){
      aendere(s => {
        const r = s.rollen.find(x => x.id === rolleId); if(!r) return;
        r.name = d.name; r.groesse = d.groesse; r.freilauf = !!d.freilauf;
        if(d.salzwasser !== undefined) r.salzwasser = d.salzwasser;
        if(d.wartung !== undefined) r.wartung = d.wartung || null;
        if(d.details !== undefined) r.details = d.details;
        ["modell", "artNr", "ean"].forEach(k => { if(d[k] !== undefined) r[k] = d[k]; });
        r.text = d.textBehalten ? r.text : [r.name, r.details].filter(Boolean).join(" · ");
      });
    },

    /* Rolle gewartet am … (null = Datum löschen) */
    setzeWartung(rolleId, datum){
      aendere(s => { const r = s.rollen.find(x => x.id === rolleId); if(r) r.wartung = datum || null; });
    },

    /* Neue Schnur aufspulen: alte wandert in den Verlauf */
    wechsleSchnur(rolleId, info){
      aendere(s => {
        const r = s.rollen.find(x => x.id === rolleId); if(!r) return;
        r.schnurVerlauf = r.schnurVerlauf || [];
        const alt = r.schnurInfo || parseSchnur(r.schnur);
        if(alt && (alt.bezeichnung || alt.dm)) r.schnurVerlauf.unshift({ ...alt, text: r.schnur, bis: info.seit || null });
        r.schnurInfo = { bezeichnung: info.bezeichnung || "", art: info.art || "", dm: info.dm || "", laenge: info.laenge || null, seit: info.seit || null, tragkraft: info.tragkraft || null };
        r.schnur = schnurText(r.schnurInfo);
      });
    },

    /* Tragkraft der aktuellen Schnur nachtragen (ohne Schnurwechsel) */
    setzeTragkraft(rolleId, kg){
      aendere(s => {
        const r = s.rollen.find(x => x.id === rolleId); if(!r) return;
        r.schnurInfo = r.schnurInfo || parseSchnur(r.schnur);
        r.schnurInfo.tragkraft = kg || null;
      });
    },

    /* Nur das Datum eintragen (gleiche Schnur neu aufgespult / Datum korrigiert) */
    setzeSchnurDatum(rolleId, datum){
      aendere(s => {
        const r = s.rollen.find(x => x.id === rolleId); if(!r) return;
        r.schnurInfo = r.schnurInfo || parseSchnur(r.schnur);
        r.schnurInfo.seit = datum || null;
      });
    },

    verkaufe(art, teilId, datum){
      return aendere(s => {
        const liste = art === "rute" ? s.ruten : s.rollen;
        const t = liste.find(x => x.id === teilId); if(!t) return;
        t.status = "verkauft"; t.verkauftAm = datum || new Date().toISOString().slice(0, 10);
        if(art === "rolle") Object.values(s.setups).forEach(x => { if(x.rolleId === teilId) x.rolleId = null; });
        if(art === "rute"){
          /* Die Rolle der verkauften Rute wird frei – sie bleibt bei dir */
          const set = Object.values(s.setups).find(x => x.ruteId === teilId);
          if(set && set.rolleId){ t.letzteRolle = set.rolleId; set.rolleId = null; }
        }
      });
    },

    zurueckholen(art, teilId){
      aendere(s => {
        const liste = art === "rute" ? s.ruten : s.rollen;
        const t = liste.find(x => x.id === teilId); if(!t) return;
        t.status = "aktiv"; delete t.verkauftAm; delete t.letzteRolle;
      });
    },

    /* Archiv für die Anzeige */
    archiv(){
      const s = stand();
      return { ruten: s.ruten.filter(r => r.status === "verkauft"), rollen: s.rollen.filter(r => r.status === "verkauft"), setups: s.setups };
    },
    rolleVoll(rolleId){ return stand().rollen.find(r => r.id === rolleId) || null; }
  };

  /* Einmalige Nachträge aus data.js (AUSR_NACHTRAG) in einen gespeicherten Stand übernehmen */
  function nachtragen(s){
    const liste = typeof AUSR_NACHTRAG !== "undefined" ? AUSR_NACHTRAG : [];
    let neu = false;
    const vor = sitzplan(s);
    s.nachtraege = s.nachtraege || [];
    liste.forEach(n => {
      if(s.nachtraege.includes(n.id)) return;
      s.nachtraege.push(n.id); neu = true;
      const r = CODE.ruten.find(x => x.id === n.ruteId);
      if(r && !s.ruten.some(x => x.id === r.id)) s.ruten.push(kopie(r));
      const ro = n.rolleId && CODE.rollen.find(x => x.id === n.rolleId);
      if(ro && !s.rollen.some(x => x.id === ro.id)) s.rollen.push(kopie(ro));
      const set = n.setupKey && CODE.setups[n.setupKey];
      if(set && !s.setups[set.key]) s.setups[set.key] = kopie(set);
      /* Rollen-/Rutentext aus dem Code übernehmen, solange er in der App nicht geändert wurde */
      [n.rolleText, ...(n.rolleTexte || [])].filter(Boolean).forEach(rt => {
        const rtNeu = CODE.rollen.find(x => x.id === rt.rolle), rtAlt = s.rollen.find(x => x.id === rt.rolle);
        if(!rtNeu || !rtAlt) return;
        if(rtAlt.text === rt.alt) rtAlt.text = rtNeu.text;
        if(rt.nameAlt && rtAlt.name === rt.nameAlt) rtAlt.name = rtNeu.name;
      });
      [n.ruteText, ...(n.ruteTexte || [])].filter(Boolean).forEach(ru => {
        const ruNeu = CODE.ruten.find(x => x.id === ru.rute), ruAlt = s.ruten.find(x => x.id === ru.rute);
        if(!ruNeu || !ruAlt) return;
        if(ruAlt.text === ru.alt) ruAlt.text = ruNeu.text;
        /* gespeicherte Aktion verwerfen -> es gilt wieder GERAET_VORGABE */
        /* falsche Artikelnummer verwerfen -> es gilt GERAET_VORGABE */
        if(ru.artNrAlt && ruAlt.artNr === ru.artNrAlt) delete ruAlt.artNr;
        if(ru.aktionVorgabe){ delete ruAlt.aktion; delete ruAlt.aktionQuelle; delete ruAlt.aktionNotiz; }
        if(ru.nameAlt && ruAlt.name === ru.nameAlt){
          ruAlt.name = ruNeu.name;
          Object.values(s.setups).filter(x => x.ruteId === ru.rute && x.name).forEach(x => { x.name = x.name.replace(ru.nameAlt, ruNeu.name); });
        }
      });
      /* Schnur nachtragen, solange die Rolle als unbespult gespeichert ist */
      const sn = n.schnur, snNeu = sn && CODE.rollen.find(x => x.id === sn.rolle), snAlt = sn && s.rollen.find(x => x.id === sn.rolle);
      if(snNeu && snAlt && !(snAlt.schnurInfo && snAlt.schnurInfo.dm) && (!snAlt.schnur || /nicht bespult/i.test(snAlt.schnur))){
        snAlt.schnur = snNeu.schnur; snAlt.schnurInfo = { ...kopie(snNeu.schnurInfo), seit: sn.seit || null };
      }
      /* Umsetzen: nur wenn die Rolle noch dort sitzt, wo sie laut Code war (oder frei ist), und das Ziel leer ist */
      const u = n.umsetzen, uz = u && s.setups[u.nach], uv = u && s.setups[u.von];
      const sitzt = u && Object.values(s.setups).find(x => x.rolleId === u.rolle);
      if(uz && !uz.rolleId && (!sitzt || sitzt.key === u.von) && s.rollen.some(x => x.id === u.rolle && x.status !== "verkauft")){
        if(uv && uv.rolleId === u.rolle){ uv.rolleId = null; delete uv.rolleText; delete uv.schnurText; }
        uz.rolleId = u.rolle; delete uz.rolleText; delete uz.schnurText; uz.unvollstaendig = false;
      }
      /* Rolle nur aufsetzen, wenn das Setup noch leer ist und die Rolle nirgends sitzt */
      const m = n.montiere, ziel = m && s.setups[m.setup];
      if(ziel && !ziel.rolleId && !Object.values(s.setups).some(x => x.rolleId === m.rolle) && s.rollen.some(x => x.id === m.rolle)){
        ziel.rolleId = m.rolle; delete ziel.rolleText; delete ziel.schnurText; ziel.unvollstaendig = false;
      }
    });
    if(neu) montageMerken(vor, s);
    return neu;
  }
  const _vonRemote = api.vonRemote;
  api.vonRemote = r => {
    const e = _vonRemote(r);
    if(e === "neu" && gespeichert){ const s = kopie(gespeichert); if(nachtragen(s)){ speichere(s, "nachtrag"); return "aelter"; } }
    return e;
  };

  if(gespeichert){
    const s = kopie(gespeichert);
    if(nachtragen(s)) speichere(s, "nachtrag"); else wendeAn(gespeichert);
  } else ergaenze();
  return api;
})();
