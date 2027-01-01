/* Rutenwand – Service Worker (Scope: ./neu/)
   Start sofort aus dem Speicher, auch bei schlechtem Netz: Alle eigenen
   Dateien einer VERSION werden bei der Installation zusammen geladen und
   danach aus dem Cache beantwortet. Eine neue Version holt der Browser im
   Hintergrund (er vergleicht diese Datei bei jedem Öffnen); erst wenn ALLE
   Dateien da sind, löst sie die alte ab und die Seite lädt einmal neu.
   ACHTUNG: Änderungen kommen nur an, wenn VERSION hochgezählt wird –
   auch bei Änderungen an ../data.js, ../ausruestung.js, ../berater.js. */
const VERSION = "neu-71";
const CACHE = "rutenwand-" + VERSION;
const KERN = ["./", "./index.html", "./app.css", "./js/main.js", "./js/store.js", "./js/setups.js", "./js/edit.js", "./js/berater-ui.js", "./js/protokoll.js", "./js/wissen.js", "./js/angelarten.js", "./js/schaubild.js", "./js/heute.js", "./js/lage.js", "./js/tasche.js", "./js/karte.js", "./js/flusslauf.js", "./js/pegel.js", "./js/erfahrung.js", "./js/scheine.js", "./js/einkauf.js", "./js/knoten.js", "./js/kueste.js", "./js/kleinteile.js", "./js/offline.js", "./js/saison.js", "./js/fangmeldung.js", "./js/geraetepflege.js", "./js/startzeit.js", "./js/wohin.js", "./js/live.js", "./js/sicherheit.js", "./js/bisse.js", "./js/uebungen.js", "./js/sprache.js", "./js/rueckblick.js", "./js/bestimmen.js", "./js/koederwahl.js", "./js/bremse.js", "./js/jahresplan.js", "./js/koederbilanz.js", "./js/versorgen.js", "./js/ziele.js", "./js/ausgaben.js", "./js/muster.js", "./js/teilen.js", "./js/inventar.js", "./js/werkstatt.js", "./js/spotwetter.js", "./js/sicherung.js", "./js/koeder.js", "./js/koederwissen.js", "./bilder/rigs/dropshot-montage.webp", "./bilder/rigs/dropshot-fuehrung.webp", "./bilder/rigs/freerig-montage.webp", "./bilder/rigs/freerig-anheben.webp", "./bilder/rigs/freerig-absinken.webp", "./bilder/rigs/cheburashka-montage.webp", "./bilder/rigs/cheburashka-fuehrung.webp", "./bilder/rigs/carolina-montage.webp", "./bilder/rigs/carolina-fuehrung.webp", "./bilder/knoten/palomar-1.webp", "./bilder/knoten/palomar-2.webp", "./bilder/knoten/palomar-3.webp", "./bilder/knoten/palomar-4.webp", "./bilder/knoten/clinch-1.webp", "./bilder/knoten/clinch-2.webp", "./bilder/knoten/clinch-3.webp", "./bilder/knoten/clinch-4.webp", "./bilder/knoten/clinch-5.webp", "./bilder/knoten/clinch-6.webp", "./bilder/knoten/doppeluni-1.webp", "./bilder/knoten/doppeluni-2.webp", "./bilder/knoten/doppeluni-3.webp", "./bilder/knoten/doppeluni-4.webp", "./bilder/knoten/doppeluni-5.webp", "./bilder/knoten/doppeluni-6.webp", "./bilder/knoten/fg-1.webp", "./bilder/knoten/fg-2.webp", "./bilder/knoten/fg-3.webp", "./bilder/knoten/fg-4.webp", "./bilder/knoten/fg-5.webp", "./bilder/knoten/fg-6.webp", "./bilder/knoten/schlaufe-1.webp", "./bilder/knoten/schlaufe-2.webp", "./bilder/knoten/schlaufe-3.webp", "./bilder/knoten/schlaufe-4.webp", "./bilder/knoten/schlaufe-5.webp", "./bilder/knoten/schlaufe-6.webp", "./daten/fluesse.json", "./daten/fuehrer.js", "./js/fangbuch.js", "./js/tagebuch.js", "./manifest.json", "../data.js", "../ausruestung.js", "../berater.js"];

/* Fremde Bibliotheken mit fester Version (Firebase, Leaflet) und Schriften:
   eigener Cache, bleibt bei neuen Versionen erhalten */
const FREMD_CACHE = "rutenwand-fremd-1";
const FREMD = ["https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js", "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth-compat.js", "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore-compat.js",
  "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];
const FREMD_HOSTS = /^(www\.gstatic\.com|unpkg\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
/* Kartenkacheln: eigener Cache, bleibt bei neuen Versionen erhalten */
const KACHELN = "rutenwand-kacheln", KACHELN_MAX = 2500;
/* Beim Entwickeln (localhost) immer der neueste Stand aus dem Netz */
const ENTWICKLUNG = self.location.hostname === "localhost";

/* Antwort ohne ihre Adresse ablegen, damit relative Pfade zur Anfrage passen */
async function ablegen(c, schluessel, res){
  await c.put(schluessel, new Response(await res.blob(), { status: 200, headers: res.headers }));
}
/* ?sw=… umgeht Zwischenspeicher unterwegs: nie Dateien zweier Versionen mischen */
async function kernDatei(c, u){
  const res = await fetch(u + "?sw=" + VERSION, { cache: "reload" });
  if(!res.ok) throw new Error(u + ": " + res.status);
  await ablegen(c, u, res);
}
async function fremdDatei(url){
  const c = await caches.open(FREMD_CACHE);
  const hit = await c.match(url);
  if(hit) return hit;
  const res = await fetch(url, { mode: "cors", credentials: "omit" });
  if(res.ok) await c.put(url, res.clone());
  return res;
}

self.addEventListener("install", e => {
  /* Fehlt eine eigene Datei, scheitert die Installation – dann bleibt die alte, vollständige Version */
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(KERN.map(u => kernDatei(c, u))))
    .then(() => Promise.allSettled(FREMD.map(fremdDatei)))
    .then(() => self.skipWaiting()));
});
async function kachel(req){
  const c = await caches.open(KACHELN);
  const hit = await c.match(req.url);
  if(hit) return hit;
  try {
    const res = await fetch(req);
    if(res && (res.ok || res.type === "opaque")){
      c.put(req.url, res.clone());
      /* gelegentlich aufräumen: älteste zuerst raus */
      if(Math.random() < 0.02) c.keys().then(k => { if(k.length > KACHELN_MAX) k.slice(0, k.length - KACHELN_MAX).forEach(x => c.delete(x)); });
    }
    return res;
  } catch(err){ return Response.error(); }
}
self.addEventListener("activate", e => {
  const behalten = [CACHE, KACHELN, FREMD_CACHE];
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("rutenwand-") && !behalten.includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

async function eigeneDatei(req){
  const seite = req.mode === "navigate";
  const schluessel = seite ? "./index.html" : req.url.split(/[?#]/)[0];
  const c = await caches.open(CACHE);
  const ausNetz = async () => {
    const res = await fetch(seite ? req.url : schluessel, { cache: "no-cache", credentials: "same-origin" });
    if(res.status === 200) await ablegen(c, schluessel, res.clone());
    return res;
  };
  if(ENTWICKLUNG){ try { return await ausNetz(); } catch(err){} }
  return (await c.match(schluessel)) || ausNetz().catch(() => Response.error());
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  let url; try { url = new URL(req.url); } catch(err){ return; }
  /* Firebase/Firestore nie anfassen – die haben eigene Offline-Logik */
  if(/googleapis\.com$|firebaseio\.com$/.test(url.hostname) && !/fonts\./.test(url.hostname)) return;
  if(/(^|\.)tile\.openstreetmap\.org$/.test(url.hostname)){ e.respondWith(kachel(req)); return; }
  if(url.origin === self.location.origin){ e.respondWith(eigeneDatei(req)); return; }
  if(FREMD_HOSTS.test(url.hostname)){ e.respondWith(fremdDatei(req.url).catch(() => Response.error())); return; }
  /* alles andere (Wetter, Pegel …) geht direkt ins Netz; die Ansichten haben eigene Zwischenspeicher */
});
