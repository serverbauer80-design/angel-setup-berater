/* ============================================================
   Köderwissen: Köderarten, Rigs und deine Startsammlung
   Nur Daten und kleine Rechenregeln, keine Oberfläche (koeder.js).
   Gewichte sind Faustregeln für ruhiges Fischen vom Ufer.
   ============================================================ */

/* Gewässer für das Kopf-/Bleigewicht */
export const GEWAESSER = [["see", "See"], ["kanal", "Kanal"], ["fluss", "Fluss"], ["strom", "Elbe / Strom"]];

/* gummi: braucht Jigkopf oder Rig · sonst zählt das Gewicht des Köders selbst
   dichte: Eigengewicht aus der Länge schätzen (g = dichte × cm³)
   rute: Anforderung an die Rute (Längen in m) · anhaenger: zusätzlicher Gummi in g */
export const ARTEN = [
  { id: "shad", name: "Gummifisch", info: "mit Schaufelschwanz", gummi: true, dichte: .008, rute: { laenge: [2.2, 2.8], aktion: ["schnell", "mittel"] },
    fuehrung: ["Zum Grund sinken lassen, bis die Schnur erschlafft.", "2–3 schnelle Kurbelumdrehungen, dann stoppen: Er sinkt an straffer Schnur wieder ab. Die meisten Bisse kommen beim Absinken.", "Geht auch einfach: gleichmäßig knapp über Grund einholen, der Schwanz arbeitet von selbst."],
    kalt: "Nur eine Umdrehung, 3–5 s Pause, leichterer Kopf.", warm: "Schneller, auch im Mittelwasser." },
  { id: "pintail", name: "No-Action / Pintail", info: "schlank, ohne eigene Bewegung", gummi: true, dichte: .006, rute: { laenge: [1.9, 2.6], aktion: ["schnell"] },
    fuehrung: ["Der Köder bewegt sich nur, wenn du ihn bewegst.", "Kleine Zupfer aus dem Handgelenk, dazwischen liegen oder sinken lassen.", "Am Dropshot fast auf der Stelle zittern lassen."],
    kalt: "Ideal: wenig Bewegung, lange Pausen.", warm: "Kurze, schnelle Sprünge wie ein fliehender Kleinfisch." },
  { id: "twister", name: "Twister / Curltail", info: "mit Sichelschwanz", gummi: true, dichte: .006, rute: { laenge: [2.0, 2.8], aktion: ["schnell", "mittel"] },
    fuehrung: ["Gleichmäßig langsam einholen: Der Schwanz schlängelt schon bei wenig Tempo.", "Alle paar Meter kurz absinken lassen.", "Über Grund in flachen, langen Sprüngen."],
    kalt: "Sehr langsam über Grund ziehen.", warm: "Gleichmäßig durch das Mittelwasser." },
  { id: "krebs", name: "Krebs / Creature", info: "Krebs, Wurm mit Beinen", gummi: true, dichte: .007, rute: { laenge: [2.0, 2.8], aktion: ["schnell", "mittel"] },
    fuehrung: ["Zum Grund sinken lassen und dort bleiben.", "Kurz anzupfen oder 20–30 cm schleifen, dann 5–10 s liegen lassen.", "Bisse sind oft nur Gewicht an der Schnur: straffen, spüren, anschlagen."],
    kalt: "Noch länger liegen lassen, bis 20 s.", warm: "An Steinen, Kanten und Krautlöchern suchen." },
  { id: "wobbler", name: "Wobbler", info: "mit Tauchschaufel", rute: { laenge: [2.2, 2.8], aktion: ["mittel", "schnell"] },
    fuehrung: ["Gleichmäßig einholen, bis er seine Tiefe hat.", "Alle paar Meter stoppen: Viele Bisse kommen beim Stehen oder Aufsteigen.", "Schlanke Modelle mit kurzen Rutenschlägen nach unten führen (Twitchen)."],
    kalt: "Langsam mit 3–5 s Pause.", warm: "Zügig, über Kraut und an Kanten." },
  { id: "swimbait", name: "Swimbait / Glider", info: "hart, mehrteilig", rute: { laenge: [2.2, 2.8], aktion: ["schnell", "mittel"] },
    fuehrung: ["Langsam und gleichmäßig einholen: Er schwimmt in S-Kurven.", "Mit einer kurzen halben Kurbelumdrehung bricht er zur Seite aus.", "Danach 2–5 s stehen lassen. Hechte packen oft genau dann."],
    kalt: "So langsam, dass er sich gerade noch bewegt.", warm: "Mehr Ausbrecher, flach über Kraut." },
  { id: "jerk", name: "Jerkbait", info: "ohne Schaufel, seitlich gleitend", rute: { laenge: [1.9, 2.5], aktion: ["schnell", "mittel"] },
    fuehrung: ["Kurze Schläge mit der Rute nach unten, dabei die lose Schnur aufkurbeln.", "Er gleitet links, rechts, links.", "Sinkende Modelle zwischendurch an fast straffer Schnur absinken lassen."],
    kalt: "Weiche Züge mit langen Pausen.", warm: "Schneller Takt, flach." },
  { id: "chatter", name: "Chatter- / Spinnerbait", info: "Metallblatt vor dem Haken", anhaenger: [2, 6], rute: { laenge: [2.2, 2.8], aktion: ["schnell", "mittel"] },
    fuehrung: ["Einen kleinen Gummifisch als Anhänger auf den Haken ziehen.", "Gleichmäßig einholen, bis du das Vibrieren in der Rute spürst.", "Stößt er an Kraut oder Holz, kurz stoppen und weiter."],
    kalt: "Langsam knapp über Grund.", warm: "Flach über Krautfelder. Stark in trübem Wasser." },
  { id: "spinner", name: "Spinner", info: "rotierendes Blatt", rute: { laenge: [1.8, 2.6], aktion: ["mittel", "schnell"] },
    fuehrung: ["Nach dem Aufkommen kurz anziehen, damit das Blatt startet.", "So langsam wie möglich einholen, das Blatt muss sich drehen.", "Einen Wirbel davor, sonst verdrallt die Schnur."],
    kalt: "Größeres Blatt, langsam.", warm: "Etwas schneller, quer zur Strömung." },
  { id: "blinker", name: "Blinker", info: "auch Küstenblinker", rute: { laenge: [2.6, 3.3], aktion: ["mittel", "schnell"] },
    fuehrung: ["Weit werfen und gleichmäßig einholen, er soll taumeln, nicht rotieren.", "Alle paar Meter 1–2 s absinken lassen (Spinnstopp).", "Wirbel mit Snap davor."],
    kalt: "Langsam mit längeren Stopps.", warm: "Zügig, auch dicht unter der Oberfläche." },
  { id: "spintail", name: "Jigspinner / Spintail", info: "Bleikörper mit Blatt am Ende", rute: { laenge: [2.2, 2.8], aktion: ["schnell"] },
    fuehrung: ["Absinken lassen, das Blatt dreht sich schon im Fallen.", "Kurze, zügige Kurbelstöße mit Pause, wie beim Faulenzen.", "Auch gut zum Fischen gerade unter dem Boot oder am Steg."],
    kalt: "Kurze Hübe dicht am Grund.", warm: "Schnell durchs Mittelwasser, auch auf Rapfen." },
  { id: "popper", name: "Popper / Stickbait", info: "an der Oberfläche", rute: { laenge: [1.8, 2.5], aktion: ["schnell", "mittel"] },
    fuehrung: ["Aufkommen lassen und warten, bis die Ringe weg sind.", "Zwei kurze Zupfer, dann Pause.", "Beim Biss kurz warten, bis du den Fisch spürst, erst dann anschlagen."],
    kalt: "Jetzt keine gute Wahl. Ab etwa 15 °C Wasser lohnt es sich.", warm: "Morgens und abends, bei wenig Wind." },
  { id: "spoon", name: "Forellen-Spoon", info: "kleine Löffel, 1–5 g", rute: { laenge: [1.8, 2.6], aktion: ["mittel", "parabolisch"] }, forelle: true,
    fuehrung: ["Langsam und gleichmäßig kurbeln, die Spoon soll gerade flattern.", "Tiefe über die Sinkzeit zählen und die Beißhöhe suchen.", "Biss kommt? Weiterkurbeln, nicht hart anschlagen."],
    kalt: "Leicht (1–2 g) und sehr langsam, tief.", warm: "Morgens flach, mittags tief." }
];
export const ART = Object.fromEntries(ARTEN.map(a => [a.id, a]));

/* Kopf- bzw. Bleigewicht [von, bis] in g nach Köderlänge und Gewässer */
const KOPF = [
  [6,  { see: [2, 5],   kanal: [3, 7],   fluss: [5, 10],  strom: [7, 14] }],
  [8,  { see: [3, 6],   kanal: [4, 8],   fluss: [7, 12],  strom: [10, 18] }],
  [12, { see: [5, 10],  kanal: [7, 12],  fluss: [10, 16], strom: [16, 25] }],
  [18, { see: [8, 15],  kanal: [10, 20], fluss: [14, 22], strom: [20, 30] }],
  [99, { see: [15, 30], kanal: [15, 30], fluss: [20, 40], strom: [30, 50] }]
];
export function kopfgewicht(laenge, gw){ return KOPF.find(([max]) => laenge <= max)[1][gw] || KOPF[2][1].kanal; }
export function hakengroesse(l){ return l <= 5 ? "4–1" : l <= 6.5 ? "1–1/0" : l <= 8 ? "1/0–2/0" : l <= 10 ? "2/0–3/0" : l <= 12 ? "3/0–4/0" : l <= 14 ? "5/0" : l <= 17 ? "6/0–7/0" : "8/0 und größer"; }

/* Welche Fische? Aus Art und Länge, wichtigster zuerst */
export function zielfische(artId, l){
  if(artId === "spoon") return ["forelle", "barsch"];
  if(artId === "blinker") return l && l <= 5 ? ["barsch", "forelle", "hornhecht"] : ["meerforelle", "hornhecht", "hecht"];
  if(artId === "popper") return l > 9 ? ["hecht", "rapfen"] : ["barsch", "rapfen", "doebel"];
  if(artId === "spinner") return l && l > 9 ? ["hecht", "barsch"] : ["barsch", "forelle", "doebel"];
  if(artId === "spintail") return ["barsch", "zander", "rapfen"];
  if(artId === "chatter") return ["hecht", "barsch"];
  if(["swimbait", "jerk"].includes(artId)) return l >= 15 ? ["hecht"] : l >= 9 ? ["hecht", "zander"] : ["hecht", "barsch"];
  if(l >= 14) return ["hecht", "zander"];
  if(l > 9.5) return artId === "wobbler" ? ["hecht", "zander", "barsch"] : ["zander", "hecht", "barsch"];
  if(l > 6.5) return ["barsch", "zander"];
  return ["barsch", "forelle", "doebel"];
}

/* ---------- Rigs ----------
   arten: passende Gummis · l: Länge in cm · blei: Faktor auf kopfgewicht()
   bild: Aufbau von der Rutenspitze nach unten (Typen in schaubild.js) */
export const RIGS = [
  { id: "jigkopf", name: "Jigkopf", kurz: "Der Standard: Haken mit angegossenem Kopf.", staerke: "schnell gebaut, direkter Kontakt zum Grund", wo: "freier Grund, Sand und Schlamm, Kanalrinne",
    arten: ["shad", "twister", "pintail", "krebs"], l: [4, 25], blei: 1, stufe: "leicht",
    teile: [["Jigkopf", "Gewicht siehe oben"], ["Snap ohne Wirbel", "oder direkt anbinden"], ["Fluorocarbon", "0,26–0,30 mm, 80–100 cm"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 80–100 cm"], ["snap", "Snap ohne Wirbel"], ["jig", "Jigkopf mit Gummiköder"]],
    schritte: ["Geflochtene und Fluorocarbon mit FG-Knoten oder Doppeltem Uni-Knoten verbinden.", "Snap mit Clinch-Knoten ans Vorfach.", "Haken neben den Köder halten und merken, wo er austreten muss.", "Köder gerade aufziehen: Ist er krumm, dreht er sich beim Einholen."],
    fuehrung: ["Absinken lassen, bis die Schnur erschlafft.", "2–3 Kurbelumdrehungen oder ein kurzer Zug mit der Rute, dann wieder absinken lassen.", "Beim Absinken Kontakt halten und auf den Tock achten."],
    fehler: "Kopf zu schwer: Der Köder fällt wie ein Stein. Er soll 2–3 s sinken." },
  { id: "dropshot", name: "Dropshot-Rig", kurz: "Blei ganz unten, Haken 30–50 cm darüber.", staerke: "Köder spielt auf der Stelle, über dem Grund", wo: "Spundwand, Brücke, Steg, Kante der Steinpackung",
    arten: ["pintail", "shad", "twister"], l: [4, 10], blei: 1, stufe: "leicht",
    teile: [["Dropshot-Haken", "Gr. 4–1, oder Offset-Haken im Kraut"], ["Dropshot-Blei", "Stabform zwischen Steinen, Birne auf Sand"], ["Fluorocarbon", "0,24–0,30 mm, 1,5 m"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon"], ["dropshothaken", "Haken steht waagrecht ab (Palomar)"], ["schnur", "30–50 cm bis zum Blei", "fc"], ["dropshotblei", "Dropshot-Blei (klemmt)"]],
    schritte: ["Etwa 1,5 m Fluorocarbon an die Geflochtene knoten.", "Haken mit dem Palomar-Knoten binden und das Ende 50–60 cm lang stehen lassen.", "Das lange Ende noch einmal von oben durch das Öhr stecken: Der Haken steht waagrecht ab, die Spitze zeigt nach oben.", "Unten das Dropshot-Blei einklemmen. Über die Klemme stellst du den Abstand zum Grund ein.", "Köder nur an der Nase einhaken (oder krautfrei am Offset-Haken)."],
    fuehrung: ["Blei liegen lassen, Schnur gerade so straff.", "Aus dem Handgelenk in die leicht lockere Schnur zittern, das Blei bleibt liegen.", "Nach 10–20 s ein Stück heranziehen und wiederholen."],
    fehler: "Zu viel Bewegung: Das Blei hüpft mit und der Köder flüchtet." },
  { id: "texas", name: "Texas-Rig", kurz: "Patronenblei direkt vor dem Offset-Haken.", staerke: "geht durch Kraut und Holz fast ohne Hänger", wo: "Krautfelder, Schilfkanten, versunkenes Holz",
    arten: ["krebs", "pintail", "twister", "shad"], l: [6, 14], blei: 1, stufe: "mittel",
    teile: [["Bullet-Blei (Patronenblei)", "Spitze zeigt zur Rute"], ["Glasperle", "6–8 mm, klickt und schützt den Knoten"], ["Offset-Haken", "Größe nach Köderlänge"], ["Fluorocarbon", "0,28–0,35 mm"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 60–100 cm"], ["bullet", "Bullet-Blei, Spitze oben"], ["perle", "Glasperle"], ["offset", "Offset-Haken, Spitze im Gummi"]],
    schritte: ["Bullet-Blei mit der Spitze voran auf das Fluorocarbon fädeln, danach die Glasperle.", "Offset-Haken mit Palomar-Knoten oder Clinch-Knoten anbinden.", "Hakenspitze 5 mm in die Nase stechen, seitlich heraus, Köder bis zur Kröpfung schieben und drehen.", "Spitze von unten durch den Köder stechen, bis sie am Rücken gerade anliegt."],
    fuehrung: ["Ins Kraut oder Holz werfen und am Grund ankommen lassen.", "Kurz anheben, das Blei klickt gegen die Perle, wieder fallen lassen.", "Kräftig anschlagen: Der Haken muss erst durch den Gummi."],
    fehler: "Zu sanft angeschlagen. Hier darf es ein harter Anschlag sein." },
  { id: "carolina", name: "Carolina-Rig", kurz: "Patronenblei, Perle, Wirbel, dann ein langes Vorfach.", staerke: "Blei hält Grund, der Köder schwebt weit dahinter", wo: "Fuß der Steinpackung, Sandbänke, große Flächen absuchen",
    arten: ["krebs", "pintail", "twister"], l: [5, 12], blei: 1.4, stufe: "mittel",
    teile: [["Bullet-Blei", "etwas schwerer als beim Texas-Rig"], ["Glasperle", "6–8 mm"], ["Tönnchenwirbel", "Größe 6–8"], ["Fluorocarbon", "0,25–0,30 mm, 50–80 cm"], ["Offset-Haken", "Größe nach Köderlänge"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["bullet", "Bullet-Blei, Spitze oben"], ["perle", "Glasperle"], ["wirbel", "Tönnchenwirbel"], ["vorfach", "Fluorocarbon 50–80 cm"], ["offset", "Offset-Haken mit Krebs oder Pintail"]],
    schritte: ["Bullet-Blei mit der Spitze voran auf die Hauptschnur, danach die Glasperle.", "Tönnchenwirbel mit Palomar-Knoten anbinden.", "50–80 cm Fluorocarbon mit Clinch-Knoten an die andere Seite des Wirbels.", "Offset-Haken ans Ende, Köder krautfrei aufziehen. Beim Krebs kommt der Haken ins Schwanzende, die Scheren zeigen nach hinten."],
    fuehrung: ["Langsam seitlich mit der Rute zu dir schleifen, das Blei bleibt am Grund.", "Lose Schnur aufkurbeln, 5–10 s Pause: Jetzt schwebt der Köder nach.", "Fühlst du Steine, ist das gut. Dort stehen die Fische."],
    fehler: "Werfen mit Schwung aus dem Handgelenk verheddert das lange Vorfach. Ruhig ausholen." },
  { id: "freerig", name: "Free-Rig", kurz: "Blei mit Öse läuft frei auf der Schnur.", staerke: "Blei sinkt vor, der Köder gleitet fast schwerelos nach", wo: "Kanten, Steinfelder, vorsichtige Barsche und Zander",
    arten: ["krebs", "pintail", "twister", "shad"], l: [6, 12], blei: 1, stufe: "leicht",
    teile: [["Stab- oder Tropfenblei mit Öse", "läuft frei auf der Schnur"], ["Gummiperle oder Stopper", "schützt den Knoten"], ["Offset-Haken", "Größe nach Köderlänge"], ["Fluorocarbon", "0,25–0,32 mm, 80–120 cm"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 80–120 cm"], ["oesenblei", "Blei mit Öse, frei laufend"], ["perle", "Gummiperle"], ["offset", "Offset-Haken mit Gummiköder"]],
    schritte: ["80–120 cm Fluorocarbon an die Geflochtene knoten.", "Blei nur mit seiner Öse auffädeln, danach die Gummiperle.", "Offset-Haken mit Palomar-Knoten oder Clinch-Knoten anbinden.", "Köder krautfrei aufziehen."],
    fuehrung: ["Nach dem Wurf Bügel offen lassen: Das Blei schießt zum Grund, der Köder kommt später nach.", "Anheben, beides steigt zusammen. Dann Schnur nachgeben und absinken lassen.", "Schnur beobachten: Zuckt oder wandert sie beim Absinken, anschlagen."],
    fehler: "Zu straffe Schnur beim Absinken. Dann bleibt das Blei am Köder und der Vorteil ist weg." },
  { id: "cheburashka", name: "Cheburashka-Rig", kurz: "Bleikugel mit Drahtklammer, der Haken hängt beweglich daran.", staerke: "viel Leben im Köder, Haken und Gewicht schnell getauscht", wo: "fast überall, mit Offset-Haken auch im Kraut",
    arten: ["shad", "krebs", "twister", "pintail"], l: [5, 16], blei: 1, stufe: "leicht",
    teile: [["Cheburashka-Blei", "Kugel mit herausnehmbarer Klammer"], ["Offset- oder Einzelhaken", "mit großem Öhr"], ["Snap ohne Wirbel", "klein, stabil"], ["Fluorocarbon", "0,26–0,30 mm, 80–100 cm"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 80–100 cm"], ["snap", "Snap ohne Wirbel"], ["cheb", "Cheburashka-Blei"], ["offset", "Haken beweglich in der Klammer"]],
    schritte: ["Drahtklammer aus der Bleikugel ziehen.", "Öhr des Hakens auf die Klammer schieben.", "Klammer zurück in die Kugel drücken, bis beide Ösen herausschauen.", "Köder auf den Haken ziehen, die freie Öse in den Snap am Vorfach hängen."],
    fuehrung: ["Führen wie am Jigkopf: Kurbelstoß, dann absinken lassen.", "Durch das Gelenk taumelt der Köder beim Absinken.", "Bei Hängern nicht reißen: Oft löst sich die Kugel durch lockere Schnur."],
    fehler: "Haken mit kleinem Öhr: Er klemmt auf dem Draht und das Gelenk arbeitet nicht." },
  { id: "ned", name: "Ned-Rig", kurz: "Kleiner Pilzkopf mit kurzem, auftreibendem Köder.", staerke: "Köder steht am Grund aufrecht, bringt müde Barsche zum Beißen", wo: "harter Grund, klares und kaltes Wasser",
    arten: ["pintail", "krebs"], l: [4, 8], blei: .6, stufe: "leicht",
    teile: [["Ned-Kopf (Pilzkopf)", "2–5 g, Haken Gr. 1–1/0"], ["Schwimmender Gummi", "6–8 cm, sonst steht er nicht auf"], ["Fluorocarbon", "0,20–0,24 mm, 1 m"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Feine Geflochtene", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 1 m"], ["ned", "Pilzkopf, Köder steht auf"]],
    schritte: ["1 m feines Fluorocarbon an die Geflochtene knoten.", "Ned-Kopf direkt mit Clinch-Knoten anbinden, kein Snap.", "Köder gerade aufziehen, er schließt bündig mit dem Kopf ab."],
    fuehrung: ["Zum Grund sinken lassen und 5–10 s nichts tun.", "Ein paar Zentimeter schleifen oder einmal kurz antippen.", "Wieder warten. Weniger ist hier mehr."],
    fehler: "Normaler, sinkender Gummi: Er kippt um. Schwimmtest im Waschbecken hilft." },
  { id: "wacky", name: "Wacky-Rig", kurz: "Wurm in der Mitte gehakt, beide Enden flattern.", staerke: "sinkt langsam und zappelt von allein", wo: "Stege, Seerosen, flaches Wasser im Sommer",
    arten: ["pintail"], l: [7, 14], blei: .3, stufe: "leicht",
    teile: [["Wacky-Haken", "Gr. 1–2/0, mit Krautschutz im Holz"], ["Gummiwurm", "10–13 cm"], ["O-Ring", "schont den Wurm, Haken darunter durch"], ["Fluorocarbon", "0,22–0,26 mm"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Feine Geflochtene", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 1–1,5 m"], ["wacky", "Wurm quer am Haken"]],
    schritte: ["Haken mit Palomar-Knoten oder Clinch-Knoten direkt ans Fluorocarbon.", "O-Ring über die Mitte des Wurms schieben.", "Haken unter dem O-Ring durchführen. Zu leicht zum Werfen? Kopf mit 1–3 g nehmen."],
    fuehrung: ["Werfen und an lockerer Schnur absinken lassen, meist kommt der Biss schon jetzt.", "Kurz anheben, wieder sinken lassen.", "Schnur beobachten, den Biss spürst du kaum."],
    fehler: "Zu straffe Schnur, dann hören die Enden auf zu flattern." },
  { id: "jika", name: "Jika-Rig", kurz: "Offset-Haken und Stabblei am selben Sprengring.", staerke: "schlägt durch dichtes Kraut, Köder kippt am Grund nach vorn", wo: "dichtes Kraut, Schilf, Steinpackung",
    arten: ["krebs", "pintail", "twister"], l: [6, 12], blei: 1, stufe: "mittel",
    teile: [["Offset-Haken", "Größe nach Köderlänge"], ["Stabblei mit Öse", "schlank"], ["Sprengring", "stabil, 6–7 mm"], ["Fluorocarbon", "0,28–0,35 mm"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Geflochtene Hauptschnur", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon 80–100 cm"], ["jika", "Sprengring mit Haken und Stabblei"]],
    schritte: ["Offset-Haken und Stabblei auf denselben Sprengring ziehen. Gibt es auch fertig.", "Vorfach mit Palomar-Knoten an den Sprengring binden.", "Köder krautfrei aufziehen."],
    fuehrung: ["In Löcher im Kraut fallen lassen.", "Kurz schütteln, 5 s liegen lassen, wieder anheben.", "Kein Biss nach zwei Hüben: nächstes Loch."],
    fehler: "Zu dicker Köder für den Haken, dann greift die Spitze nicht." },
  { id: "splitshot", name: "Split-Shot-Rig", kurz: "Nur ein Klemmblei 30–50 cm vor dem Haken.", staerke: "in einer Minute gebaut, sehr natürlich", wo: "stehendes, flaches Wasser, kleine Köder",
    arten: ["pintail", "twister", "krebs"], l: [4, 8], blei: .4, stufe: "leicht",
    teile: [["Klemmblei (Spaltschrot)", "1–3 g"], ["Kleiner Offset- oder Einzelhaken", "Gr. 2–1/0"], ["Fluorocarbon", "0,18–0,24 mm, 1–1,5 m"]],
    bild: [["rute", "Rutenspitze"], ["schnur", "Feine Geflochtene", "geflecht"], ["knoten", "FG- oder Doppelter Uni-Knoten"], ["vorfach", "Fluorocarbon"], ["schrot", "Klemmblei", "klein"], ["vorfach", "30–50 cm bis zum Haken"], ["offset", "Kleiner Haken mit Gummi"]],
    schritte: ["Fluorocarbon an die Geflochtene knoten, Haken mit Clinch-Knoten ans Ende.", "Klemmblei 30–50 cm darüber vorsichtig zudrücken, ohne die Schnur zu quetschen."],
    fuehrung: ["Langsam über den Grund ziehen.", "Immer wieder stoppen, der Köder sinkt sanft nach."],
    fehler: "Blei zu fest gequetscht. Dort reißt später die Schnur." }
];
export const RIG = Object.fromEntries(RIGS.map(r => [r.id, r]));
export function bleiFuer(rig, laenge, gw){
  const [a, b] = kopfgewicht(laenge, gw).map(x => Math.max(1, Math.round(x * rig.blei)));
  return [a, Math.max(a + 1, b)];
}
/* Passende Rigs zu einem Gummiköder, bestes zuerst */
export function rigsFuer(artId, l){
  return RIGS.filter(r => r.arten.includes(artId) && (!l || (l >= r.l[0] && l <= r.l[1])))
    .sort((x, y) => x.arten.indexOf(artId) - y.arten.indexOf(artId));
}

/* Startsammlung (Dezember 2026). Steht im Code und wird erst gespeichert,
   wenn du einen Eintrag änderst – ids nie ändern.
   l = Länge cm · g = Gewicht des Köders in g · tipp = nur für diesen Köder */
export const STARTKOEDER = [
  { id: "k26_trn190", name: "Nays Tron (TRN 190)", art: "swimbait", l: 19, g: 56, farbe: "CS-2603, Forelle", tipp: "Mit Zusatzgewicht und 2 Tauchschaufeln. Schwimmt langsam auf. Kleine Schaufel: flach und ruhig, große: tiefer und kräftiger. Vor dem Fischen prüfen, ob Drillinge montiert sind. Adventskalender 2026, Türchen 24." },
  { id: "k26_trn130", name: "Nays Tron (TRN 130)", art: "swimbait", l: 13, g: 19, farbe: "CS-2607 (Sonderfarbe)", tipp: "Mit Zusatzgewicht und 2 Tauchschaufeln. Schwimmt langsam auf. Mit dem kleinen Einhänge-Gewicht läuft er tiefer. Vor dem Fischen prüfen, ob Drillinge montiert sind. Adventskalender 2026, Türchen 1." },
  { id: "k26_realvibe", name: "LMAB Real Vibe 150", art: "swimbait", l: 15, g: 32, farbe: "", tipp: "Läuft 0,1–1,5 m tief und sinkt langsam." },
  { id: "k26_drunkbait", name: "LMAB Drunk Bait 16 cm", art: "shad", l: 16, g: 32, farbe: "Stracciatella Sara (UV)", tipp: "Haken 6/0 laut Packung. Gewicht ist eine Händlerangabe." },
  { id: "k26_rollinlui", name: "Monkey Lures Rollin Lui 115", art: "wobbler", l: 11.5, g: 21, farbe: "Blau-Weiß, Schneeflocken", tipp: "Läuft nur 0,1–0,5 m tief, also über Kraut. Gewicht ist eine Händlerangabe." },
  { id: "k26_mftjerk", name: "Mikado MFT Jerk", art: "jerk", l: 7, g: 19, farbe: "Hecht-Dekor", tipp: "Sinkend." },
  { id: "k26_bladeblaster", name: "Illex Blade Blaster 10 g", art: "chatter", l: null, g: 14, farbe: "Gelb-Grün", tipp: "Kopf 10 g, zusammen 14 g, bleifrei." },
  { id: "k26_popjet", name: "Zeck Pop-Jet", art: "popper", l: 6, g: 9, farbe: "Lemon Flash (UV)", tipp: "Schwimmend, mit Rassel. Art.-Nr. 240316." },
  { id: "k26_ghst", name: "Nays GHST JNR 35", art: "twister", l: 9, g: null, farbe: "C-05", tipp: "3,5 Zoll, 6 Stück, Shrimp-Aroma." },
  { id: "k26_crtr", name: "Nays CRTR 40", art: "krebs", l: 10, g: null, farbe: "C-07", tipp: "4 Zoll, 5 Stück, Shrimp-Aroma." },
  { id: "k26_pintail", name: "Balzer Shirasu Street Pintail Paddler", art: "pintail", l: 7.5, g: null, farbe: "Motoroil", tipp: "Sinkend, 6 Stück. Art.-Nr. 01 33430 001." },
  { id: "k26_biteofbleak", name: "Bite of Bleak Softbait", art: "shad", l: null, g: null, farbe: "", tipp: "Größe steht nicht auf der Packung. Bitte nachmessen und eintragen." },
  { id: "k26_fatlui", name: "Monkey Lures Fat Lui", art: "shad", l: 11, g: null, farbe: "Chili Cheese", tipp: "" },
  { id: "k26_koefi", name: "LMAB KØFI Bleak Shad", art: "shad", l: 9, g: null, farbe: "", tipp: "Jigkopf 2/0 laut Packung." },
  { id: "k26_gammaglaze", name: "Monkey Lures Gamma Glaze", art: "pintail", l: 7.5, g: null, farbe: "Gamma Glaze", tipp: "8 Stück." },
  /* Nays Adventskalender 2026 (Türchen 1 und 24 = TRN 130/190 oben) */
  { id: "k26_nays02", name: "Nays Predator 2.0 (PRDTR 50 2.0)", art: "shad", l: 12.7, g: 16.9, farbe: "", tipp: "5 Zoll, 4 Stück, Knoblauch-Aroma. Gewicht ist eine Herstellerangabe. Adventskalender 2026, Türchen 2." },
  { id: "k26_nays03", name: "Nays TN 28 Hybrid", art: "chatter", l: null, g: null, farbe: "", tipp: "Jigkopf mit Spinnerblatt und 3 passenden Gummis. Gewicht ist nicht bekannt, bitte nachwiegen und eintragen. Adventskalender 2026, Türchen 3." },
  { id: "k26_nays04", name: "Nays Nasty Twin (TWN 60)", art: "twister", l: 15.2, g: 34, farbe: "", tipp: "6 Zoll, Doppelschwanz-Twister für große Hechte. Adventskalender 2026, Türchen 4." },
  { id: "k26_nays05", name: "Nays Metal LF (MTL LF 45)", art: "spintail", l: 4.5, g: 10.4, farbe: "", tipp: "Bleifreie Vibrationsklinge ohne Spinnerblatt, sinkend. Drei Ösen: Je nachdem, wo du einhängst, läuft er anders tief. Adventskalender 2026, Türchen 5." },
  { id: "k26_nays06", name: "Nays Hunter (HNTR 90)", art: "shad", l: 23, g: 80, farbe: "", tipp: "9 Zoll, mit Stinger-Vorrichtung von BKK. Nur an einer Rute fischen, die das Gesamtgewicht werfen darf. Adventskalender 2026, Türchen 6." },
  { id: "k26_nays07", name: "Nays Maze Runner 2.0 XS", art: "chatter", l: null, g: 5, farbe: "", tipp: "Spinnerbait, Größe XS. Adventskalender 2026, Türchen 7." },
  { id: "k26_nays08", name: "Nays Nail Scout", art: "wobbler", l: null, g: null, farbe: "Pink", tipp: "Mit Propeller, keine Tauchschaufel. Langsam und gleichmäßig einholen. Länge und Gewicht sind nicht bekannt, bitte nachmessen und eintragen. Adventskalender 2026, Türchen 8." },
  { id: "k26_nays09", name: "Nays Madmax (MD MX 95 MR 2.0)", art: "wobbler", l: 9.5, g: 10.7, farbe: "", tipp: "Twitchbait, schwebt in der Pause auf der Stelle. Läuft laut Hersteller 0,8–1,5 m tief. Modell nach Länge und Gewicht zugeordnet. Adventskalender 2026, Türchen 9." },
  { id: "k26_nays10", name: "Nays Warrior M (WRRR)", art: "chatter", l: null, g: 14, farbe: "", tipp: "Bladed Jig, Größe M. Adventskalender 2026, Türchen 10." },
  { id: "k26_nays11", name: "Nays Bug (BG 25)", art: "krebs", l: 6.4, g: 6.4, farbe: "", tipp: "2,5 Zoll, Shrimp-Aroma. Gut am Offset-Haken oder Ned-Kopf. Gewicht ist eine Herstellerangabe. Adventskalender 2026, Türchen 11." },
  { id: "k26_nays12", name: "Nays LPR 55", art: "wobbler", l: 5.5, g: 10, farbe: "", tipp: "Lipless Crank ohne Tauchschaufel, sinkend: Die Tiefe bestimmst du über die Sinkzeit. In der Pause sinkt er ab, also nicht zu lange stoppen. Adventskalender 2026, Türchen 12." },
  { id: "k26_nays13", name: "Nays Ghost (GHST 80)", art: "twister", l: 20.3, g: 46, farbe: "", tipp: "8 Zoll, großer Hecht-Twister. Adventskalender 2026, Türchen 13." },
  { id: "k26_nays14", name: "Nays Venom (VNM 35)", art: "shad", l: 8.9, g: 4.5, farbe: "", tipp: "3,5 Zoll, 9 Stück, Shrimp-Aroma. Haken 2/0, läuft schon am leichten Kopf. Gewicht ist eine Herstellerangabe. Adventskalender 2026, Türchen 14." },
  { id: "k26_nays15", name: "Nays Runner (RNN 50)", art: "wobbler", l: 5, g: 4.5, farbe: "Barsch-Dekor", tipp: "Sinkend, läuft 0,8–1,5 m tief. Gewicht ist eine Händlerangabe. Adventskalender 2026, Türchen 15." },
  { id: "k26_nays16", name: "Nays Creed (CRD 35)", art: "krebs", l: 8.9, g: 7.6, farbe: "", tipp: "6 Stück. Größe nach der Stückzahl zugeordnet (CRD 35, 3,5 Zoll), bitte kurz nachmessen. Adventskalender 2026, Türchen 16." },
  { id: "k26_nays17", name: "Nays DRV", art: "shad", l: null, g: null, farbe: "", tipp: "Paddletail, Shrimp-Aroma. Gibt es mit 7,6, 12 und 16,5 cm, bitte nachmessen und eintragen. Adventskalender 2026, Türchen 17." },
  { id: "k26_nays18", name: "Nays SCR", art: "krebs", l: null, g: null, farbe: "", tipp: "Krebs mit auftreibenden Scheren. Gibt es mit 6,3 und 8,9 cm, bitte nachmessen und eintragen. Adventskalender 2026, Türchen 18." },
  { id: "k26_nays19", name: "Nays Ghost Junior (GHST JNR 65)", art: "twister", l: 16.5, g: 24.3, farbe: "", tipp: "6,5 Zoll, 2 Stück. Jigkopf 8/0 laut Händler. Gewicht ist eine Herstellerangabe. Adventskalender 2026, Türchen 19." },
  { id: "k26_nays20", name: "Nays Maze Runner XL", art: "chatter", l: null, g: 56, farbe: "", tipp: "Spinnerbait, Größe XL. Schwer: nur an einer kräftigen Hechtrute. Adventskalender 2026, Türchen 20." },
  { id: "k26_nays21", name: "Nays Natural (NTRL)", art: "shad", l: null, g: null, farbe: "", tipp: "Fischchen-Imitat mit Luftkammer. Länge bitte nachmessen und eintragen. Adventskalender 2026, Türchen 21." },
  { id: "k26_nays22", name: "Nays Crank FLT (CRNK FLT 75)", art: "wobbler", l: 7.5, g: 10.5, farbe: "", tipp: "Steigt in der Pause langsam auf. Läuft 0,8–1,5 m tief. Gewicht ist eine Herstellerangabe. Adventskalender 2026, Türchen 22." },
  { id: "k26_nays23", name: "Nays Warrior XS (WRRR)", art: "chatter", l: null, g: 5, farbe: "", tipp: "Bladed Jig, Größe XS. Adventskalender 2026, Türchen 23." }
];
