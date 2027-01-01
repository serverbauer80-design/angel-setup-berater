/* ============================================================
   Übungsplan (Wissen): Werfen, Köderführung, Bisse, Ausloten
   #wissen/ueben        -> Plan mit Fortschritt
   #wissen/ueben-<id>   -> eine Übung
   Fortschritt: extras.uebungen { id: { n, zuletzt, kann } } – wird mit
   dem Login abgeglichen. ids nie ändern.
   setups: welche deiner Kombis zur Übung passen.
   ============================================================ */
import { extras, extrasSetzen } from "./store.js";
import { alleSetups, heuteISO, datumDE, komma } from "./setups.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
const spinn = s => ["raubfisch", "forelle"].includes(s.kategorie) && s.laenge && s.laenge <= 3.1;
const TROCKEN = "Nur mit Übungsgewicht ohne Haken. Freie Fläche wählen, Abstand zu Menschen, Tieren und vor allem zu Stromleitungen halten.";

const BEREICHE = [
  { key: "werfen", titel: "Werfen", text: "geht auf jeder Wiese" },
  { key: "fuehrung", titel: "Köderführung", text: "am Wasser" },
  { key: "bisse", titel: "Bisse erkennen", text: "spüren und sehen" },
  { key: "loten", titel: "Ausloten", text: "den Grund kennenlernen" }
];
export const UEBUNGEN = [
  { id: "ueberkopf", bereich: "werfen", name: "Überkopfwurf", ort: "Wiese", dauer: 15, setups: spinn, gewicht: true,
    ziel: "Zehn gerade Würfe hintereinander, ohne Schnursalat.", sicher: TROCKEN,
    schritte: ["Gewicht 30–50 cm unter die Spitze hängen lassen. Schnur mit dem Zeigefinger halten und den Bügel öffnen.", "Über die Schulter schauen: Ist hinter dir frei?", "Rute zügig nach hinten bis etwa 1 Uhr, kurz warten, bis sie sich lädt.", "Nach vorn beschleunigen und bei etwa 11 Uhr stoppen. Genau dann den Finger lösen.", "Bügel von Hand schließen und die Schnur straffen, bevor du kurbelst."],
    fehler: "Fliegt es steil nach oben, lässt du zu früh los. Klatscht es vor dir auf, zu spät." },
  { id: "zielwurf", bereich: "werfen", name: "Zielwurf", ort: "Wiese", dauer: 15, setups: spinn, gewicht: true,
    ziel: "Sechs von zehn Würfen landen höchstens 2 m neben dem Ziel.", sicher: TROCKEN,
    schritte: ["Ein Handtuch in 15 m Entfernung auslegen.", "Zehn Würfe machen und die Treffer zählen.", "Blick und Rutenspitze zeigen beim Loslassen aufs Ziel.", "Klappt es, auf 20 m und dann auf 25 m gehen."],
    fehler: "Mehr Kraft macht den Wurf ungenau. Erst ruhig treffen, dann weiter werfen." },
  { id: "abbremsen", bereich: "werfen", name: "Sanft landen", ort: "Wiese oder Wasser", dauer: 10, setups: spinn, gewicht: true,
    ziel: "Die Schnur ist beim Aufkommen gestreckt, fünfmal in Folge.", sicher: "Auf der Wiese ohne Haken üben.",
    schritte: ["Normal werfen und den Zeigefinger nah an den Spulenrand führen.", "Kurz vor dem Aufkommen die ablaufende Schnur leicht berühren und so bremsen.", "Rutenspitze dabei etwas anheben, danach absenken.", "Die Schnur soll gerade vor dir liegen, ohne Bogen."],
    fehler: "Hartes Stoppen reißt den Köder zurück. Nur leicht berühren." },
  { id: "gleicheweite", bereich: "werfen", name: "Immer dieselbe Weite", ort: "Wiese oder Wasser", dauer: 20, setups: s => s.kategorie === "feeder" || (s.kategorie === "forelle" && s.laenge > 3.1), gewicht: true,
    ziel: "Acht von zehn Würfen landen im selben 2-m-Kreis.", sicher: TROCKEN,
    schritte: ["Einmal locker werfen und die Schnur in den Clip der Spule legen.", "Einen festen Punkt am Horizont als Richtung wählen.", "Ruhig werfen. Kurz vor dem Anschlag im Clip die Rute anheben, damit sie den Ruck abfedert.", "Zehnmal wiederholen, gleiche Kraft, gleicher Ablauf."],
    fehler: "Beim echten Angeln die Schnur nach dem Wurf aus dem Clip nehmen, wenn große Fische möglich sind. Sonst reißt sie." },

  { id: "flachwasser", bereich: "fuehrung", name: "Köder beobachten", ort: "klares, flaches Wasser", dauer: 15, setups: spinn,
    ziel: "Du weißt, bei welchem Tempo dein Köder am besten läuft.",
    schritte: ["Köder direkt vor dir ins flache Wasser lassen.", "Langsam ziehen, bis er gerade anfängt zu arbeiten. Dieses Tempo merken.", "Schneller werden, bis er ausbricht. Das ist die Obergrenze.", "Stoppen und ansehen, wie er sinkt oder steigt.", "Mit zwei weiteren Ködern wiederholen."],
    fehler: "Die meisten Anfänger führen zu schnell." },
  { id: "faulenzertakt", bereich: "fuehrung", name: "Faulenzen im Takt", ort: "Wasser ab 2 m Tiefe", dauer: 20, setups: s => s.kategorie === "raubfisch", mehr: ["faulenzen", "Angelart Faulenzen"],
    ziel: "Bei zehn Sprüngen nacheinander spürst du jedes Aufsetzen am Grund.",
    schritte: ["Werfen und absinken lassen, bis die Schnur erschlafft.", "Zwei schnelle Kurbelumdrehungen, dann stoppen. Die Rute bleibt ruhig.", "Leise mitzählen, bis der Köder aufsetzt. Gut sind etwa 2–3 Sekunden.", "Setzt er früher auf, leichteren Kopf nehmen. Spürst du nichts, schwereren Kopf nehmen."],
    fehler: "Nicht mit der Rute zupfen. Die Bewegung kommt nur aus der Rolle." },
  { id: "stelle", bereich: "fuehrung", name: "Zittern auf der Stelle", ort: "Steg oder Spundwand", dauer: 15, setups: s => spinn(s) && s.wg && s.wg[0] <= 7, mehr: ["dropshot", "Angelart Dropshot"],
    ziel: "Der Köder zittert eine Minute, ohne dass das Blei den Platz verlässt.",
    schritte: ["Dropshot-Montage ablassen, bis das Blei steht.", "Schnur straffen, das Blei bleibt liegen.", "Nur die Rutenspitze leicht zittern lassen.", "Nach 20 Sekunden ganz stillhalten, dann wieder zittern."],
    fehler: "Zu große Bewegungen heben das Blei an und verscheuchen vorsichtige Fische." },

  { id: "anschlag", bereich: "bisse", name: "Anschlag trocken üben", ort: "Wiese, zu zweit", dauer: 10, setups: spinn,
    ziel: "Du reagierst bei acht von zehn Zupfern sofort mit straffer Schnur.", sicher: "Ohne Haken und ohne Gewicht. Euer Gesicht gehört nicht in die Linie der Schnur.",
    schritte: ["Die zweite Person hält das Schnurende in 15 m Entfernung.", "Bremse so einstellen, dass sie bei festem Zug Schnur gibt.", "Augen zu, Schnur straff. Die andere Person zupft ohne Ansage.", "Beim Zupfer lose Schnur aufkurbeln und die Rute zügig anheben.", "Auch ganz leichte Zupfer üben und Zug ohne Ruck."],
    fehler: "Mit loser Schnur geht der Anschlag ins Leere." },
  { id: "schnurlesen", bereich: "bisse", name: "Schnur lesen", ort: "Wasser, wenig Wind", dauer: 20, setups: s => s.kategorie === "raubfisch",
    ziel: "Du erkennst an der Schnur, wann der Köder aufsetzt.",
    schritte: ["Rute etwas seitlich halten und auf die Schnur an der Wasseroberfläche schauen.", "Beim Absinken läuft sie gleichmäßig ab. Erschlafft sie, liegt der Köder am Grund.", "Zehnmal das Aufsetzen ansagen und mit dem Gefühl in der Hand vergleichen.", "Merken: Zuckt die Schnur, läuft sie zur Seite oder erschlafft sie zu früh, ist das ein Biss. Sofort anschlagen."],
    fehler: "Auf den starken Ruck warten. Viele Bisse sind nur ein kurzes Stocken." },
  { id: "spitzelesen", bereich: "bisse", name: "Spitze oder Pose lesen", ort: "am Wasser", dauer: 30, setups: s => ["feeder", "stippe"].includes(s.kategorie),
    ziel: "Du kannst Wind, Strömung und Biss unterscheiden.",
    schritte: ["Rute ruhig ablegen und zwei Minuten nur zusehen: So sieht es ohne Biss aus.", "Schnur gerade so straffen, dass die Feederspitze leicht gebogen ist oder die Pose aufrecht steht.", "Jede Bewegung ansagen: Wind, Welle, Zupfer oder Zug.", "Anschlagen, wenn sich die Spitze gleichmäßig durchbiegt, zurückschnellt oder die Pose abtaucht, wandert oder sich hebt."],
    fehler: "Auf jeden kleinen Zupfer anschlagen. Erst auf eine deutliche Bewegung warten." },

  { id: "posenlot", bereich: "loten", name: "Tiefe mit der Pose messen", ort: "stehendes Wasser", dauer: 15, setups: s => s.kategorie === "stippe" || (s.kategorie === "forelle" && s.laenge > 3.1),
    ziel: "Du kennst die Tiefe an drei Stellen auf 10 cm genau.",
    schritte: ["Lotblei am Haken befestigen und die Pose auf geschätzte Tiefe stellen.", "Geht die Pose unter, ist es tiefer: Pose nach oben schieben.", "Liegt sie flach, ist es flacher: Pose nach unten schieben.", "Schaut nur die Antenne heraus, stimmt die Tiefe. An der Rute abmessen.", "Links, in der Mitte und rechts wiederholen."],
    fehler: "Zu schweres Lotblei sinkt in weichen Schlamm ein und misst zu tief." },
  { id: "absinkzeit", bereich: "loten", name: "Absinkzeit zählen", ort: "Wasser", dauer: 20, setups: s => s.kategorie === "raubfisch",
    ziel: "Du hast eine Kante oder ein Loch gefunden und gemerkt, wo es liegt.",
    schritte: ["Immer denselben Jigkopf nehmen und ihn an straffer Schnur sinken lassen.", "Vom Auftreffen bis zum Grund zählen: einundzwanzig, zweiundzwanzig …", "Im Fächer werfen: links, Mitte, rechts, jeweils nah und weit.", "Längere Zeit heißt tiefer. Ein Sprung von zwei Sekunden ist meist eine Kante.", "Die Stelle unter Gewässer am Spot als Hotspot eintragen."],
    fehler: "Mit wechselndem Gewicht lassen sich die Zeiten nicht vergleichen." },
  { id: "grundfuehlen", bereich: "loten", name: "Grund abtasten", ort: "Wasser", dauer: 20, setups: s => s.kategorie === "feeder" || s.kategorie === "raubfisch",
    ziel: "Du unterscheidest Sand, Kies, Schlamm und Kraut.",
    schritte: ["Nur ein Blei ohne Haken montieren, im Wurfgewicht der Rute.", "Werfen, sinken lassen und langsam über den Grund ziehen.", "Gleitet es glatt: Sand. Klopft es: Kies oder Steine.", "Löst es sich zäh: Schlamm. Kommt Grün mit: Kraut.", "Übergänge merken, dort stehen oft Fische."],
    fehler: "Zu schnell ziehen. Dann hebt das Blei ab und du spürst nichts." }
];

const stand = () => extras().uebungen || {};
const naechste = st => UEBUNGEN.find(u => !(st[u.id] && st[u.id].kann));
const zurueck = (h, t) => `<a class="zurueck sichtbar" href="${h}">‹ ${t}</a>`;

function fortschritt(st){
  const n = UEBUNGEN.filter(u => st[u.id] && st[u.id].kann).length, p = Math.round(n / UEBUNGEN.length * 100);
  return `<div class="ue-stand"><span>${n} von ${UEBUNGEN.length} geschafft</span><div class="fortschritt" role="progressbar" aria-label="Übungen geschafft" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p}%"></span></div></div>`;
}
/* Karte in der Wissen-Übersicht */
export function uebungenKarteHTML(){
  const st = stand(), u = naechste(st);
  return `<div class="w-gruppe"><h3>Üben <span>Schritt für Schritt sicherer werden</span></h3><div class="w-karten">
    <a class="w-karte" href="#wissen/ueben"><b>Übungsplan</b><span>${UEBUNGEN.length} kurze Übungen: Werfen, Köderführung, Bisse erkennen und Ausloten.</span>${fortschritt(st)}</a>
    ${u ? `<a class="w-karte" href="#wissen/ueben-${u.id}"><b>Als Nächstes: ${esc(u.name)}</b><span>${esc(u.ziel)}</span><small>${u.dauer} Minuten · ${esc(u.ort)}</small></a>` : ""}</div></div>`;
}
export function uebungenHTML(){
  const st = stand();
  return `<section class="wissen">${zurueck("#wissen", "Wissen")}<h2>Übungsplan</h2>
    <p class="lead-klein">Lieber oft und kurz als einmal lang. Hake eine Übung ab, wenn du das Ziel erreicht hast.</p>${fortschritt(st)}
    ${BEREICHE.map(b => `<div class="w-gruppe"><h3>${b.titel} <span>${b.text}</span></h3><div class="w-karten">${UEBUNGEN.filter(u => u.bereich === b.key).map(u => {
      const s = st[u.id] || {};
      return `<a class="w-karte" href="#wissen/ueben-${u.id}"><b>${esc(u.name)}</b>${s.kann ? `<span class="pill frei">geschafft</span>` : s.n ? `<span class="pill">${s.n}× geübt</span>` : ""}<span>${esc(u.ziel)}</span><small>${u.dauer} Minuten · ${esc(u.ort)}</small></a>`;
    }).join("")}</div></div>`).join("")}</section>`;
}
export function uebungHTML(id){
  const u = UEBUNGEN.find(x => x.id === id);
  if(!u) return `<section class="wissen">${zurueck("#wissen/ueben", "Übungsplan")}<p class="leer">Diese Übung gibt es nicht.</p></section>`;
  const s = stand()[id] || {}, i = UEBUNGEN.indexOf(u), weiter = UEBUNGEN[i + 1];
  const passend = alleSetups().filter(x => x.zustand === "bereit" && x.kategorie !== "backup" && u.setups(x)).slice(0, 4);
  const mitte = x => x.wg ? Math.round((x.wg[0] + x.wg[1]) / 2) : null;
  return `<section class="wissen">${zurueck("#wissen/ueben", "Übungsplan")}
    <h2>${esc(u.name)}</h2><p class="hinweis-klein">${u.dauer} Minuten · ${esc(u.ort)}</p>
    <p class="lead-klein"><b>Ziel:</b> ${esc(u.ziel)}</p>
    ${u.sicher ? `<div class="si-warn gelb"><b>Sicher üben</b><span>${esc(u.sicher)}</span></div>` : ""}
    <div class="w-zwei"><div class="w-box"><h3>So geht's</h3><ol class="w-schritte">${u.schritte.map(t => `<li>${esc(t)}</li>`).join("")}</ol></div>
      <div class="w-box fehler-box"><h3>Typischer Fehler</h3><p>${esc(u.fehler)}</p>${u.mehr ? `<p><a href="#wissen/${u.mehr[0]}">${esc(u.mehr[1])} ›</a></p>` : ""}</div></div>
    ${passend.length ? `<div class="w-box"><h3>Nimm dafür</h3><ul class="ue-setups">${passend.map(x => `<li><a href="#rutenwand/${esc(x.key)}">${esc(x.titel)}${x.laenge ? ` · ${komma(x.laenge.toFixed(2))} m` : ""}</a>${u.gewicht && mitte(x) ? `<small>Übungsgewicht etwa ${mitte(x)} g</small>` : ""}</li>`).join("")}</ul></div>` : ""}
    <div class="w-box"><h3>Dein Stand</h3><p>${s.n ? `${s.n}× geübt, zuletzt am ${datumDE(s.zuletzt)}` : "Noch nicht geübt"}${s.kann ? " · geschafft" : ""}</p>
      <div class="akt-zeile"><button type="button" class="knopf" data-ue-geuebt="${u.id}"${s.zuletzt === heuteISO() ? " disabled" : ""}>${s.zuletzt === heuteISO() ? "Heute eingetragen" : "Heute geübt"}</button>
      <button type="button" class="knopf ${s.kann ? "leise" : "prim"}" data-ue-kann="${u.id}">${s.kann ? "Doch noch üben" : "Ziel geschafft"}</button></div></div>
    ${weiter ? `<p><a href="#wissen/ueben-${weiter.id}">Nächste Übung: ${esc(weiter.name)} ›</a></p>` : ""}</section>`;
}
export function uebungenKlick(e, { toast, neu }){
  const g = e.target.closest("[data-ue-geuebt]"), k = e.target.closest("[data-ue-kann]");
  if(!g && !k) return false;
  const id = g ? g.dataset.ueGeuebt : k.dataset.ueKann;
  let text = "";
  extrasSetzen(x => {
    x.uebungen = x.uebungen || {};
    const s = x.uebungen[id] = x.uebungen[id] || { n: 0, zuletzt: "", kann: false };
    const heute = heuteISO();
    const zaehlen = () => { if(s.zuletzt !== heute){ s.n++; s.zuletzt = heute; } };
    if(g){ zaehlen(); text = "Übung eingetragen"; }
    else { s.kann = !s.kann; if(s.kann) zaehlen(); text = s.kann ? "Geschafft – stark!" : "Wieder im Übungsplan"; }
  });
  toast(text); neu();
  return true;
}
