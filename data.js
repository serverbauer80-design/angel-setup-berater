/* ============================================================
   Angel-Setup-Berater  —  Datengrundlage
   Basiert auf deiner Inventurliste (Stand 04.07.2026)
   und deiner Setup-Erweiterung (Wunschliste).
   ============================================================ */

/* ---------- 1) DEIN AKTUELLES EQUIPMENT ---------- */
/* ---------- 1a) RUTEN ----------
   Jede Rute ist ein eigenes Ding mit eigener ID. Drei FTM Black Aryas 2
   heissen gleich, sind aber drei Ruten - deshalb ID statt Name. */
const RUTEN = [
  { id:"r_daiwa_prorex_s_spin", name:"Daiwa Prorex S Spin", kategorie:"raubfisch", wg:[15,50], laenge:2.7, text:"Daiwa Prorex S Spin (PXS902MFS-CD) · 2,70 m · WG 15–50 g · 2-teilig · 165 g · Transportlänge 139 cm · 8 Ringe" },
  { id:"r_daiwa_presso_imprimi_st", name:"Daiwa Presso Iprimi ST", kategorie:"forelle", wg:[0.5,6], laenge:2.15, text:"Daiwa Presso Iprimi ST · 2,15 m · WG 0,5–6 g · 2-teilig · 95 g · Transportlänge 112 cm · 8 Ringe" },
  { id:"r_westin_w2_light_softlure_ul", name:"Westin W2 Light Softlure UL", kategorie:"forelle", wg:[1,4], laenge:1.83, text:"Westin W2 Light Softlure UL · 1,83 m · WG 1–4 g · 2-teilig · 73 g · Transportlänge 95,5 cm" },
  { id:"r_berkley_flex_trout_spinning_", name:"Berkley Flex Trout Spinning 240", kategorie:"forelle", wg:[2,12], laenge:2.4, text:"Berkley Flex Trout Spinning 240 · 2,40 m · WG 2–12 g · 2-teilig · 112 g · Transportlänge 125 cm · moderat-parabolische Aktion" },
  { id:"r_spro_tactical_lake_sbiro", name:"SPRO Tactical Lake Sbiro", kategorie:"forelle", wg:[3,25], laenge:3.9, text:"SPRO Tactical Lake Sbiro · 3,90 m · WG 3–25 g · 3-teilig · 216 g · Transportlänge 135 cm · 13 Ringe" },
  { id:"r_savage_gear_revenge_sg2_ligh", name:"Savage Gear Revenge SG2 Light Game", kategorie:"raubfisch", wg:[5,18], laenge:2.21, text:"Savage Gear Revenge SG2 Light Game · 2,21 m · WG 5–18 g · 2-teilig · 121 g · Transportlänge 115 cm · 9 Ringe" },
  { id:"r_daiwa_ninja_x_feeder", name:"Daiwa Ninja X Feeder", kategorie:"feeder", wg:[40,120], laenge:3.9, text:"Daiwa Ninja X Feeder (NJF390MH-BD) · 3,90 m · WG bis 120 g · 3-teilig · 290 g · Transportlänge 136 cm · 14 Ringe · 3 Wechselspitzen" },
  { id:"r_berkley_flex", name:"Berkley Flex", kategorie:"forelle", wg:[10,30], laenge:3.9, text:"Berkley Flex · 3,90 m · WG 10–30 g · 3-teilig · 235 g · Transportlänge 135 cm · 12 Ringe" },
  { id:"r_berkley_flex_2", name:"Berkley Flex", kategorie:"forelle", wg:[10,30], laenge:3.9, text:"Berkley Flex · 3,90 m · WG 10–30 g · 3-teilig · 235 g · Transportlänge 135 cm · 12 Ringe" },
  { id:"r_westin_w3_powershad_2nd_m", name:"Westin W3 Powershad 2nd M", kategorie:"raubfisch", wg:[7,25], laenge:2.7, text:"Westin W3 Powershad 2nd M · 2,70 m · WG 7–25 g · 2-teilig · 149 g · Transportlänge 141 cm" },
  { id:"r_daiwa_black_widow_xt_carp", name:"Daiwa Black Widow XT Carp", kategorie:"ansitz", wg:[60,150], laenge:3.6, text:"Daiwa Black Widow XT Carp (BWC2300(50)-BX) · 3,60 m · 3 lb #50 · 2-teilig · 305 g · Transportlänge 188 cm · 6 Ringe" },
  { id:"r_daiwa_black_widow_xt_bait", name:"Daiwa Black Widow XT Bait", kategorie:"ansitz", wg:[20,60], laenge:3.6, text:"Daiwa Black Widow XT Bait · 3,60 m · WG 20–60 g · 3-teilig · 350 g · Transportlänge 127 cm · 8 Ringe" },
  { id:"r_ftm_black_aryas_2", name:"FTM Black Aryas 2", kategorie:"forelle", wg:[1,4], laenge:3.9, text:"FTM Black Aryas 2 · 3,90 m · WG 1–4 g · 7-teilig · 146 g · Transportlänge 106 cm" },
  { id:"r_ftm_black_aryas_2_2", name:"FTM Black Aryas 2", kategorie:"forelle", wg:[1,4], laenge:3.9, text:"FTM Black Aryas 2 · 3,90 m · WG 1–4 g · 7-teilig · 146 g · Transportlänge 106 cm" },
  { id:"r_ftm_black_aryas_2_3", name:"FTM Black Aryas 2", kategorie:"forelle", wg:[1,4], laenge:3.9, text:"FTM Black Aryas 2 · 3,90 m · WG 1–4 g · 7-teilig · 146 g · Transportlänge 106 cm" },
  { id:"r_crivit_spinnangel_set_210_5", name:"Crivit Spinnangel-Set 210-5", kategorie:"backup", wg:[10,40], laenge:2.1, text:"Crivit Spinnangel-Set 210-5 · 2,10 m Teleskoprute (HMGF-Glasfaser) · WG bis 40 g · Kork-Handteil · Transportlänge 55 cm" },
  { id:"r_crivit_multi_x_feeder_300_5", name:"Crivit Multi-X Feeder 300-5", kategorie:"backup", wg:[30,100], laenge:3, text:"Crivit Multi-X Feeder 300-5 · 3,00 m Teleskoprute (HMGF-Glasfaser) · WG bis 100 g · Kork-Handteil · Transportlänge 100 cm" },
  { id:"r_shimano_hyperloop_7_00_m", name:"Shimano Hyperloop 7,00 m", kategorie:"stippe", laenge:7, text:"Shimano Hyperloop 7,00 m · 7 Segmente" },
  { id:"r_rod_rodman_s_focus_stipp", name:"Rod Rodman's Focus Stipp", kategorie:"stippe", laenge:4, text:"Rod Rodman's Focus Stipp · 4,00 m · unberingte Kopf-Tele-Stipprute · 4-teilig · 224 g · Transportlänge 114 cm · HDG-Composite" },
  { id:"r_rod_rodman_axxa_stipp_combo", name:"Rod Rodman AXXA Stipp Combo", kategorie:"stippe", laenge:2.8, text:"Rod Rodman AXXA Stipp Combo · 2,80 m Teleskoprute mit fertiger Posenmontage ab Werk" },
  { id:"r_balzer_diabolo_golden_circle", name:"Balzer Diabolo Golden Circle Zander", kategorie:"raubfisch", wg:[17,55], laenge:2.35, text:"Balzer Diabolo Golden Circle Zander · 2,35 m · WG 17–55 g · 2-teilig · 169 g · Transportlänge 122 cm" },
  { id:"r_balzer_shirasu_im8_spoon_ul", name:"Balzer Shirasu IM-8 Spoon UL", kategorie:"forelle", wg:[1.5,5], laenge:2.15, text:"Balzer Shirasu IM-8 Spoon UL · 2,15 m · WG 1,5–5 g · 2-teilig · 100 g · Transportlänge 110 cm" },
  { id:"r_savage_gear_salmonoid_sg2_mg", name:"Savage Gear Salmonoid SG2 Medium Game", kategorie:"raubfisch", wg:[9,35], laenge:3.05, text:"Savage Gear Salmonoid SG2 Medium Game · 3,05 m · WG 9–35 g · 2-teilig · ca. 201 g · Transportlänge 157 cm" },
  { id:"r_berkley_flex_trout_spinning_330", name:"Berkley Flex Trout Spinning 330", kategorie:"forelle", wg:[5,25], laenge:3.3, text:"Berkley Flex Trout Spinning 330 · 3,30 m · WG 5–25 g · 3-teilig · 174 g · Transportlänge 115 cm" },
  { id:"r_shimano_yasei_pike_250", name:"Shimano Yasei Pike Spinning", kategorie:"raubfisch", wg:[40,120], laenge:2.5, text:"Shimano Yasei Pike Spinning (YASAXPI25XH) · 2,50 m · WG 40–120 g · 2-teilig · 172 g · Transportlänge 128,6 cm · Fuji Alconite K-Ringe" }
];

/* Ruten/Setups, die nach dem ersten Speichern in der App dazukamen: werden
   einmalig in den gespeicherten (synchronisierten) Stand nachgetragen
   (ausruestung.js). id = eindeutiger Nachtrag, nie wiederverwenden. */
const AUSR_NACHTRAG = [
  { id:"2026-11-30-salmonoid", ruteId:"r_savage_gear_salmonoid_sg2_mg", setupKey:"setup23" },
  { id:"2026-12-03-berkley330", ruteId:"r_berkley_flex_trout_spinning_330", setupKey:"setup24" },
  /* Ninja LT 4000-C (Mono 0,22) von der Feederrute auf die Berkley 330 – nur wenn sie noch auf der Feeder sitzt */
  { id:"2026-12-03-ninja4000-berkley330", umsetzen:{ rolle:"ro_daiwa_ninja_lt_4000_c", von:"setup5", nach:"setup24" } },
  { id:"2026-11-30-crossfire3000", rolleId:"ro_daiwa_crossfire_lt3000c", montiere:{ setup:"setup23", rolle:"ro_daiwa_crossfire_lt3000c" } },
  { id:"2026-12-30-yasei-pike", ruteId:"r_shimano_yasei_pike_250", rolleId:"ro_shimano_ultegra_4000", setupKey:"setup25" },
  /* Daten vom Karton – ersetzt nur den unveränderten alten Text */
  { id:"2026-12-31-ultegra-daten", rolleText:{ rolle:"ro_shimano_ultegra_4000", alt:"Shimano Ultegra 4000 · Spinnrolle · Frontbremse" } },
  { id:"2026-12-31-yasei-daten", ruteText:{ rute:"r_shimano_yasei_pike_250", alt:"Shimano Yasei Pike Spinning · 2,50 m · WG 40–120 g · 2-teilig · ca. 168 g" } },
  /* Schnur nur eintragen, wenn die Rolle noch als unbespult gespeichert ist */
  { id:"2026-12-31-crossfire-schnur", schnur:{ rolle:"ro_daiwa_crossfire_lt3000c", seit:"2026-12-31" } },
  /* Abgleich mit den Herstellerdaten – ersetzt nur unveränderte alte Texte und Namen */
  { id:"2026-12-31-ruten-herstellerdaten", ruteTexte:[
    { rute:"r_daiwa_black_widow_xt_carp", alt:"Daiwa Black Widow XT Carp · 3,60 m · 3 lb #50 · 2-teilig" },
    { rute:"r_crivit_spinnangel_set_210_5", alt:"Crivit Spinnangel-Set 210-5 · 2,10 m Teleskoprute (HMGF-Glasfaser) · WG bis 40 g · Kork-Handteil" },
    { rute:"r_crivit_multi_x_feeder_300_5", alt:"Crivit Multi-X Feeder 300-5 · 3,00 m Teleskoprute (HMGF-Glasfaser) · WG bis 100 g · Kork-Handteil" },
    { rute:"r_daiwa_presso_imprimi_st", alt:"Daiwa Presso Imprimi ST · 2,15 m · WG 0,5-6 g", nameAlt:"Daiwa Presso Imprimi ST", aktionVorgabe:true },
    { rute:"r_westin_w2_light_softlure_ul", alt:"Westin W2 Light Softlure UL · 1,83 m · WG 1–4 g" },
    { rute:"r_spro_tactical_lake_sbiro", alt:"SPRO Tactical Lake Sbiro · 3,9 m · WG 3-25 g" },
    { rute:"r_savage_gear_revenge_sg2_ligh", alt:"Savage Gear Revenge SG2 Light Game · 2,21 m · WG 5-18 g · 9 Ringe · 121 g · 2-teilig" },
    { rute:"r_daiwa_ninja_x_feeder", alt:"Daiwa Ninja X Feeder · 3,90 m · WG bis 120 g · 3-teilig · inkl. Wechselspitzen (Quivertips)" },
    { rute:"r_berkley_flex", alt:"Berkley Flex · 3,90 m · WG 10–30 g" },
    { rute:"r_berkley_flex_2", alt:"Berkley Flex · 3,90 m · WG 10–30 g" },
    { rute:"r_westin_w3_powershad_2nd_m", alt:"Westin W3 Powershad 2nd M · 2,70 m · WG 7–25 g" },
    { rute:"r_daiwa_black_widow_xt_bait", alt:"Daiwa Black Widow XT Bait · 3,60 m · WG 20–60 g" },
    { rute:"r_rod_rodman_s_focus_stipp", alt:"Rod Rodman's Focus Stipp · 4,00 m · unberingte Kopf-Tele-Stipprute · HDG-Composite, leicht & ausbalanciert" },
    { rute:"r_balzer_diabolo_golden_circle", alt:"Balzer Diabolo Golden Circle Zander · 2,35 m · WG 17–55 g" },
    { rute:"r_balzer_shirasu_im8_spoon_ul", alt:"Balzer Shirasu IM-8 Spoon UL · 2,15 m · WG 1,5–5 g" }
  ] },
  /* Daten vom Aufdruck der Rute (Foto), Gewicht und Ringe vom Händler */
  { id:"2026-12-31-prorex-daten", ruteText:{ rute:"r_daiwa_prorex_s_spin", alt:"Daiwa Prorex S Spin · 2,70 m · WG 15-50 g" } },
  /* Daten von den Rollenkartons (Fotos), Vanford, Revo 3 SX und Cardinal ergaenzt aus dem Netz */
  { id:"2026-12-31-rollenkartons", rolleTexte:[
    { rolle:"ro_daiwa_crossfire_lt3000c", alt:"Daiwa Crossfire LT3000-C · Spinnrolle · Frontbremse" },
    { rolle:"ro_freams_lt4000_p", alt:"Freams LT4000-P", nameAlt:"Freams LT4000-P" },
    { rolle:"ro_daiwa_iprimi_lt_1000_s_p", alt:"Daiwa Iprimi LT 1000 S-P" },
    { rolle:"ro_daiwa_23_ninja_lt2500", alt:"Daiwa 23 Ninja LT2500 · 4 Kugellager · Übersetzung 5,3:1 · 230 g · Frontbremse" },
    { rolle:"ro_daiwa_23_ninja_match_feeder_", alt:"Daiwa 23 Ninja Match&Feeder LT4000-C · Frontbremse" },
    { rolle:"ro_daiwa_ninja_lt_4000_c", alt:"Daiwa Ninja LT 4000-C · Frontbremse" },
    { rolle:"ro_daiwa_crossfire_lt2000s", alt:"Daiwa Crossfire LT2000S · Spinnrolle" },
    { rolle:"ro_penn_clash_ii_1000", alt:"Penn Clash II Spinning 1000 · Spinnrolle" },
    { rolle:"ro_abu_garcia_cardinal_x_2000", alt:"Abu Garcia Cardinal X 2000 · Spinnrolle · Übersetzung 5,2:1 · Aluminium · Ambidextrous" },
    { rolle:"ro_daiwa_black_widow_br_lt_2500", alt:"Daiwa Black Widow BR LT 2500 · Baitrunner/Freilauf · Frontbremse" },
    { rolle:"ro_daiwa_black_widow_br_lt_2500_2", alt:"Daiwa Black Widow BR LT 2500 · Baitrunner/Freilauf · Frontbremse" },
    { rolle:"ro_daiwa_black_widow_br_lt_4000", alt:"Daiwa Black Widow BR LT 4000-C · Baitrunner/Freilauf · Frontbremse" },
    { rolle:"ro_daiwa_black_widow_br_lt_4000_2", alt:"Daiwa Black Widow BR LT 4000-C · Baitrunner/Freilauf · Frontbremse" },
    { rolle:"ro_shimano_vanford_fa_c2000_s", alt:"Shimano Vanford FA C2000 S · Spinnrolle · kompakter Body, flache Spule" },
    { rolle:"ro_abu_garcia_revo_3_sx_2000s", alt:"Abu Garcia Revo 3 SX 2000S · Spinnrolle · flache Spule" },
    { rolle:"ro_tubertini_aryas_2000_spoonro", alt:"Tubertini Aryas 2000 Spoonrolle · Spinrolle" },
    { rolle:"ro_spro_trout_master_tt3", alt:"SPRO Trout Master TT3 · Übersetzung 5:1 · 6 Kugellager · 301 g" }
  ] },
  /* Karton nicht mehr da, Angaben aus dem Netz */
  { id:"2026-12-31-cardinal-1000", rolleTexte:[ { rolle:"ro_abu_garcia_cardinal_x_1000", alt:"Abu Garcia Cardinal X 1000 · Spinnrolle · Übersetzung 5,2:1 · Aluminium · Ambidextrous" } ] },
  /* Etikett am Futteral: Vorgaengermodell, nicht 11608-390 */
  { id:"2026-12-31-ninja-feeder", ruteText:{ rute:"r_daiwa_ninja_x_feeder", alt:"Daiwa Ninja X Feeder · 3,90 m · WG bis 120 g · 3-teilig · 255 g · Transportlänge 136 cm · 14 Ringe · 3 Wechselspitzen (1/2/3 oz)", artNrAlt:"11608-390" } },
  /* Gewicht und Ringe laut Daiwa */
  { id:"2026-12-31-xt-carp", ruteText:{ rute:"r_daiwa_black_widow_xt_carp", alt:"Daiwa Black Widow XT Carp · 3,60 m · 3 lb #50 · 2-teilig · ca. 390 g · Transportlänge 188 cm" } }
];

/* ---------- 1b) ROLLEN ----------
   Die Schnur haengt an der Rolle, nicht an der Rute: nimmst du die Rolle
   ab, wandert die Schnur mit. */
const ROLLEN = [
  { id:"ro_freams_lt4000_p", name:"Daiwa Freams LT4000-CP", groesse:4000, freilauf:false, text:"Daiwa Freams LT4000-CP · Spinnrolle · Übersetzung 4,7:1 · Schnureinzug 75 cm · Bremskraft max. 12 kg · 230 g · 5 Kugellager · Schnurfassung Mono 0,28 mm/150 m, Geflecht 0,18 mm/200 m · Frontbremse", schnur:"J-Braid X8 Expedition 0,16 mm (geflochten) · 150 m" },
  { id:"ro_daiwa_iprimi_lt_1000_s_p", name:"Daiwa Iprimi LT 1000 S-P", groesse:1000, freilauf:false, text:"Daiwa Iprimi LT 1000 S-P · Spinnrolle · Übersetzung 4,8:1 · Schnureinzug 60 cm · Bremskraft max. 5 kg · 170 g · 6 Kugellager · Schnurfassung Mono 0,12 mm/100 m, Geflecht 0,045 mm/200 m · Frontbremse", schnur:"J-Braid X8 Expedition 0,06 mm (geflochten)" },
  { id:"ro_shimano_vanford_fa_c2000_s", name:"Shimano Vanford FA C2000 S", groesse:2000, freilauf:false, text:"Shimano Vanford FA C2000 S · Spinnrolle · Übersetzung 5,1:1 · Schnureinzug 69 cm · Bremskraft max. 3 kg · 150 g · 7+1 Kugellager · Schnurfassung Mono 0,14 mm/145 m · kompakter Body, flache Spule", schnur:"Daiwa Tournament X8 Braid EVO+ 0,08 mm (geflochten) · 150 m" },
  { id:"ro_abu_garcia_cardinal_x_1000", name:"Abu Garcia Cardinal X 1000", groesse:1000, freilauf:false, text:"Abu Garcia Cardinal X 1000 · Spinnrolle · Übersetzung 5,2:1 · Schnureinzug 72 cm · Bremskraft max. 4 kg · 240 g · Schnurfassung Mono 0,18 mm/150 m, 0,20 mm/120 m · Frontbremse · Aluminium · Ambidextrous", schnur:"Akashi Fluorocarbon 0,16 mm – reines FC durchgehend als Hauptschnur" },
  { id:"ro_spro_trout_master_tt3", name:"SPRO Trout Master TT3", groesse:3000, freilauf:false, text:"SPRO Trout Master TT3 · Übersetzung 5:1 · Schnureinzug 70 cm · 301 g · 6+1 Kugellager · Schnurfassung Mono 0,28 mm/170 m", schnur:"Monofil 0,25 mm · 170 m Fassung" },
  { id:"ro_daiwa_23_ninja_lt2500", name:"Daiwa 23 Ninja LT2500", groesse:2500, freilauf:false, text:"Daiwa 23 Ninja LT2500 · Übersetzung 5,3:1 · Schnureinzug 75 cm · Bremskraft max. 10 kg · 230 g · 4 Kugellager · Schnurfassung Mono 0,20 mm/150 m, Geflecht 0,10 mm/200 m · Frontbremse", schnur:"J-Braid X8 Expedition 0,10 mm (geflochten) – schließt die Lücke zwischen der 0,06 mm (Presso) und 0,16 mm (Prorex)" },
  { id:"ro_daiwa_23_ninja_match_feeder_", name:"Daiwa 23 Ninja Match&Feeder LT4000-C", groesse:4000, freilauf:false, text:"Daiwa 23 Ninja Match&Feeder LT4000-C · Übersetzung 5,2:1 · Schnureinzug 82 cm · Bremskraft max. 12 kg · 285 g · 4 Kugellager · Schnurfassung Mono 0,28 mm/150 m, Geflecht 0,18 mm/200 m · Frontbremse", schnur:"J-Braid X8 0,12 mm (geflochten)" },
  { id:"ro_daiwa_ninja_lt_4000_c", name:"Daiwa Ninja LT 4000-C", groesse:4000, freilauf:false, text:"Daiwa Ninja LT 4000-C · Übersetzung 5,2:1 · Schnureinzug 82 cm · Bremskraft max. 12 kg · 270 g · 4 Kugellager · Schnurfassung Mono 0,28 mm/150 m, Geflecht 0,18 mm/200 m · Frontbremse", schnur:"Stroft GTM Monofil 0,22 mm" },
  { id:"ro_abu_garcia_revo_3_sx_2000s", name:"Abu Garcia Revo 3 SX 2000S", groesse:2000, freilauf:false, text:"Abu Garcia Revo 3 SX 2000S · Spinnrolle · Übersetzung 5,1:1 · Schnureinzug 64 cm · Bremskraft max. 4,8 kg · 201 g · 9 Kugellager · Schnurfassung Mono 0,20 mm/140 m · flache Spule", schnur:"Daiwa J-Braid X8 0,06 mm (geflochten)" },
  { id:"ro_daiwa_black_widow_br_lt_4000", name:"Daiwa Black Widow BR LT 4000-C", groesse:4000, freilauf:true, text:"Daiwa Black Widow BR LT 4000-C · Baitrunner/Freilauf · Übersetzung 5,2:1 · Schnureinzug 82 cm · Bremskraft max. 12 kg · 320 g · 1 Kugellager · Schnurfassung Mono 0,28 mm/150 m, Geflecht 0,18 mm/200 m · Frontbremse", schnur:"Daiwa Monofil 0,35 mm (durchgehend)" },
  { id:"ro_daiwa_black_widow_br_lt_4000_2", name:"Daiwa Black Widow BR LT 4000-C", groesse:4000, freilauf:true, text:"Daiwa Black Widow BR LT 4000-C · Baitrunner/Freilauf · Übersetzung 5,2:1 · Schnureinzug 82 cm · Bremskraft max. 12 kg · 320 g · 1 Kugellager · Schnurfassung Mono 0,28 mm/150 m, Geflecht 0,18 mm/200 m · Frontbremse", schnur:"Daiwa Monofil 0,35 mm (durchgehend)" },
  { id:"ro_daiwa_black_widow_br_lt_2500", name:"Daiwa Black Widow BR LT 2500", groesse:2500, freilauf:true, text:"Daiwa Black Widow BR LT 2500 · Baitrunner/Freilauf · Übersetzung 5,2:1 · Schnureinzug 73 cm · Bremskraft max. 10 kg · 295 g · 1 Kugellager · Schnurfassung Mono 0,20 mm/150 m, Geflecht 0,10 mm/200 m · Frontbremse", schnur:"Stroft GTM Monofil 0,18 mm" },
  { id:"ro_daiwa_black_widow_br_lt_2500_2", name:"Daiwa Black Widow BR LT 2500", groesse:2500, freilauf:true, text:"Daiwa Black Widow BR LT 2500 · Baitrunner/Freilauf · Übersetzung 5,2:1 · Schnureinzug 73 cm · Bremskraft max. 10 kg · 295 g · 1 Kugellager · Schnurfassung Mono 0,20 mm/150 m, Geflecht 0,10 mm/200 m · Frontbremse", schnur:"Stroft GTM Monofil 0,18 mm" },
  { id:"ro_tubertini_aryas_2000_spoonro", name:"Tubertini Aryas 2000 Spoonrolle", groesse:2000, freilauf:false, text:"Tubertini Aryas 2000 Spoonrolle · Spinnrolle · Übersetzung 5,1:1 · Bremskraft max. 2,5 kg · 242 g · 5+1 Kugellager · Schnurfassung Mono 0,14 mm/140 m", schnur:"Stroft GTM Monofil 0,14 mm · 120 m · fachgerecht aufgespult" },
  { id:"ro_abu_garcia_cardinal_x_2000", name:"Abu Garcia Cardinal X 2000", groesse:2000, freilauf:false, text:"Abu Garcia Cardinal X 2000 · Spinnrolle · Übersetzung 5,2:1 · Schnureinzug 72 cm · Bremskraft max. 4 kg · ca. 260 g · 3+1 Kugellager · Schnurfassung Mono 0,20 mm/195 m · Frontbremse · Aluminium · Ambidextrous", schnur:"Geflochten 0,06 mm" },
  { id:"ro_crivit_stationaerrolle_gr_30", name:"Crivit Stationärrolle Gr. 30", groesse:3000, freilauf:false, text:"Crivit Stationärrolle Gr. 30 · 4 Kugellager · Übersetzung 5,5:1 · S-Stroke-System, feinjustierbare Heckbremse, bereits fachgerecht bespult", schnur:"vorbespult ab Werk (Stärke laut Rolle) – für gezielte Ansätze ggf. auf passende Geflochtene/Fluorocarbon umspulen" },
  { id:"ro_crivit_stationaerrolle_gr_50", name:"Crivit Stationärrolle Gr. 50", groesse:5000, freilauf:false, text:"Crivit Stationärrolle Gr. 50 · 4 Kugellager · Übersetzung 5,2:1 · Heckbremse, bespult", schnur:"vorbespult ab Werk" },
  { id:"ro_penn_clash_ii_1000", name:"Penn Clash II Spinning 1000", groesse:1000, freilauf:false, text:"Penn Clash II Spinning 1000 · Spinnrolle · Übersetzung 5,2:1 · 199 g · 8+1 Kugellager · Schnurfassung Mono 4 lb/128 m, Geflecht 8 lb/114 m · Metallgehäuse", schnur:"Stroft GTM Monofil 0,18 mm" },
  { id:"ro_daiwa_crossfire_lt2000s", name:"Daiwa Crossfire LT2000S", groesse:2000, freilauf:false, text:"Daiwa Crossfire LT2000S · Spinnrolle · Übersetzung 5,2:1 · Schnureinzug 68 cm · Bremskraft max. 5 kg · 225 g · 3 Kugellager · Schnurfassung Mono 0,14 mm/150 m, Geflecht 0,05 mm/200 m · Frontbremse", schnur:"Geflochten 0,08 mm" },
  { id:"ro_daiwa_crossfire_lt3000c", name:"Daiwa Crossfire LT3000-C", groesse:3000, freilauf:false, text:"Daiwa Crossfire LT3000-C · Spinnrolle · Übersetzung 5,3:1 · Schnureinzug 80 cm · Bremskraft max. 10 kg · 260 g · 3 Kugellager · Schnurfassung Mono 0,23 mm/150 m, Geflecht 0,13 mm/200 m · Frontbremse", schnur:"Geflochten 0,12 mm" },
  { id:"ro_shimano_ultegra_4000", name:"Shimano Ultegra 4000", groesse:4000, freilauf:false, text:"Shimano Ultegra 4000 (ULT4000D) · Spinnrolle · Übersetzung 5,3:1 · Schnureinzug 87 cm · Bremskraft max. 11 kg · 265 g · 5+1 Kugellager · Schnurfassung Mono 0,30 mm/180 m · Frontbremse", schnur:"Climax X8 Neverfade orange 0,20 mm (geflochten) · 150 m · 17,5 kg" }
];

/* ---------- 1b1) AKTION, BIBBERSPITZE, SALZWASSER (Vorbelegung) ----------
   Für den Berater wichtig, aber in der Inventurliste nicht erfasst.
   quelle "geschätzt" = aus dem Rutentyp abgeleitet, bitte in der App prüfen
   (Rute bearbeiten) – sobald du dort speicherst, gilt dein Wert.
   aktion: "schnell" (Spitzenaktion, straff – Jiggen, Dropshot, Bisserkennung)
           "mittel"  (semiparabolisch – Allround, Spoons, Ansitz)
           "parabolisch" (durchgehend weich – Sbirolino, Tremarella, puffert Fluchten)
   Ruten "quelle":"Hersteller" stehen so in der Produktbeschreibung. */
const GERAET_VORGABE = {
  /* Recherche 20.11.2026. quelle: "Hersteller" | "Händler" | "du" | "geschätzt" */
  ruten: {
    r_daiwa_prorex_s_spin:            { modell:"PXS902MFS-CD", artNr:"11282-271", aktion:"schnell",     quelle:"Händler",    notiz:"extra fast / fast (kaufland.de, Art. 11282-271)" },
    r_daiwa_presso_imprimi_st:        { modell:"IPRIMI712ULFS-S-AD", artNr:"11719-215", aktion:"mittel",      quelle:"Hersteller", notiz:"Daiwa: Aktion „medium fast“, Art. 11719-215, Solid Tip" },
    r_westin_w2_light_softlure_ul:    { artNr:"W224-0612-UL", ean:"5707549494899", aktion:"parabolisch", quelle:"Hersteller", notiz:"Westin: Rod Action SLOW, 73 g, für Gummiköder (Softlure)" },
    r_berkley_flex_trout_spinning_:   { artNr:"1549136", ean:"028632965924", aktion:"parabolisch", quelle:"Hersteller", notiz:"moderat-parabolisch" },
    r_spro_tactical_lake_sbiro:       { artNr:"2827 390", ean:"8716851347509", aktion:"mittel",      quelle:"du",         notiz:"progressiv/semi-fast: weiche Spitze, kraftvolles Rückgrat für weite Sbiro-Würfe" },
    r_savage_gear_revenge_sg2_ligh:   { artNr:"1620645", ean:"5706301017338", aktion:"schnell",     quelle:"Händler",    notiz:"„fast, yet forgiving action“" },
    r_daiwa_ninja_x_feeder:           { modell:"NJF390MH-BD", artNr:"11605-395", ean:"4059845126648", aktion:"schnell",     quelle:"Hersteller", feederspitze:true, notiz:"Vorgänger (Art. 11605-395) des aktuellen Ninja X Feeder 11608-390, dort Aktion „fast“; 3 Wechselspitzen" },
    r_berkley_flex:                   { artNr:"1549141", ean:"028632965979", aktion:"mittel",      quelle:"Händler",    notiz:"Berkley Flex Trout 3,90 m 10–30 g: Action Moderate (piscor.com)" },
    r_berkley_flex_2:                 { artNr:"1549141", ean:"028632965979", aktion:"mittel",      quelle:"Händler",    notiz:"Berkley Flex Trout 3,90 m 10–30 g: Action Moderate (piscor.com)" },
    r_westin_w3_powershad_2nd_m:      { artNr:"W345-0902-M", ean:"5707549466797", aktion:"mittel",      quelle:"Hersteller", notiz:"Westin: Rod Action MEDIUM, 149 g" },
    r_daiwa_black_widow_xt_carp:      { modell:"BWC2300(50)-BX", artNr:"11583-362", ean:"4066466076443", aktion:"mittel", quelle:"Hersteller", notiz:"Daiwa: progressive Aktion, Art. 11583-362, 305 g" },
    r_daiwa_black_widow_xt_bait:      { artNr:"11554-360", ean:"4066466004484", aktion:"mittel",      quelle:"Hersteller", notiz:"Daiwa: progressive Aktion, Art. 11554-360, 350 g" },
    r_ftm_black_aryas_2:              { artNr:"3001032", ean:"4250203324359", aktion:"mittel",      quelle:"du",         notiz:"Tremarella-Aktion: ultrafeine Spitze, Druck baut sich progressiv im Unterteil auf" },
    r_ftm_black_aryas_2_2:            { artNr:"3001032", ean:"4250203324359", aktion:"mittel",      quelle:"du",         notiz:"Tremarella-Aktion: ultrafeine Spitze, Druck baut sich progressiv im Unterteil auf" },
    r_ftm_black_aryas_2_3:            { artNr:"3001032", ean:"4250203324359", aktion:"mittel",      quelle:"du",         notiz:"Tremarella-Aktion: ultrafeine Spitze, Druck baut sich progressiv im Unterteil auf" },
    r_crivit_spinnangel_set_210_5:    { aktion:"mittel",      quelle:"geschätzt" },
    r_crivit_multi_x_feeder_300_5:    { aktion:"mittel",      quelle:"geschätzt",  feederspitze:false },
    r_balzer_diabolo_golden_circle:   { artNr:"1 11200 235", ean:"4005652867366", aktion:"schnell",     quelle:"du",         notiz:"Spitzenaktion: straffer Blank, sensible Spitze, hartes Rückgrat für den Anhieb im Zandermaul" },
    r_savage_gear_salmonoid_sg2_mg:   { artNr:"1620690", ean:"5706301017789", aktion:"mittel",      quelle:"Händler",    notiz:"Moderate-Fast bzw. „forgiving medium action“: 24/30T-Carbon, für Meerforelle an der Küste und leichte bis mittlere Räuber" },
    r_berkley_flex_trout_spinning_330: { artNr:"1549139", aktion:"parabolisch", quelle:"Händler",  notiz:"„Moderate parabolisch“ (Askari, Ruten-Klasse M): feine Spitze, puffert Kopfstöße – für Sbirolino, Pose und leichte Grundmontagen am Forellensee" },
    r_shimano_yasei_pike_250:         { modell:"YASAXPI25XH", aktion:"mittel",      quelle:"Hersteller", notiz:"Shimano: Aktion „Moderate“ (YASAXPI25XH, Spinning)" },
    r_balzer_shirasu_im8_spoon_ul:    { artNr:"11239215", ean:"4005652848310", aktion:"mittel",      quelle:"du",         notiz:"semiparabolisch bis Moderate-Fast: feine Tubular-Spitze, arbeitet im Drill bis ins Mittelteil, straffer als die Presso – stark bei Spoons 2,5–5 g, kleinen Gummis und Mini-Wobblern" }
  },
  /* modell / artNr / ean: genaue Kennung fuer Nachkauf und Ersatzteile, haengt fest
     am Geraet (nicht am Setup). Eigene Eingaben in der App gehen vor. */
  /* Salzwasserfest nur, wo eine Quelle es nennt – sonst unbekannt */
  rollen: {
    ro_shimano_ultegra_4000: { modell:"ULT4000D", artNr:"5SF92CH40", ean:"022255295512 / 4969363048028" },
    ro_daiwa_crossfire_lt3000c: { modell:"26CFLT3000-C", ean:"043178193297" },
    ro_daiwa_iprimi_lt_1000_s_p: { artNr:"6P05809U0 / 10180-100", ean:"043178187104" },
    ro_daiwa_23_ninja_lt2500: { artNr:"6P0580910", ean:"043178174449" },
    ro_daiwa_23_ninja_match_feeder_: { artNr:"6P0580FA0", ean:"043178175729" },
    ro_daiwa_ninja_lt_4000_c: { artNr:"6P0580950", ean:"043178174487" },
    ro_daiwa_crossfire_lt2000s: { artNr:"6P0662210", ean:"043178193242" },
    ro_abu_garcia_cardinal_x_1000: { modell:"CARDINALX1000FD", artNr:"1548584", ean:"036282081666" },
    ro_abu_garcia_cardinal_x_2000: { modell:"CARDINALX2000FD", artNr:"1548585", ean:"036282081673" },
    ro_daiwa_black_widow_br_lt_2500: { artNr:"6P00170U0", ean:"043178595992" },
    ro_daiwa_black_widow_br_lt_2500_2: { artNr:"6P00170U0", ean:"043178595992" },
    ro_daiwa_black_widow_br_lt_4000: { artNr:"6P00170Y0", ean:"043178596036" },
    ro_daiwa_black_widow_br_lt_4000_2: { artNr:"6P00170Y0", ean:"043178596036" },
    ro_shimano_vanford_fa_c2000_s: { modell:"VFC2000SA", ean:"0022255289825" },
    ro_abu_garcia_revo_3_sx_2000s: { modell:"RVO3SX2000", artNr:"1563607", ean:"036282104631" },
    ro_tubertini_aryas_2000_spoonro: { modell:"Aryas 2000 NCRT", artNr:"5099094", ean:"4250203344517" },
    ro_spro_trout_master_tt3: { artNr:"1221 300", ean:"8716851343587" },
    ro_freams_lt4000_p:  { artNr:"6P0580PN0", ean:"043178445136", salzwasser:true, quelle:"Händler", notiz:"Magsealed-Hauptwelle, für Süß- und küstennahes Salzwasser" },
    ro_penn_clash_ii_1000: { modell:"CLAII1000", artNr:"1522155", ean:"031324174665", salzwasser:true, quelle:"Händler", notiz:"als Salzwasser-Spinnrolle verkauft, Metallkörper, abgedichtete Lager" }
  }
};

/* ---------- 1b2) BEWUSST GEWAEHLTE KOMBOS ----------
   Die Werkstatt bewertet Rute + Rolle nach Faustregeln. Wo der Nutzer eine
   Kombo bewusst anders gewaehlt hat und sie so fischt, steht das hier – dann
   zeigt die Werkstatt "passt" samt Begruendung statt "geht". */
const KOMBO_BEWUSST = [
  {
    ruten:  ["r_berkley_flex", "r_berkley_flex_2"],
    rollen: ["ro_daiwa_black_widow_br_lt_2500", "ro_daiwa_black_widow_br_lt_2500_2"],
    text:   "Grundangeln am Forellenteich mit Freilauf, Rute im Halter – so wird sie geangelt."
  },
  {
    ruten:  ["r_berkley_flex_trout_spinning_330"],
    rollen: ["ro_daiwa_ninja_lt_4000_c"],
    text:   "Daiwa „C“ = Compact: 3000er-Körper mit 4000er-Spule – passt gewichtsmäßig zur 3,30-m-Rute, die große Spule bringt Wurfweite mit Mono 0,22."
  }
];

/* ---------- 1c) SETUPS ----------
   Ein Setup verbindet Rute und Rolle. rolleId null = keine Rolle montiert;
   dann greifen rolleText und schnurText. */
const AKTUELL = {
  setup1: {
    key: "setup1",
    kategorie: "raubfisch",
    name: "Daiwa Prorex S Spin · 2,70 m",
    ruteId: "r_daiwa_prorex_s_spin",
    rolleId: "ro_freams_lt4000_p",
    vorfach: "Daiwa J-Fluoro Carbon 0,298 mm (Standard) oder 0,352 mm (großer Hecht/Zander) · für Hecht: + Stahlvorfach davor",
    extra: "Stahlvorfach Perca (72 St.), Motor Snap Wirbel 18 kg, Easy Shiner 5\"",
    einsatz: "Aktives Spinnfischen auf Hecht, Zander, Barsch, Rapfen – auch Grund-/Posenansitz auf Raubfisch."
  },
  setup2: {
    key: "setup2",
    kategorie: "forelle",
    name: "Daiwa Presso Iprimi ST · 2,15 m",
    ruteId: "r_daiwa_presso_imprimi_st",
    rolleId: "ro_daiwa_iprimi_lt_1000_s_p",
    vorfach: "Daiwa J-Fluoro Carbon 0,178 mm (sehr fein) · 0,200 mm (Standard) · 0,218 mm (robust) · Großforelle/Put&Take: 0,298 mm",
    extra: "Spoon-Tasche Zite Fishing, Trout Attack Set",
    einsatz: "Ultraleichtes Spinnen mit Spoons/Mini-Ködern auf Forelle und Barsch."
  },
  setup17: {
    key: "setup17",
    kategorie: "forelle",
    name: "Westin W2 Light Softlure UL · 1,83 m",
    ruteId: "r_westin_w2_light_softlure_ul",
    rolleId: "ro_shimano_vanford_fa_c2000_s",
    vorfach: "Fluorocarbon 0,16–0,18 mm · 60–100 cm · per FG- oder Albright-Knoten an die Geflochtene",
    extra: "Micro Snap ohne Wirbel (Gr. 00–0), Micro-Gummiköder 3–5 cm, Jigköpfe 0,5–2 g, Mini-Spoons 1–3 g",
    einsatz: "Gummiköder-Rute für den Forellensee: Micro-Gummis am leichten Jigkopf, langsam über Grund, an Kanten und Einläufen. Die geflochtene 0,08 (Tournament X8 EVO+) überträgt den zaghaften Biss direkt – Forellen stoppen den Köder oft nur, statt ihn wegzuziehen. Gegenstück zur Flex Trout 240, die mit durchgehendem Fluorocarbon ohne Vorfach läuft: zwei Schnurphilosophien an zwei ähnlich eingesetzten Ruten, direkt vergleichbar.",
    tippKompakt: "Die Geflochtene ist an dieser Rute erst durch die Vanford vertretbar: 1,83 m Blank plus dehnungsfreie Schnur federn fast nichts ab, die feine Bremse fängt genau das auf. Deshalb Bremse von Anfang an leicht einstellen und beim Biss nur die Rute anheben statt durchzuziehen – sonst schlitzt der Haken aus dem weichen Forellenmaul. Vorfach eher am langen Ende (80–100 cm), es ersetzt die fehlende Schnurdehnung. Die flache Spule braucht kein Unterfüttern, die 150 m Tournament 0,08 passen ohne Backing. Snap ohne Wirbel: bei Gummi am Jigkopf entsteht ohnehin kein Drall, und beim Spoon würde ein Wirbel das Spiel töten."
  },
  setup18: {
    key: "setup18",
    kategorie: "forelle",
    name: "Berkley Flex Trout Spinning · 2,40 m",
    ruteId: "r_berkley_flex_trout_spinning_",
    rolleId: "ro_abu_garcia_revo_3_sx_2000s",
    vorfach: "Fluorocarbon 0,16–0,20 mm · 60–100 cm – bei Geflochtener per FG- oder Albright-Knoten, eher länger, da sie nichts abfedert",
    extra: "Spoons 2–5 g, kleine Wobbler, Micro-Gummis am Jigkopf, Micro Snap ohne Wirbel",
    einsatz: "Schließt die Lücke zwischen den UL-Ruten (Presso 0,5–6 g, Westin 1–4 g) und dem Sbiro (3–25 g): genug Rückgrat für schwerere Spoons, Wind und größere Besatzforellen, ohne die Feinfühligkeit zu verlieren. Rolle: die Revo 3 SX 2000S mit der geflochtenen 0,06 mm.",
    tippKompakt: "Die Revo bringt die geflochtene 0,06 mm mit. Geflochtene federt nichts ab: Vorfach nicht zu kurz halten und die Bremse eher leicht einstellen. Die Cardinal X 1000 mit Akashi-Fluorocarbon 0,16 mm, die vorher auf dieser Rute lag, ist jetzt eine freie Rolle."
  },
  setup21: {
    key: "setup21",
    kategorie: "forelle",
    name: "Balzer Shirasu IM-8 Spoon UL · 2,15 m",
    ruteId: "r_balzer_shirasu_im8_spoon_ul",
    rolleId: "ro_penn_clash_ii_1000",
    vorfach: "Fluorocarbon 0,16–0,18 mm · 60–100 cm",
    extra: "Spoons 1,5–5 g, Micro Snap ohne Wirbel",
    einsatz: "Spoon-Spezialist für den Forellensee: UL-Rute mit 1,5–5 g WG, genau die Größe der Spoons aus der Spoon-Tasche. Die Penn Clash II 1000 passt größenmäßig ideal zu einer UL-Rute.",
    tippKompakt: "Die Penn ist mit Stroft GTM Monofil 0,18 mm bespult: die Dehnung puffert den Biss, ideal für weichmäulige Forellen. Vorfach Fluorocarbon 0,16–0,18 mm, nicht dicker als die Hauptschnur."
  },
  setup22: {
    key: "setup22",
    kategorie: "raubfisch",
    name: "Balzer Diabolo Golden Circle Zander · 2,35 m",
    ruteId: "r_balzer_diabolo_golden_circle",
    rolleId: "ro_daiwa_23_ninja_match_feeder_",
    vorfach: "Fluorocarbon 0,28–0,35 mm · ca. 80–120 cm per FG- oder Albright-Knoten · für Hecht: + Stahlvorfach davor",
    extra: "Jigköpfe 12–40 g, Gummifische 10–15 cm",
    einsatz: "Zander-Rute mit 17–55 g WG für schwere Jigköpfe an Elbe und NOK, neben Prorex und Westin W3. Rolle: die Ninja Match&Feeder LT4000-C mit Geflochtener 0,12 mm – die 4000er passt zum Wurfgewicht, die Geflochtene bringt den direkten Anschlag am Jig.",
    tippKompakt: "Die Geflochtene 0,12 mm reicht für Jigköpfe bis etwa 40 g. Fischst du oft am oberen Ende (50–55 g, starke Strömung an der Elbe), ist 0,14–0,16 mm die sicherere Wahl."
  },
  setup3: {
    key: "setup3",
    kategorie: "forelle",
    name: "SPRO Tactical Lake Sbiro · 3,90 m",
    ruteId: "r_spro_tactical_lake_sbiro",
    rolleId: "ro_spro_trout_master_tt3",
    vorfach: "Daiwa J-Fluoro Carbon 0,178 mm oder 0,200 mm (feiner Köder) · 0,218 mm (Standard) · ca. 1,5–2,5 m Länge",
    extra: "Sbirolinos Paladin, Posen Troutmaster Pilot, Schrotblei, Haken Gamakatsu Gr. 6, Berkley PowerBait",
    einsatz: "Weit auswerfen am Forellensee, Köder langsam absinken lassen (Sbirolino oder Pose)."
  },
  setup4: {
    key: "setup4",
    kategorie: "raubfisch",
    name: "Savage Gear Revenge SG2 · 2,21 m",
    ruteId: "r_savage_gear_revenge_sg2_ligh",
    rolleId: "ro_daiwa_crossfire_lt2000s",
    vorfach: "Daiwa J-Fluoro Carbon 0,178 mm oder 0,200 mm (Barsch/fein) · 0,218 mm (Standard) · ca. 60–100 cm per FG- oder Albright-Knoten",
    extra: "",
    einsatz: "Leichtes, aktives Spinnfischen mit kleinen Gummifischen/Spinnern/Wobblern auf Barsch, Döbel, kleinen Zander – auch gut für Hornhecht/Meerforelle zum Reinschnuppern. Rolle: die Crossfire LT2000S mit Geflochtener 0,08 mm.",
    tippKompakt: "Die 0,08 mm Geflochtene ist fein und wirft kleine Köder weit. Bei Zander oder Hängern ruhig ein kräftigeres Vorfach (0,218 mm) nehmen und die Bremse sauber einstellen."
  },
  setup23: {
    key: "setup23",
    kategorie: "raubfisch",
    name: "Savage Gear Salmonoid SG2 · 3,05 m",
    ruteId: "r_savage_gear_salmonoid_sg2_mg",
    rolleId: "ro_daiwa_crossfire_lt3000c",
    vorfach: "Fluorocarbon 0,26–0,30 mm · 1,0–1,5 m per FG- oder Albright-Knoten",
    extra: "Küstenblinker 12–28 g (Snaps, Møre Silda, Hansen Fight), Spöket/Sbiro mit Fliege, Wollfaden für Hornhecht",
    einsatz: "Küstenspinnen auf Meerforelle und Hornhecht, auch Wolfsbarsch – und an großen Seen/Elbe für weite Würfe auf Hecht, Rapfen und Zander. Rolle: Daiwa Crossfire LT3000-C mit Geflochtener 0,12 mm. Nach jedem Salzwassereinsatz Rolle und Ringe mit Süßwasser abspülen."
  },
  setup25: {
    key: "setup25",
    kategorie: "raubfisch",
    name: "Shimano Yasei Pike Spinning · 2,50 m",
    ruteId: "r_shimano_yasei_pike_250",
    rolleId: "ro_shimano_ultegra_4000",
    vorfach: "Stahl 7×7 oder Titan · 15–20 kg · 40–60 cm (Pflicht bei Hecht)",
    extra: "Gummifische 15–23 cm, Jigköpfe/Shad-Systeme, große Spinnerbaits, Jerkbaits und Swimbaits bis ca. 110 g, starke Snaps ab 20 kg",
    einsatz: "Schwere Hechtkombi zum Spinnfischen mit großen Ködern an Elbe, Weser, Eider und Nord-Ostsee-Kanal. Setzt oberhalb der Prorex S (15–50 g) an: Köder unter 40 g fischst du besser mit der Prorex. Rolle: Shimano Ultegra 4000 mit Climax X8 Neverfade 0,20 mm (17,5 kg).",
    tippKompakt: "Beim Köder zählt das Gesamtgewicht: Jigkopf plus Gummifisch. Ein 20-cm-Gummi wiegt allein schon oft 50–70 g. Bei großen Ködern mit weichem Schwung werfen statt durchzureißen – ein Ruck aus dem Stand belastet Schnur und Finger."
  },
  setup24: {
    key: "setup24",
    kategorie: "forelle",
    name: "Berkley Flex Trout Spinning · 3,30 m",
    ruteId: "r_berkley_flex_trout_spinning_330",
    rolleId: "ro_daiwa_ninja_lt_4000_c",
    vorfach: "Fluorocarbon 0,16–0,20 mm · 1,5–2,5 m (Sbirolino/Grund) bzw. 0,5–1 m (Pose)",
    extra: "Sbirolinos 5–20 g, Bodentaster 5–15 g, Laufpose, Teig/Bienenmaden, Gamakatsu Gr. 6–8",
    einsatz: "Die kürzere Forellen-Allround-Rute für enge Ufer und Bäume im Rücken: Sbirolino, Pose und leichte Grundmontagen mit Bodentaster – feine Spitze für zarte Bisse. Rolle: Daiwa Ninja LT 4000-C mit Stroft GTM Mono 0,22 mm (von der Feederrute umgesetzt)."
  },
  setup5: {
    key: "setup5",
    kategorie: "feeder",
    name: "Daiwa Ninja X Feeder · 3,90 m",
    ruteId: "r_daiwa_ninja_x_feeder",
    rolleId: null,
    vorfach: "Daiwa J-Fluoro Carbon 0,178 mm oder 0,200 mm (Rotauge/Brasse fein) · 0,218 mm (Standard) – nicht dicker als die Hauptschnur 0,22 mm",
    tippKompakt: "Die Ninja LT 4000-C trägt Stroft GTM Monofil 0,22 mm. Mono ist am Feeder ideal: die Dehnung puffert Bisse und Drill ab, Ausschlitzer werden seltener. Bei Würfen mit schweren Körben auf Distanz eine Schlagschnur (Mono 0,28–0,30 mm, ca. 2× Rutenlänge) vorschalten.",
    extra: "Futterkorb / Method-Feeder, Haken Gr. 10–14, Schrotblei, Made/Mais/Pellet",
    einsatz: "Feeder- und Grundangeln auf Friedfische (Brasse, Schleie, Rotauge, Karpfen) – ruhiger Ansitz mit Futterkorb an See, Kanal oder ruhigem Fluss. Deutlich kräftiger als die Crivit-Kombo: 3,90 m Wurfweite, Quivertip-Bisserkennung, Frontbremse."
  },
  setup16: {
    key: "setup16",
    kategorie: "forelle",
    name: "Berkley Flex · 3,90 m (Grundangeln 1)",
    ruteId: "r_berkley_flex",
    rolleId: "ro_daiwa_black_widow_br_lt_2500",
    bewusst: "Die 2500er ist für eine 3,90-m-Rute mit 30 g Wurfgewicht eine Nummer klein (Faustregel: 3000–4500). Fürs Grundangeln am Forellenteich mit Rute im Halter und Freilauf ist das so gewollt und passt – so wird sie geangelt.",
    vorfach: "Fluorocarbon 0,16–0,18 mm (nicht dicker als die Hauptschnur 0,18 mm) · ca. 60–100 cm",
    extra: "Bodentaster, Rutenhalter, Haken Gr. 8–14 · für den Posen-Einsatz: Laufposen 3–15 g, Posenstopper + Gummiperlen, Schrotblei-Set",
    einsatz: "Grundangeln am größeren Forellenteich, meist mit Bodentaster, Rute im Rutenhalter. Der Baitrunner (Freilauf) gibt Schnur frei, wenn die Forelle den Köder nimmt. Zur Not auch Posen-/Schlepprute (Laufpose, Sbirolino) und außerhalb des Forellensees Allround-Rute auf Schleie und Karpfen an See und Kanal.",
    tippKompakt: "Die Rolle ist mit Stroft GTM Monofil 0,18 mm bespult. Vorfach Fluorocarbon 0,16–0,18 mm, damit es nicht dicker als die Hauptschnur ist."
  },
  setup19: {
    key: "setup19",
    kategorie: "forelle",
    name: "Berkley Flex · 3,90 m (Grundangeln 2)",
    ruteId: "r_berkley_flex_2",
    rolleId: "ro_daiwa_black_widow_br_lt_2500_2",
    bewusst: "Die 2500er ist für eine 3,90-m-Rute mit 30 g Wurfgewicht eine Nummer klein (Faustregel: 3000–4500). Fürs Grundangeln am Forellenteich mit Rute im Halter und Freilauf ist das so gewollt und passt – so wird sie geangelt.",
    vorfach: "Fluorocarbon 0,16–0,18 mm (nicht dicker als die Hauptschnur 0,18 mm) · ca. 60–100 cm",
    extra: "Bodentaster, Rutenhalter, Haken Gr. 8–14 · für den Posen-Einsatz: Laufposen 3–15 g, Posenstopper + Gummiperlen, Schrotblei-Set",
    einsatz: "Zweite, baugleiche Grundrute für den größeren Forellenteich (Bodentaster, Rute im Rutenhalter, Freilauf). Mit zwei Ruten kannst du zwei Tiefen oder zwei Köder gleichzeitig anbieten. Auch als Posen-/Schlepprute einsetzbar.",
    tippKompakt: "Die Rolle ist wie bei der Schwesterrute mit Stroft GTM Monofil 0,18 mm bespult, Vorfach Fluorocarbon 0,16–0,18 mm."
  },
  setup10: {
    key: "setup10",
    kategorie: "ansitz",
    name: "Daiwa Black Widow XT Carp · 3,60 m",
    ruteId: "r_daiwa_black_widow_xt_carp",
    rolleId: "ro_daiwa_black_widow_br_lt_4000",
    vorfach: "Daiwa J-Fluoro Carbon 0,298 mm (Karpfen/Aal) oder 0,352 mm für große Karpfen",
    extra: "Rutenhalter (Leeko vorhanden), Bissanzeiger, Boilies/Pellets/Mais/Tauwurm, Selbsthak-Montage / Method-Feeder",
    einsatz: "Ruhiger Ansitz auf Karpfen, Aal, Schleie, Quappe – an See, NOK, Eider oder ruhigem Fluss. Der Baitrunner (Freilauf) gibt Schnur frei, wenn der Fisch den Köder nimmt, ohne Widerstand zu spüren – Bremse wird erst beim Anhieb zugedreht."
  },
  setup14: {
    key: "setup14",
    kategorie: "ansitz",
    name: "Daiwa Black Widow XT Bait · 3,60 m",
    ruteId: "r_daiwa_black_widow_xt_bait",
    rolleId: "ro_daiwa_black_widow_br_lt_4000_2",
    vorfach: "Daiwa J-Fluoro Carbon 0,298 mm (Karpfen/Aal) oder 0,352 mm für große Karpfen",
    extra: "Bissanzeiger, Boilies/Pellets/Mais/Tauwurm, Selbsthak-Montage / Method-Feeder",
    einsatz: "Ansitz-Kombo mit schwererer Bait-Rute (bis 60 g WG) – gleiche Freilaufrolle wie die Carp. Ideal, um zwei Ruten gleichzeitig am Karpfen-/Aalansitz zu fischen."
  },
  setup12: {
    key: "setup12",
    kategorie: "forelle",
    name: "FTM Black Aryas 2 · 3,90 m (Mono)",
    ruteId: "r_ftm_black_aryas_2",
    rolleId: "ro_tubertini_aryas_2000_spoonro",
    vorfach: "Fluorocarbon 0,12–0,16 mm · 1,5–3 m – beim Tremarella bewusst lang",
    extra: "Camole (echt oder Kunstköder-Larven), Piombini/Olivette 0,5–3 g, Micro Snap ohne Wirbel; Spoons 1,5–4 g als Alternative",
    einsatz: "Tremarella am Forellensee: Rute beim sehr langsamen Einholen dauerhaft in Vibration halten, die Larve zittert verführerisch. Die Stroft GTM Mono überträgt das weich und ihre Dehnung puffert zusammen mit dem parabolischen Blank den zaghaften Biss ab – klassische Tremarella-Kombo. Leichte Spoons gehen auch."
  },
  setup13: {
    key: "setup13",
    kategorie: "forelle",
    name: "FTM Black Aryas 2 · 3,90 m (Geflochten)",
    ruteId: "r_ftm_black_aryas_2_2",
    rolleId: "ro_abu_garcia_cardinal_x_2000",
    vorfach: "Fluorocarbon 0,14–0,18 mm · 1,5–2,5 m – bei Geflochtener eher länger, sie federt nichts ab",
    extra: "Spoons 1,5–4 g, Micro Snap ohne Wirbel",
    einsatz: "Direkter-Kontakt-Variante: die geflochtene 0,06 mm überträgt jede Bewegung ohne Dehnung. Fürs Tremarella eher untypisch – ohne Dehnung reißt der Haken bei weichmäuligen Forellen schneller aus. Stärke liegt bei Spoons, tieferem Fischen und wenn du den Köderkontakt genau spüren willst."
  },
  setup15: {
    key: "setup15",
    kategorie: "forelle",
    name: "FTM Black Aryas 2 · 3,90 m (wird verkauft)",
    ruteId: "r_ftm_black_aryas_2_3",
    rolleId: null,
    rolleText: "keine Rolle montiert – Rute wird verkauft",
    schnurText: "–",
    vorfach: "–",
    extra: "",
    einsatz: "Dritte FTM Black Aryas 2 – soll verkauft werden und bleibt bis dahin im Bestand. Die Cardinal X 1000 (Fluorocarbon 0,16 mm), die hier lag, ist jetzt freie Reserverolle."
  },
  setup20: {
    key: "setup20",
    kategorie: "raubfisch",
    name: "Westin W3 Powershad 2nd M · 2,70 m",
    ruteId: "r_westin_w3_powershad_2nd_m",
    rolleId: "ro_daiwa_23_ninja_lt2500",
    vorfach: "Fluorocarbon 0,26–0,30 mm · ca. 80–100 cm per FG- oder Albright-Knoten · für Hecht: + Stahlvorfach davor",
    extra: "Jigköpfe 7–25 g, Gummifische 10–13 cm (z. B. Easy Shiner 5\"), Stahlvorfach Perca, Motor Snap Wirbel 18 kg",
    einsatz: "Zweite Spinnrute für Zander und Hecht neben der Prorex. 7–25 g deckt die leichten Jigköpfe vom NOK (7–12 g) und die mittleren von der Eider (12–16 g) ab. Rolle: die 23 Ninja LT2500 mit Geflochtener 0,10 mm – Größe genau in der Faustregel (2000–3500).",
    tippKompakt: "Die Geflochtene 0,10 mm überträgt jeden Grundkontakt und setzt den Anschlag ohne Dehnungsverlust – ideal fürs Jiggen. Bei Hängern in Steinpackungen lieber das Vorfach opfern: es sollte die Sollbruchstelle sein."
  },
  setup6: {
    key: "setup6",
    kategorie: "backup",
    name: "Crivit Spinnangel-Set 210-5 · 2,10 m",
    ruteId: "r_crivit_spinnangel_set_210_5",
    rolleId: "ro_crivit_stationaerrolle_gr_30",
    vorfach: "Daiwa J-Fluoro Carbon 0,218 mm · 3,41 kg · 100 m · ca. 40–80 cm",
    extra: "Inkl. Tragetasche und abgestimmtem Zielfisch-Zubehör (Köder, Haken, Bleie) – Geschenk-Set, komplett angelfertig",
    einsatz: "Backup-Spinnangel auf Forelle und Barsch – als Leih- oder Zweitrute. WG bis 40 g deckt auch etwas größere Spinner/Wobbler/Blinker ab."
  },
  setup11: {
    key: "setup11",
    kategorie: "backup",
    name: "Crivit Multi-X Feeder 300-5 · 3,00 m",
    ruteId: "r_crivit_multi_x_feeder_300_5",
    rolleId: "ro_crivit_stationaerrolle_gr_50",
    vorfach: "Daiwa J-Fluoro Carbon 0,218 mm · 3,41 kg",
    extra: "Inkl. Tragetasche und Zielfisch-Zubehör (Köderbox, Haken, Bleie) – Geschenk-Set, komplett angelfertig",
    einsatz: "Backup- und Leih-Kombo für Grund- und Feederangeln – komplett ausgerüstete Tasche, sofort einsatzbereit. Ideal als Zweitrute am Ansitz oder zum Verleihen."
  },
  setup7: {
    key: "setup7",
    kategorie: "stippe",
    name: "Shimano Hyperloop · 7,00 m",
    ruteId: "r_shimano_hyperloop_7_00_m",
    rolleId: null,
    rolleText: "keine Rolle nötig – Schnur fest an der Rutenspitze über Gummizug",
    schnurText: "Feste Vorfachschnur 0,10–0,14 mm, am Gummizug geknotet, Länge ca. 1,5–2 m (deutlich kürzer als die 7 m Rute – zum Reinschwingen des Fischs)",
    vorfach: "optional: kleine Wirbel (Gr. 16–18) falls gewünscht",
    extra: "Posen 1–3 g, Haken Gr. 16–18, Schrotblei gemischt, Made/Wurm",
    einsatz: "Feines Stippen auf Rotauge, Schleie, Brasse an Eider, NOK, See – sehr entspannt, maximale Feinfühligkeit. Fisch landen: Rute im Bogen zu dir heranschwingen, bei wenig Platz stattdessen Segmente einschieben.",
    tippKompakt: "Bei sehr engen Spots (Bäume, schmaler Steg, dichte Ufervegetation) ist die Kompakt-Stippe (4 m) die entspanntere Alternative zur 7-m-Rute: kein Schwingen/Einschieben nötig, die Spitze bleibt praktisch immer in Reichweite. Dafür deutlich weniger Reichweite – nur für nahes Ufer-Fischen, nicht über Schilf/Seerosen hinweg."
  },
  setup8: {
    key: "setup8",
    kategorie: "stippe",
    name: "Rod Rodman Focus · 4,00 m",
    ruteId: "r_rod_rodman_s_focus_stipp",
    rolleId: null,
    rolleText: "keine Rolle nötig – Schnur fest an der Rutenspitze über Gummizug",
    schnurText: "Feste Vorfachschnur 0,10–0,14 mm, am Gummizug geknotet, Länge ca. 1–1,5 m (kürzer als die 4 m Rute – zum Reinschwingen des Fischs)",
    vorfach: "optional: kleine Wirbel (Gr. 16–18) falls gewünscht",
    extra: "",
    einsatz: "Kompakte Alternative zur 7-m-Stippe für sehr enge Angelplätze (Bäume, schmaler Steg, dichte Ufervegetation) – kein Schwingen/Einschieben nötig, die Spitze bleibt fast immer in Reichweite. Feines Posenfischen auf Rotauge, Schleie & Co."
  },
  setup9: {
    key: "setup9",
    kategorie: "stippe",
    name: "Rod Rodman AXXA · 2,80 m",
    ruteId: "r_rod_rodman_axxa_stipp_combo",
    rolleId: null,
    rolleText: "keine Rolle nötig",
    schnurText: "Fertige Montage (Schnur, Pose, Haken) ab Werk auf Wickelbrett – sofort einsatzbereit",
    vorfach: "bereits in der Fertigmontage enthalten",
    extra: "Komplett vormontiert, kein Aufbau nötig",
    einsatz: "Schnelle, unkomplizierte Stippe für Köderfischfang oder als Einsteiger-/Zweitrute – kürzer und einfacher als die anderen Stippen, dafür ohne jede Vorbereitung sofort startklar."
  }
};

/* Rute, Rolle und Schnur als fertige Texte an die Setups haengen, damit
   der gesamte uebrige Code unveraendert damit arbeiten kann. */
(function verknuepfe(){
  const rById  = Object.fromEntries(RUTEN.map(r => [r.id, r]));
  const roById = Object.fromEntries(ROLLEN.map(r => [r.id, r]));
  Object.values(AKTUELL).forEach(s => {
    const rute  = rById[s.ruteId];
    const rolle = s.rolleId ? roById[s.rolleId] : null;
    s.rute   = rute  ? rute.text  : "";
    s.rolle  = rolle ? rolle.text : (s.rolleText  || "");
    s.schnur = rolle ? rolle.schnur : (s.schnurText || "");
  });
})();

/* Reihenfolge & Beschriftung der Setup-Gruppen im Inventar.
   Jedes Setup in AKTUELL trägt genau eine dieser Kategorien. */
const SETUP_KATEGORIEN = [
  { key:"raubfisch", icon:"🎣", titel:"Raubfisch",  hinweis:"Aktives Spinnfischen auf Hecht, Zander, Barsch, Döbel" },
  { key:"forelle",   icon:"🐟", titel:"Forelle",    hinweis:"Forellensee – Tremarella, Spoon, Sbirolino, Pose & Schleppen" },
  { key:"ansitz",    icon:"⚓", titel:"Ansitz",     hinweis:"Karpfen, Aal, Schleie – Freilaufrolle & Bissanzeiger" },
  { key:"feeder",    icon:"🌾", titel:"Feeder",     hinweis:"Friedfisch am Futterkorb" },
  { key:"stippe",    icon:"🪁", titel:"Stippe",     hinweis:"Ohne Rolle – Schnur fest an der Spitze" },
  { key:"backup",    icon:"🏷️", titel:"Backup",     hinweis:"Crivit-Sets zum Verleihen oder als Ersatz" }
];

const ZUBEHOER = [
  "Kescher Shirasu Shot Net XL", "Messer Morakniv Companion S", "Fischtöter FTM Messingkopf",
  "Zange Amazon Basics 28,5 cm", "Maulspreizer NEUSID Edelstahl", "Seitenschneider KNIPEX 125 mm",
  "Handschuhe Xynovate (bissfest)", "Stahlvorfächer Perca (72 St.)", "Gerätetasche Berkley",
  "Rucksackbox Kogha Premium", "Abhakmatte Kogha Eco", "Köder-Sets Kogha Hecht / Trout Attack",
  "Spoon-Tasche Zite Fishing", "Rutenhalter Leeko (2 Stück, Edelstahl, 360° verstellbar)",
  "Schnurstopper Paradox Fishing (Silikon, 3 Größen S/M/L)", "Gummiperlen Paradox Fishing (200 Stück, 3–8 mm)",
  "Forellenköder Trout Master Master Worm (UV-aktiv, 2 Farben)", "Spoons Forelle Set (16 Stück, 2,5/3,5/5 g)",
  "Schrotblei-Set Paradox Fishing (0,25–2,0 g)", "Forellenteigformer Angel-Berger Doppel-Baitformer 2in1",
  "Zangen-Set Amazon Basics (3 Stück, lange Reichweite)", "Hakenlöser Zite Fishing (18 cm, gebogen)",
  "Hakenlöser-Set Paradox Fishing (3er Set)", "Rutenbänder Fentar (12 Stück, mit Klettband)",
  "Fiskars Universalmesser K40 (mit Köcher, 22,5 cm)",
  "Erste-Hilfe-Set OX-ON Traveller (32-teilig)", "Vorfachbox Iron Trout Leader Board",
  "Fertigmontage Saenger C-2 (2,5g)", "Fertigmontage Saenger C-1 (3,0g)",
  "Vorfachset Saenger Rotauge S-515 (60cm, 10 Stück)", "Wirbel Zebco",
  "Spoon (Einzelköder)", "Micro-Köder-Set",
  "F. Dick Filetiermesser 21 cm Blue (blaue Scheide, flexibel)", "Zwilling Wetzstahl 26 cm (Diamant, fein)",
  "Kopflampe", "Bissanzeiger + Glöckchen", "Angelstuhl / Sitzmöglichkeit", "Angelschirm",
  "Kleinteile-Grundsortiment (Haken, Blei, Wirbel/Snaps, Perlen, Posen)",
  "Maßband / Messlatte", "Polbrille (Polarisationsbrille)", "Kühltasche für den Fang",
  "Müllbeutel für Schnurreste"
];

/* ---------- 2) KLEINKRAM-EINKAUFSLISTE ---------- */
const EINKAUF_KLEINKRAM = [
  {
    kat: "Wirbel", icon: "🔄",
    items: [
      { art:"Kugellagerwirbel", gr:"Gr. 6", kg:"~12 kg", fuer:"Prorex – Raubfisch (Spinner, Anti-Drall)", setup:["setup1"], menge:"10–15 Stk.", prio:"sinnvoll" },
      { art:"Kugellagerwirbel", gr:"Gr. 8–10", kg:"~6–8 kg", fuer:"Savage Gear Revenge · Crivit Spin (Spinner, Anti-Drall)", setup:["setup4","setup6"], menge:"15 Stk.", prio:"sofort" },
      { art:"Wirbel (Sbirolino-/Blei-Stopper)", gr:"Gr. 10–12", kg:"~4–5 kg", fuer:"Sbiro – Sbirolino + Dänische Montage", setup:["setup3"], menge:"20 Stk.", prio:"sofort" },
      { art:"Feeder-/Paternoster-Wirbel", gr:"Gr. 6–8", kg:"~8 kg", fuer:"Ninja X Feeder – Grund (Paternoster-Rig)", setup:["setup5"], menge:"10 Stk.", prio:"sinnvoll" },
      { art:"Mini-Wirbel (optional)", gr:"Gr. 16–18", kg:"~2 kg", fuer:"Stippen (wenn Schnur geteilt wird)", setup:["setup7","setup8","setup9"], menge:"10 Stk.", prio:"optional" },
    ]
  },
  {
    kat: "Snaps / Karabiner", icon: "🔗",
    items: [
      { art:"Micro Snap (z. B. Duo Lock Snap)", gr:"Gr. 12–14", kg:"max. 2–3 kg", fuer:"Presso & FTM Black Aryas 2 – Spoon-Wechsel", setup:["setup2","setup12","setup13"], menge:"20 Stk.", prio:"sofort", hinweis:"Kein Snap-Wirbel! Nur reiner Snap – ein Wirbel am Ende tötet die Köderaktion beim Spoon." },
      { art:"Small Snap", gr:"Gr. 8–10", kg:"~5–6 kg", fuer:"Savage Gear Revenge – Wobbler/Gummifisch wechseln", setup:["setup4"], menge:"15 Stk.", prio:"sinnvoll" },
    ]
  },
  {
    kat: "Karabinerwirbel", icon: "🪝",
    items: [
      { art:"Karabinerwirbel", gr:"Gr. 2–4", kg:"~15–20 kg", fuer:"Prorex – Köder & Vorfach-Wechsel (ohne Hecht/Stahlvorfach)", setup:["setup1"], menge:"10 Stk.", prio:"sinnvoll" },
      { art:"Karabinerwirbel", gr:"Gr. 6–8", kg:"~8–10 kg", fuer:"Crivit Spin – Forelle/Barsch", setup:["setup6"], menge:"10 Stk.", prio:"sinnvoll" },
      { art:"Schleppwirbel", gr:"Gr. 10–12", kg:"~4–5 kg", fuer:"Sbiro – Dänische Montage (zwischen Blinker und FC-Vorfach)", setup:["setup3"], menge:"10 Stk.", prio:"sofort" },
    ]
  },
  {
    kat: "Perlen & Stopper", icon: "🟠",
    items: [
      { art:"Glasperlen (Puffer vor Wirbel)", gr:"4–5 mm", kg:"–", fuer:"Sbiro & Ninja X Feeder – Knoten-Schutz vor Blei", setup:["setup3","setup5"], menge:"~50 Stk.", prio:"optional", hinweis:"Nur wenn du Glasperlen bevorzugst – Gummiperlen (Paradox Fishing, 200 Stk.) hast du bereits." },
    ]
  }
];

/* ---------- 3) WUNSCHLISTE (zukünftige Setups) ---------- */
const WUNSCH = {
  brandung: {
    key: "brandung", name: "Brandungs-/Grundangel-Setup (Küste)",
    rute: "Daiwa Windcast Surf 4,20 m, WG 100–200 g", rolle: "Shimano Ultegra 8000–12000, Weitwurfspule",
    schnur: "Geflochten 0,18–0,25 mm + mono Schlagschnur 0,40–0,50 mm (10–15 m)",
    preis: "ca. 220–330 € (gehobene Mittelklasse)",
    dazu: "Brandungsvorfächer (2–3 Haken), Krallenbleie 100–150 g, Dreibein/Rutenhalter, Wattwurm"
  },
  bolognese: {
    key: "bolognese", name: "Bolognese-/Posenrute (Stippen, Fließwasser)",
    rute: "Browning/Daiwa Bolognese 6,00–7,00 m, WG 5–25 g", rolle: "Shimano/Daiwa 2500er",
    schnur: "Monofil 0,14–0,18 mm",
    preis: "ca. 250–400 € gehoben (Einsteiger ca. 60–100 €)",
    dazu: "Posen-Sortiment 2–8 g, feine Haken Gr. 14–18, Made/Wurm",
    hinweis: "Weitgehend abgedeckt: die Hyperloop (7,00 m) übernimmt das feine Stippen, die Berkley Flex (3,90 m, 10–30 g) das Posenfischen mit Rolle. Was fehlt, ist nur noch die Kombination aus großer Länge (6–7 m) UND Rolle – die Pose im Fließwasser weit ablaufen lassen und dabei Schnur nachgeben können. Erst kaufen, wenn du merkst, dass dir genau das am Fluss fehlt."
  },
  pilk: {
    key: "pilk", name: "Hochsee-/Kutter-Setup (Pilken)",
    rute: "WFT Never Crack Senso Pilk 2,70 m, WG 50–160 g", rolle: "Shimano Speedmaster/Daiwa Saltist (Multi) oder 6000–8000er Stationär",
    schnur: "Geflochten 0,20–0,25 mm",
    preis: "ca. 180–300 €",
    dazu: "Pilker 60–120 g (Ostsee) / bis 200 g (Nordsee), Beifänger-Systeme, mono Vorfach 50–70 cm"
  },
  paternoster: {
    key: "paternoster", name: "Heringspaternoster (saisonal, Mole/Küste)",
    rute: "Reicht mit der Prorex – kein neues Gerät zwingend nötig", rolle: "Freams LT4000 (vorhanden)",
    schnur: "vorhandene J-Braid 0,16 mm",
    preis: "nur fertiges Paternoster ca. 5–10 €",
    dazu: "Heringspaternoster (5–10 Haken), Paternosterblei 30–60 g"
  },
  wels: {
    key: "wels", name: "Wels-Setup (bis ca. 1,5 m)",
    rute: "Wallerrute 2,70–3,00 m, WG 150–300 g", rolle: "Große Stationär 8000–10000 oder Multi, Bremse ≥ 15 kg",
    schnur: "Geflochten 0,40–0,45 mm + mono Schlagschnur 0,8–1 mm",
    preis: "ca. 300–500 €",
    dazu: "Große Einzelhaken/Drillinge, Köderfisch/Tauwurmbündel, robuster Kescher/Abhakmatte"
  },
  grosswels: {
    key: "grosswels", name: "Großwels-Spezialgerät (Elbe, 2 m+)",
    rute: "Spezial-Großwallerrute 2,40–2,80 m, WG 300–500 g", rolle: "Große Multi, Vollmetall, Bremse 20 kg+",
    schnur: "Geflochten 0,50–0,60 mm (Tragkraft 60 kg+)",
    preis: "ca. 600–1000 € + Boot/Guide",
    dazu: "⚠️ Eigene Geräteklasse – nur mit Erfahrung & Sicherung (Boot, Abspann/Boje, Guide)"
  },
  baitcast: {
    key: "baitcast", name: "Baitcast-Twitchkombo (Hecht/Zander)",
    rute: "Casting-Rute 1,90–2,10 m, WG ca. 15–50 g (MH), schnelle Spitze, kurzer Griff",
    rolle: "Low-Profile-Baitcaster Größe 100–150, Linkshand, Übersetzung ~7:1 (HG), Bremse ≥ 5 kg",
    schnur: "Geflochten 0,15–0,19 mm (8-fach) · 100–120 m",
    preis: "ca. 150–250 € Einstieg · 250–450 € Mittelklasse · 600 €+ gehoben",
    dazu: "Stahl-/Titanvorfach 30–40 cm (Hecht!), starke Snaps, Jerkbaits/Suspender-Wobbler 15–40 g, Übungsgewicht",
    hinweis: "In Planung – alle Details, Preisklassen und Einstell-Tipps im Reiter „Mein Zeug → 🎯 Baitcast“."
  }
};

/* ---------- 3b) BAITCAST – Planung der ersten Kombo ----------
   Wird im Reiter „Mein Zeug → 🎯 Baitcast“ angezeigt.
   status pro Kauf-Punkt: "offen" | "ausgewaehlt" | "gekauft" – hier pflegen. */
const BAITCAST = {
  kombo: {
    titel: "Meine erste Baitcast-Kombo: Twitchen auf Hecht & Zander",
    status: "Planung",
    profil: [
      { k:"Zielfisch",  v:"Hecht, Zander (Barsch als Beifang)" },
      { k:"Köder",      v:"Jerkbaits, Twitch-/Suspender-Wobbler, Gummifisch am Jigkopf – 15–40 g" },
      { k:"Kurbel",     v:"Links kurbeln → Rolle in Linkshand-Ausführung (L / LH / ungerade Shimano-Nummer, z. B. 151)" },
      { k:"Rute",       v:"Casting 1,90–2,10 m · WG ca. 15–50 g · Power MH · Fast/Extra-Fast · Triggergriff, kurzer Griff" },
      { k:"Rolle",      v:"Low-Profile Größe 100–150 · Übersetzung ~7:1 (HG) · Bremskraft ≥ 5 kg · gut einstellbare Wurfbremse" },
      { k:"Schnur",     v:"Geflochten 0,15–0,19 mm (PE 1,5–2), 8-fach, 100–120 m – Unterfüttern mit Mono" },
      { k:"Vorfach",    v:"Hecht: Stahl 7×7 oder Titan, 10–15 kg, 30–40 cm · nur Zander: FC 0,35–0,40 mm" },
      { k:"Abgrenzung", v:"Ergänzt die Prorex (Spinnen 15–50 g, Stationär) – nicht ersetzen. Die Baitcast ist fürs stundenlange Twitchen und präzise Würfe an Kanten, Schilf und Seerosen." }
    ],
    kauf: [
      { id:"rolle",   was:"Rolle (Linkshand)",                  status:"offen", hinweis:"Das wichtigste Teil – hier lieber etwas mehr ausgeben, siehe Preisklassen." },
      { id:"rute",    was:"Casting-Rute 1,90–2,10 m, 15–50 g",  status:"offen", hinweis:"Rolle zur Probe montieren: Kombo soll etwa am Vorgriff balancieren." },
      { id:"schnur",  was:"Geflochtene 0,15–0,19 mm, 150 m",    status:"offen", hinweis:"z. B. Daiwa J-Braid X8 0,16 – die kennst du schon von der Prorex." },
      { id:"unterf",  was:"Mono zum Unterfüttern",              status:"offen", hinweis:"Ein paar Wicklungen Mono unter die Geflochtene, sonst rutscht sie auf der Spule durch." },
      { id:"vorfach", was:"Stahl-/Titanvorfächer 30–40 cm",     status:"offen", hinweis:"Perca-Stahlvorfächer hast du – auf Länge und Tragkraft prüfen." },
      { id:"snaps",   was:"Starke Snaps (ohne Wirbel)",         status:"offen", hinweis:"Beim Twitchen keinen Wirbel nötig – der Köder dreht nicht." },
      { id:"koeder",  was:"2–3 Jerkbaits/Suspender 15–40 g",    status:"offen", hinweis:"Erst wenige, dafür gute Köder: ein flach laufender, ein Suspender, ein Gummi-Jerk." },
      { id:"uebung",  was:"Übungsgewicht 20–30 g",              status:"offen", hinweis:"Für die ersten Würfe auf der Wiese – ohne Haken." }
    ]
  },

  rute: [
    { t:"Länge 1,90–2,10 m", x:"Beim Twitchen zeigt die Spitze nach unten zum Wasser. Längere Ruten schlagen dabei ins Wasser oder an den Körper und ermüden schneller. Vom Boot eher 1,90 m, vom Ufer mit Schilfkante eher 2,10 m." },
    { t:"Wurfgewicht ca. 15–50 g / Power MH", x:"Deine Köder liegen bei 15–40 g. Das Optimum einer Rute liegt meist in der Mitte ihres WG – also nicht eine 10–30 g kaufen und dauerhaft 35 g werfen. Wenn mehr große Jerks (60 g+) geplant sind, eine eigene Jerkrute in Heavy überlegen." },
    { t:"Aktion Fast bis Extra-Fast", x:"Eine straffe, schnell zurückfedernde Spitze setzt jeden Schlag in Köderbewegung um. Zu weiche Ruten 'schlucken' den Twitch, zu brettharte reißen den Köder aus dem Wasser und schlitzen Zanderbisse aus." },
    { t:"Kurzer Griff, Triggergriff", x:"Der Griff darf beim Twitchen nicht am Unterarm oder an der Jacke hängenbleiben. Split-Grip oder kurzer Kork/EVA. Der Trigger unter dem Rollenhalter gibt Halt für den Zeigefinger." },
    { t:"Gewicht & Balance", x:"Du twitchst stundenlang – jedes Gramm zählt. Zum Kauf die Rolle mitnehmen: Die Kombo sollte etwa am Vorgriff im Gleichgewicht liegen, dann bleibt das Handgelenk entspannt." },
    { t:"Wichtig: Casting-Rute!", x:"Baitcast braucht eine Casting-Rute mit kleinen Ringen oben auf dem Blank. Eine Spinnrute (Ringe unten, große Startringe) passt nicht." }
  ],

  rolle: [
    { t:"Linkshand richtig kaufen", x:"Shimano: ungerade Nummer = links (z. B. 151 statt 150). Daiwa: 'L' im Namen (z. B. …HL / …XHL). Abu Garcia: 'L' oder 'LH'. Im Shop immer explizit 'Left Hand' prüfen – das ist der häufigste Fehlkauf." },
    { t:"Größe 100–150", x:"Low-Profile-Rollen der Größe 100–150 passen in die Hand, fassen 100–120 m Geflochtene 0,16 und reichen für Hecht und Zander. Größere (200–300) sind fürs Twitchen unnötig schwer." },
    { t:"Übersetzung ~7:1 (HG)", x:"Beim Twitchen entsteht nach jedem Schlag Schlaffschnur, die schnell wieder eingeholt werden muss. ~7:1 (HG) ist der Allround-Sweetspot. 6:1 ist eher für tief laufende Crankbaits, 8:1 (XG) für sehr schnelles Einholen." },
    { t:"Wurfbremse – das Herzstück", x:"Sie verhindert, dass die Spule schneller dreht als der Köder fliegt (sonst: Perücke). Magnetbremse: einfach und stufenlos am Rad einzustellen, gut für Einsteiger. Zentrifugalbremse (Shimano SVS): sehr gleichmäßig, Einstellung unter dem Seitendeckel. Digitalbremse (Shimano DC): regelt elektronisch selbst nach – am fehlerverzeihendsten, besonders bei Wind." },
    { t:"Bremskraft ≥ 5 kg", x:"Für Hecht reicht das gut. Wichtiger als die Maximalkraft ist, dass die Bremse ruckfrei anläuft – beim Biss in der Twitch-Pause." },
    { t:"Leichte Spule", x:"Je leichter die Spule, desto früher läuft sie bei leichten Ködern an und desto weniger überdreht sie. Bei 15 g ist das spürbar, bei 40 g kaum." }
  ],

  schnur: [
    { t:"Hauptschnur: Geflochtene 0,15–0,19 mm", x:"Geflochtene hat keine Dehnung – jeder Twitch kommt direkt am Köder an, Bisse auch. 8-fach geflochten läuft runder und leiser durch die Ringe. 100–120 m reichen völlig." },
    { t:"Unterfüttern", x:"Unter die Geflochtene ein paar Meter Mono oder ein Streifen Isolierband auf die Spule, sonst rutscht die Schnur unter Last auf der Spule durch." },
    { t:"Hecht = bissfestes Vorfach", x:"Wo Hechte vorkommen, immer Stahl (7×7, flexibel) oder Titan, 10–15 kg, 30–40 cm. Fluorocarbon allein ist nicht bissfest – auch Zander-Gewässer haben fast immer Hechte." },
    { t:"Snap statt Wirbel", x:"Jerkbaits drehen sich nicht – ein Wirbel ist unnötig und macht die Spitze schwerer. Ein starker Snap am Vorfach reicht für schnellen Köderwechsel." }
  ],

  preisklassen: [
    {
      stufe:"Einstieg", preis:"ca. 150–250 € (Rute + Rolle)",
      rolle:"z. B. Shimano SLX 151 HG, Daiwa Tatula/Fuego (Linkshand), Abu Garcia Revo SX/Pro Max (LH)",
      rute:"z. B. Daiwa Prorex X, Savage Gear SG4, Westin W3 – jeweils die Casting-Version, ca. 2,00 m, 15–50 g",
      bekommst:"Funktioniert sauber, Magnet- oder Zentrifugalbremse, ordentliche Blanks. Damit lernst du das Werfen vollständig.",
      grenzen:"Bremse braucht mehr Feingefühl beim Einstellen, mehr Perücken bei Wind und leichten Ködern. Ruten etwas schwerer, Blank weniger sensibel."
    },
    {
      stufe:"Mittelklasse", preis:"ca. 250–450 €",
      rolle:"z. B. Shimano SLX DC 151 HG oder Curado DC 151 HG (Digitalbremse), Daiwa Tatula SV TW (L), Shimano Curado (K)",
      rute:"z. B. Shimano Zodias, Daiwa Tatula, Westin W4 – Casting, 15–50 g",
      bekommst:"Deutlich feinere Bremse → weniger Perücken, besonders mit DC (Digitalbremse) fast idiotensicher. Leichtere Kombo → stundenlanges Twitchen ermüdet weniger. Sensiblere Rute → Zanderbisse in der Pause besser spürbar.",
      grenzen:"Kostet mehr, aber hier ist der größte Sprung pro Euro – vor allem bei der Rolle."
    },
    {
      stufe:"Gehoben", preis:"ca. 600 € und mehr",
      rolle:"z. B. Shimano Metanium/Antares, Daiwa Steez/Zillion",
      rute:"z. B. Shimano Expride, Daiwa Steez, Westin W6",
      bekommst:"Extrem leichte Spulen und Kombos, feinste Bremsabstimmung, Top-Materialien und lange Haltbarkeit.",
      grenzen:"Für die erste Baitcast kaum spürbar besser als Mittelklasse – das Plus merkst du erst mit Erfahrung. Fehler beim Lernen (Perücken, Steinkontakt) tun hier mehr weh."
    }
  ],

  mehrAusgeben: [
    "Das Geld zuerst in die ROLLE stecken: Die Bremse entscheidet, ob Baitcast Spaß macht oder ob du ständig Perücken entwirrst. Eine gute Rolle an einer mittleren Rute ist besser als umgekehrt.",
    "Der größte Sprung liegt zwischen Einstieg und Mittelklasse – vor allem durch Digitalbremsen (Shimano DC), die Fehler beim Werfen selbst ausgleichen.",
    "Mehr Geld bei der Rute bringt vor allem weniger Gewicht und mehr Gefühl – beim Twitchen über Stunden ein echter Unterschied, aber kein Muss für den Start.",
    "Ab der gehobenen Klasse zahlst du für die letzten Prozent. Erst sinnvoll, wenn du weißt, was dich an der ersten Kombo stört.",
    "Gebraucht kaufen lohnt sich bei Baitcastern: Viele steigen wieder aus – gute Mittelklasse-Rollen gibt es oft deutlich günstiger. Linkshand-Ausführung prüfen!"
  ],

  start: [
    { t:"Spulenspannung (Tension Knob)", x:"Köder einhängen, Rute waagerecht halten, Freilauf drücken. Den Knopf neben der Kurbel so einstellen, dass der Köder langsam und gleichmäßig sinkt und die Spule beim Aufsetzen sofort stoppt. Bei jedem deutlich anderen Ködergewicht neu einstellen." },
    { t:"Wurfbremse anfangs hoch", x:"Magnet- oder Zentrifugalbremse zu Beginn auf etwa 70–80 % stellen. Mit jedem Erfolg eine Stufe zurück. Weite kommt später – erst Kontrolle." },
    { t:"Daumen ist die eigentliche Bremse", x:"Der Daumen liegt leicht auf der Spule. Beim Wurf locker lassen, gegen Ende des Fluges leicht auflegen und beim Aufschlag des Köders sofort stoppen. Genau hier entstehen die meisten Perücken." },
    { t:"Erst auf der Wiese üben", x:"Mit Übungsgewicht 20–30 g, ohne Haken. Kurze, ruhige Würfe – nicht mit voller Kraft. Seitlich oder über Kopf, aber gleichmäßig beschleunigen statt reißen." },
    { t:"Nicht gegen den Wind werfen", x:"Gegenwind bremst den Köder ab, die Spule läuft weiter → Perücke. Anfangs Rücken- oder Seitenwind wählen, bei Gegenwind Bremse hochdrehen." },
    { t:"Perücke lösen", x:"Daumen fest auf die Spule, ein paar Meter Schnur mit der Hand abziehen, dann Daumen drauf und ein paar Kurbelumdrehungen – oft löst sich die Schlinge. Nicht an Schlaufen reißen." },
    { t:"Spule 'markieren'", x:"Trick zum Üben: ca. 20 m Schnur abziehen und ein Stück Klebeband auf die verbliebene Schnur auf der Spule kleben, dann wieder aufkurbeln. Eine Perücke kann dann nie tiefer als bis zum Klebeband gehen." }
  ],

  twitchen: [
    { t:"Haltung", x:"Rutenspitze zeigt nach unten Richtung Wasser. Die Twitches kommen aus dem Handgelenk, nicht aus dem ganzen Arm." },
    { t:"Schlag auf Schlaffschnur", x:"Kurze, harte Schläge in leicht durchhängende Schnur – der Köder bricht seitlich aus. Bei straffer Schnur zieht er nur geradeaus. Nach jedem Schlag Schlaffschnur aufkurbeln." },
    { t:"Rhythmus variieren", x:"z. B. Twitch-Twitch-Pause, oder Twitch-Twitch-Twitch-lange Pause. Im kalten Wasser deutlich längere Pausen (bis mehrere Sekunden)." },
    { t:"Der Biss kommt in der Pause", x:"Suspender bleiben in der Pause stehen – genau dann greifen Hecht und Zander meist zu. Schnur beobachten, beim Ruck sofort anschlagen." },
    { t:"Anschlag", x:"Mit Geflochtener kurz und kräftig zur Seite oder nach oben, Schnur dabei straff. Bremse vorher richtig eingestellt (ca. 1/3 der Schnurtragkraft)." },
    { t:"Wo und wann", x:"Flache Buchten, Schilfkanten, Seerosenfelder, Krautkanten. Beste Zeit Frühjahr nach der Schonzeit und Herbst. Schonzeiten Hecht/Zander in SH beachten!" }
  ],

  fehler: [
    "Rechtshand-Rolle gekauft – vor dem Kauf 'Left Hand' prüfen.",
    "Spinnrute statt Casting-Rute – Ringe müssen oben auf dem Blank sitzen.",
    "Zu leichte Köder für den Anfang – unter 15 g wird Baitcast schwierig. 20–30 g lernen sich am leichtesten.",
    "Mit voller Kraft werfen – Rhythmus statt Kraft.",
    "Wurfbremse zu früh ganz runter – Weite kommt mit der Übung.",
    "Ohne Stahlvorfach auf Hecht – Fluorocarbon wird durchgebissen."
  ]
};

/* ---------- 3) GEWÄSSER ---------- */
const GEWAESSER = {
  eider:       { key:"eider",       name:"Eider",              typ:"Fluss / Brackwasser", hinweis:"Leichte bis mittlere Strömung, Brackwasser-Einfluss. (In deiner Notiz auch \"Ida\".)" },
  nok:         { key:"nok",         name:"Nord-Ostsee-Kanal",  typ:"Kanal",               hinweis:"Ruhiger, tiefer Kanal – gute Kanten & Uferstrukturen." },
  elbe:        { key:"elbe",        name:"Elbe",               typ:"Großer Strom",        hinweis:"Starke Strömung, Buhnen, Tidenhub – schwerere Gewichte nötig." },
  see:         { key:"see",         name:"See / Teich",        typ:"Stillwasser",         hinweis:"Keine Strömung – leichte Gewichte reichen." },
  forellensee: { key:"forellensee", name:"Forellensee (Put & Take)", typ:"Stillwasser",   hinweis:"Besatzforellen, oft klares Wasser." },
  ostsee:      { key:"ostsee",      name:"Ostsee (Küste)",     typ:"Brandung / Mole",     hinweis:"Salzwasser – salzwasserfestes Gerät, Wurfweite zählt." },
  nordsee:     { key:"nordsee",     name:"Nordsee (Küste)",    typ:"Brandung",            hinweis:"Mehr Wellen/Strömung – schwerere Bleie." },
  kutter:      { key:"kutter",      name:"Kutter / Hochsee",   typ:"Boot",                hinweis:"Senkrecht angeln (Pilken) statt werfen." }
};

/* ---------- 4) FISCHE + ANSÄTZE ----------
   status:  "machbar" (✅ mit aktuellem Setup)
            "bedingt" (🟡 geht mit vorhandenem Gerät, ideal wäre Wunschliste)
            "wunsch"  (❌ braucht Wunschliste-Setup)
   setup:   Schlüssel aus AKTUELL (setup1..3)
   braucht: Schlüssel aus WUNSCH (bei "bedingt"/"wunsch")
   montage: geordnete Kette der Montage (Komponente → Detail, mit Gewichten)
------------------------------------------------------------ */
const FISCHE = [
  {
    id:"zander", name:"Zander", typ:"Raubfisch", emoji:"🎣",
    gewaesser:["eider","nok","elbe","see"],
    info:"Scheuer Dämmerungsjäger. Steht an Kanten, Löchern, Buhnen und harten Strukturen. Feiner Biss – oft nur ein Zupfen.",
    ansaetze:[
      {
        methode:"Spinnfischen – Gummifisch am Jigkopf (Faulenzen)", status:"machbar", setup:"setup1",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid X8 0,16 mm (geflochten)"},
          {k:"Vorfach", v:"Fluorocarbon 0,26–0,30 mm · ca. 80–100 cm (FG-Knoten)"},
          {k:"Jigkopf", v:"See/NOK 7–12 g · Eider (Strömung) 12–16 g · Elbe 16–25 g"},
          {k:"Köder", v:"schlanker Gummifisch 10–13 cm (z. B. Easy Shiner 5\")"}
        ],
        tipp:"Faulenzen: 1–2 Kurbelumdrehungen, absinken lassen, Kontakt halten. Biss kommt meist beim Absinken – sofort anschlagen."
      },
      {
        methode:"Ansitz – Köderfisch am Grund (Dämmerung/Nacht)", status:"machbar", setup:"setup10",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm"},
          {k:"Laufblei", v:"See 20–30 g · Strömung (Eider/Elbe) 40–60 g"},
          {k:"Gummiperle", v:"1 Prellperle zwischen Blei und Wirbel (schützt den Knoten vor Schlagbelastung)"},
          {k:"Wirbel", v:"Motor Snap 18 kg"},
          {k:"Vorfach", v:"Fluorocarbon 0,30–0,35 mm · 60–80 cm"},
          {k:"Haken", v:"Einzelhaken Gr. 1–1/0 · toter Köderfisch 8–12 cm"}
        ],
        tipp:"Die Black Widow XT Carp (Freilaufrolle + Bissanzeiger) ist hier das richtige Setup. Zur Not geht auch die Prorex, aber ohne Freilaufrolle ungemütlich."
      }
    ]
  },
  {
    id:"hecht", name:"Hecht", typ:"Raubfisch", emoji:"🐊",
    gewaesser:["eider","nok","elbe","see"],
    info:"Aggressiver Räuber im Hinterhalt an Kraut, Seerosen, Totholz und Kanten. Stahlvorfach Pflicht!",
    ansaetze:[
      {
        methode:"Spinnfischen – Gummifisch/Wobbler", status:"machbar", setup:"setup1",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid X8 0,16 mm"},
          {k:"Stahlvorfach", v:"Perca 30–40 cm (zwingend – scharfe Zähne!)"},
          {k:"Jigkopf/Köder", v:"Gummifisch 12–15 cm am Jigkopf 10–20 g · oder Wobbler 10–14 cm"}
        ],
        tipp:"Führung variieren (Stopps, Tempowechsel). Attacken kommen oft direkt beim Wiederanlaufen."
      },
      {
        methode:"Ansitz – Köderfisch unter Pose", status:"machbar", setup:"setup1",
        gewaesser:["eider","nok","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm"},
          {k:"Pose", v:"Laufpose 15–30 g (Tragkraft an Öderfischgröße anpassen)"},
          {k:"Gummiperlen", v:"2 Prellperlen (je eine über und unter der Pose – schützen den Stopper-Knoten)"},
          {k:"Stahlvorfach", v:"Perca 30–40 cm"},
          {k:"Haken", v:"Drilling/Einzel Gr. 1/0 · Köderfisch 10–15 cm"}
        ],
        tipp:"Auftrieb so wählen, dass der Köderfisch die Pose nicht selbst versenkt. Beim Biss kurz Zeit geben, dann anschlagen."
      },
      {
        methode:"Schweres Spinnfischen – Großköder", status:"machbar", setup:"setup25",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"Climax X8 Neverfade 0,20 mm"},
          {k:"Stahlvorfach", v:"Stahl 7×7 oder Titan 15–20 kg · 40–60 cm (zwingend – scharfe Zähne!)"},
          {k:"Snap", v:"starker Snap ab 20 kg"},
          {k:"Köder", v:"Gummifisch 15–23 cm, Spinnerbait, Jerkbait oder Swimbait · gesamt 50–110 g"}
        ],
        tipp:"Große Köder langsam führen und Pausen einbauen, gerade im kalten Wasser. Lange Gummifische mit Zusatzdrilling (Stinger) fischen, weil Hechte oft quer oder von hinten packen."
      }
    ]
  },
  {
    id:"barsch", name:"Flussbarsch", typ:"Raubfisch", emoji:"🐟",
    gewaesser:["eider","nok","elbe","see"],
    info:"Geselliger Schwarmräuber – ideal für aktives Leichtangeln. Findest du einen, sind meist mehr da.",
    ansaetze:[
      {
        methode:"Dropshot / UL-Spinnen", status:"machbar", setup:"setup2",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,06 mm"},
          {k:"Vorfach", v:"Fluorocarbon 0,18–0,22 mm · ca. 1 m"},
          {k:"Dropshot-Blei", v:"See 3–6 g · Strömung 7–12 g (unten angeknotet)"},
          {k:"Haken", v:"Dropshot-Haken Gr. 6–4 · Gummiköder 5–8 cm"}
        ],
        tipp:"Die Presso ist perfekt fein dafür. Köder auf der Stelle zittern lassen – Barsch mag das Reizen."
      },
      {
        methode:"Spinnfischen – kleiner Gummifisch/Spinner", status:"machbar", setup:"setup1",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm"},
          {k:"Vorfach", v:"Fluorocarbon 0,22–0,26 mm · 60–80 cm"},
          {k:"Köder", v:"Gummifisch 7–10 cm am Jigkopf 5–12 g · oder Spinner Gr. 2–3"}
        ],
        tipp:"Für große Barsche (>35 cm) die kräftigere Prorex nehmen – da ist oft auch der Zander nicht weit."
      },
      {
        methode:"Light Game – kleiner Gummifisch/Spinner (aktiv)", status:"machbar", setup:"setup4",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid X8 0,10 mm"},
          {k:"Vorfach", v:"Fluorocarbon 0,20–0,25 mm · 60–100 cm"},
          {k:"Köder", v:"Mini-Gummifisch 5–8 cm am Jigkopf 3–10 g · oder kleiner Spinner"}
        ],
        tipp:"Genau der Einsatzzweck der Savage Gear Revenge – aktiv laufen, an Kanten und Strukturen jiggen, viele Fühlungskontakte spüren."
      }
    ]
  },
  {
    id:"forelle", name:"Forelle (Regenbogen/Bach)", typ:"Raubfisch", emoji:"🐠",
    gewaesser:["forellensee","eider","see"],
    info:"Sauerstoff- und strömungsliebend. Am Forellensee nach Besatz und bei bedecktem Himmel top.",
    ansaetze:[
      {
        methode:"Trout Area – Spoons", status:"machbar", setup:"setup2",
        gewaesser:["forellensee","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,06 mm"},
          {k:"Vorfach", v:"Fluorocarbon 0,16–0,20 mm · ca. 1–1,5 m"},
          {k:"Köder", v:"Spoon 1,5–4 g (aus deiner Zite Spoon-Tasche)"}
        ],
        tipp:"Farben & Einholtempo durchprobieren, bis eine Kombi läuft. Langsam und gleichmäßig führen."
      },
      {
        methode:"Trout Area – Spoons (FTM Black Aryas 2)", status:"machbar", setup:"setup12",
        gewaesser:["forellensee","see"],
        montage:[
          {k:"Hauptschnur", v:"Stroft GTM Monofil 0,14 mm"},
          {k:"Vorfach", v:"Fluorocarbon 0,16–0,18 mm · ca. 1–1,5 m"},
          {k:"Köder", v:"Spoon 1,5–5 g"},
          {k:"Verbindung", v:"Micro Snap ohne Wirbel – damit pendelt der Spoon frei"}
        ],
        tipp:"Monofil 0,14 mm läuft weich und ohne Schnurgedächtnis vom Spoon weg – ideal für leichte Köder. Micro Snap statt Snap-Wirbel, sonst verliert der Spoon seine Aktion."
      },
      {
        methode:"Sbirolino / Pose (Forellensee)", status:"machbar", setup:"setup3",
        gewaesser:["forellensee","see"],
        montage:[
          {k:"Hauptschnur", v:"Monofil 0,25 mm"},
          {k:"Sbirolino", v:"schwimmend/langsam sinkend 10–25 g (Paladin)"},
          {k:"Perle + Wirbel", v:"Prellperle, dann Wirbel"},
          {k:"Vorfach", v:"Fluorocarbon 1,5–2,5 m"},
          {k:"Haken", v:"Gamakatsu Gr. 6 · Berkley PowerBait (auftreibend)"}
        ],
        tipp:"PowerBait so viel, dass der Köder knapp über Grund schwebt. Nach dem Wurf absinken lassen, dann langsam einholen."
      },
      {
        methode:"Passive Zweitangel (Pose, liegend)", status:"machbar", setup:"setup3",
        gewaesser:["forellensee","see"],
        montage:[
          {k:"Hauptschnur", v:"Monofil 0,25 mm"},
          {k:"Laufpose", v:"3–8 g, auf gewünschte Tiefe eingestellt (Stopper + Perle)"},
          {k:"Perle + Wirbel", v:"Prellperle, dann Wirbel"},
          {k:"Vorfach", v:"Fluorocarbon ca. 60–80 cm"},
          {k:"Haken", v:"Gamakatsu Gr. 6 · Berkley PowerBait (auftreibend), sodass der Köder knapp über Grund schwebt"}
        ],
        tipp:"Ideal als passive Zweitangel neben einer aktiv geführten Rute (z. B. die Presso mit Spoons): Rute in den Rutenhalter, Pose beobachten – zieht sie unter oder treibt weg, ist das der Biss. Wichtig: Viele Forellenseen erlauben eine Zweitrute nur gegen Aufpreis oder gar nicht – auf der Tageskarte/Anlagenordnung vorher prüfen."
      },
      {
        methode:"Glas-Montage (Zählmethode)", status:"machbar", setup:"setup12",
        gewaesser:["forellensee","see"],
        montage:[
          {k:"Hauptschnur", v:"Stroft GTM Monofil 0,14 mm"},
          {k:"Glasgewicht", v:"3–4 g, läuft frei auf der Hauptschnur (z. B. FTM Short Glas, SPRO Trout Master Slim)"},
          {k:"Perle + Wirbel", v:"Gummiperle als Knotenschutz, Wirbel Gr. 12–14"},
          {k:"Vorfach", v:"Fluorocarbon 0,14–0,16 mm · 1,5–2 m"},
          {k:"Haken", v:"Gr. 8–10 · 2 Bienenmaden, Mehlwurm, Camola oder Bienenmade + Teigperle"}
        ],
        tipp:"Zählmethode: einmal bis zum Grund zählen (Schnur wird schlaff), dann Schicht für Schicht absuchen – bis 3, 6, 9 … zählen und sehr langsam mit Pausen einholen. Im Winter zuerst tief (70–90 % der Grundzeit). Die Zahl beim Biss merken und alle Ruten auf diese Tiefe stellen. Glas auf Absplitterungen prüfen – scharfe Kanten scheuern die Schnur."
      }
    ]
  },
  {
    id:"rapfen", name:"Rapfen", typ:"Raubfisch", emoji:"🐡",
    gewaesser:["eider","nok","elbe"],
    info:"„Süßwasser-Barrakuda\" – jagt Kleinfisch laut an der Oberfläche (Rapfenschlag) an Strömungskanten & Buhnen.",
    ansaetze:[
      {
        methode:"Spinnfischen – weite Würfe, schnelle Führung", status:"machbar", setup:"setup1",
        gewaesser:["eider","nok","elbe"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm (dünn = Wurfweite)"},
          {k:"Vorfach", v:"Fluorocarbon 0,28–0,30 mm · 80–100 cm"},
          {k:"Köder", v:"Casting-Jig / schlanker Blinker 15–28 g · oder Oberflächen-Wobbler"}
        ],
        tipp:"Köder mitten in die Jagd werfen und zügig knapp unter der Oberfläche führen – imitiert flüchtenden Beutefisch."
      }
    ]
  },
  {
    id:"doebel", name:"Döbel", typ:"Friedfisch (Allesfresser)", emoji:"🐟",
    gewaesser:["eider","nok","elbe"],
    info:"Vorsichtiger Allesfresser der Fließgewässer, oft knapp unter der Oberfläche. Sehr scheu.",
    ansaetze:[
      {
        methode:"Leichtes Spinnen auf große Döbel", status:"bedingt", setup:"setup2", braucht:"bolognese",
        gewaesser:["eider","nok","elbe"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,06 mm"},
          {k:"Vorfach", v:"Fluorocarbon 0,20–0,24 mm · 1 m"},
          {k:"Köder", v:"kleiner Spinner Gr. 1–2 · Mini-Wobbler 3–5 cm"}
        ],
        tipp:"Räuberische Döbel gehen aufs Spinnen. Zum gezielten Ansitz mit Brot/Käse ist aber eine Bolognese (Wunschliste) die richtige Wahl."
      }
    ]
  },
  {
    id:"aal", name:"Aal", typ:"Raubfisch", emoji:"🐍",
    gewaesser:["eider","nok","elbe","see"],
    info:"Nachtaktiver Schlängler mit feiner Nase. Warme Sommernächte, besonders bei Gewitterstimmung.",
    ansaetze:[
      {
        methode:"Grundangeln – Tauwurm (Nachtansitz)", status:"machbar", setup:"setup10",
        gewaesser:["eider","nok","elbe","see"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm"},
          {k:"Laufblei", v:"See 15–25 g · Strömung 30–50 g"},
          {k:"Gummiperle", v:"1 Prellperle zwischen Blei und Wirbel (Knoten-Schutz)"},
          {k:"Wirbel", v:"Motor Snap 18 kg"},
          {k:"Vorfach", v:"Mono/FC 0,30 mm · 40–60 cm"},
          {k:"Haken", v:"Aalhaken (langer Schenkel) Gr. 4–1 · Tauwurm"}
        ],
        tipp:"Die Black Widow XT Carp ist hier optimal – die Freilaufrolle lässt dem Aal Zeit, den Köder zu nehmen. Zur Not geht die Prorex + Glöckchen."
      }
    ]
  },
  {
    id:"quappe", name:"Quappe (Rutte)", typ:"Raubfisch", emoji:"🐟",
    gewaesser:["elbe","eider"],
    info:"Einziger heimischer Dorschartiger im Süßwasser – winteraktiv, geht in kalten Nächten am Grund auf Nahrungssuche.",
    ansaetze:[
      {
        methode:"Grundangeln – Fisch-/Wurmköder (Winternacht)", status:"machbar", setup:"setup10",
        gewaesser:["elbe","eider"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm"},
          {k:"Laufblei", v:"30–60 g (Strömung halten)"},
          {k:"Gummiperle", v:"1 Prellperle (Knoten-Schutz)"},
          {k:"Wirbel", v:"Kleiner Wirbel Gr. 10–12"},
          {k:"Vorfach", v:"Mono 0,30 mm · 40 cm"},
          {k:"Haken", v:"Gr. 1–1/0 · Tauwurmbündel oder Fischfetzen"}
        ],
        tipp:"Kalte, dunkle Nächte (Nov–Feb) sind die Zeit. Köder direkt am Grund, die Black Widow XT Carp mit Bissanzeiger ist komfortabler als die Prorex."
      }
    ]
  },
  {
    id:"karpfen", name:"Karpfen", typ:"Friedfisch", emoji:"🎏",
    gewaesser:["see","nok","eider"],
    info:"Kräftiger Kämpfer, der Anfüttern und Geduld belohnt. Braucht kräftiges Ansitzgerät + Selbsthakmontage.",
    ansaetze:[
      {
        methode:"Ansitz – Selbsthak-Montage (Boilie/Mais)", status:"machbar", setup:"setup10",
        gewaesser:["see","nok","eider"],
        montage:[
          {k:"Hauptschnur", v:"Daiwa Monofil 0,35 mm (Black Widow + Baitrunner)"},
          {k:"Blei", v:"Birnenblei/Inline 60–120 g · Selbsthakmontage"},
          {k:"Haarmontage", v:"10–15 cm · Boilie, Mais oder Pellet am Haar"},
          {k:"Haken", v:"Karpfenhaken Gr. 4–8"},
          {k:"Vorfach", v:"FC 0,298 mm · 30–50 cm"}
        ],
        tipp:"Genau der Einsatzzweck der Black Widow XT Carp (Baitrunner). Rute ins Rutenhalter, Baitrunner öffnen – Karpfen laufen beim Biss, Schnur läuft frei. Erst beim Anhieb Baitrunner schließen."
      },
      {
        methode:"Feederangeln – Futterkorb/Method-Feeder", status:"machbar", setup:"setup5",
        gewaesser:["see","nok","eider"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,12 mm (Ninja X Feeder) + Mono/FC-Vorfach"},
          {k:"Method-Feeder", v:"30–60 g · Pellet/Groundbait pressen"},
          {k:"Vorfach", v:"FC 0,298 mm · 20–30 cm (kurz – Selbsthak-Effekt)"},
          {k:"Haken", v:"Karpfenhaken Gr. 8–12 · Mais, Pellet, Tigernuss"}
        ],
        tipp:"Der Ninja X Feeder für mittlere Distanzen – Quivertip auf feine Bisse beobachten, Karpfen haken sich am Method-Feeder oft selbst."
      }
    ]
  },
  {
    id:"schleie", name:"Schleie", typ:"Friedfisch", emoji:"🐟",
    gewaesser:["see","nok"],
    info:"Heimlicher Schlammbewohner mit vorsichtigem Biss. Aufsteigende Blasen verraten fressende Schleien.",
    ansaetze:[
      {
        methode:"Stippen an der Krautkante", status:"machbar", setup:"setup7",
        gewaesser:["see","nok"],
        montage:[
          {k:"Feste Vorfachschnur", v:"0,10–0,14 mm, am Gummizug, Länge ca. 1,5–2 m (kürzer als die Rute – zum Reinschwingen)"},
          {k:"Pose", v:"feine Stipp-Pose 1–3 g"},
          {k:"Schrotblei", v:"aufgeteilt, fein ausgebleit"},
          {k:"Haken", v:"Gr. 8–12 · Wurm/Mais/Made"}
        ],
        tipp:"Genau der Einsatzzweck der Hyperloop-Stippe – maximale Feinfühligkeit direkt an der Krautkante, aufsteigende Blasen verraten die Fressstelle. Fisch landen: Rute in einem Bogen zu dir heranschwingen (nicht senkrecht hochziehen!), dabei kommt die Spitze samt Montage in deine Reichweite. Wenig Platz zum Schwingen (Bäume/Steg)? Dann die Segmente einschieben, bis die Spitze erreichbar ist."
      },
      {
        methode:"Feederangeln – Method-Feeder", status:"machbar", setup:"setup5",
        gewaesser:["see","nok"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,12 mm (Ninja X Feeder) + Mono/FC-Vorfach"},
          {k:"Method-Feeder", v:"20–40 g · Pellet/Futterbrei pressen"},
          {k:"Vorfach", v:"FC 0,180–0,200 mm · 20–30 cm"},
          {k:"Haken", v:"Gr. 10–14 · Mais, Wurm, Pellet"}
        ],
        tipp:"Schleie auf den Method-Feeder – kurzes Vorfach für schnellen Selbsthak-Effekt, Quivertip auf ganz feinen, zögernden Biss beobachten."
      },
      {
        methode:"Ansitz (Dämmerung) – Laufpose am Grund", status:"machbar", setup:"setup10",
        gewaesser:["see","nok"],
        montage:[
          {k:"Hauptschnur", v:"Monofil 0,30 mm (Black Widow)"},
          {k:"Laufpose", v:"3–8 g · Tiefeneinstellung knapp über Grund"},
          {k:"Schrotblei", v:"fein aufgeteilt, 1 Fühlerblei"},
          {k:"Vorfach", v:"FC 0,200 mm · 40–60 cm"},
          {k:"Haken", v:"Gr. 8–12 · Wurm, Mais, Brot"}
        ],
        tipp:"Schleie gehen in ruhigen Dämmerungsstunden – flache Buchten, Krautrand. Baitrunner auf ganz leicht: Schleien beißen zögerlich und kehren oft um."
      }
    ]
  },
  {
    id:"rotauge", name:"Rotauge / Weißfisch", typ:"Friedfisch", emoji:"🐟",
    gewaesser:["eider","nok","see","elbe"],
    info:"Häufigster Schwarmfisch, ganzjährig fangbar – der klassische Posenfisch (auch Rotfeder, Brasse, Aland).",
    ansaetze:[
      {
        methode:"Stippen (Posenangeln)", status:"machbar", setup:"setup7",
        gewaesser:["eider","nok","see","elbe"],
        montage:[
          {k:"Feste Vorfachschnur", v:"0,10–0,14 mm, am Gummizug, Länge ca. 1,5–2 m (kürzer als die Rute – zum Reinschwingen)"},
          {k:"Pose", v:"1–3 g je nach Strömung"},
          {k:"Schrotblei", v:"fein ausgebleit, ein Fühlerblei am Grund"},
          {k:"Haken", v:"Gr. 14–18 · Made/Mais/Teig"}
        ],
        tipp:"Klassischer Fall für die Hyperloop-Stippe – entspanntes Posenangeln mit maximaler Feinfühligkeit. Fisch landen: Rute in einem Bogen zu dir heranschwingen (nicht senkrecht hochziehen!), dabei kommt die Spitze samt Montage in deine Reichweite. Wenig Platz zum Schwingen? Dann die Segmente einschieben, bis die Spitze erreichbar ist."
      },
      {
        methode:"Grund-/Feederangeln (weitere Distanz)", status:"machbar", setup:"setup5",
        gewaesser:["eider","nok","see","elbe"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,12 mm (Ninja X Feeder) + Mono/FC-Vorfach 0,20–0,25 mm"},
          {k:"Futterkorb/Grundblei", v:"20–40 g"},
          {k:"Vorfach", v:"0,14–0,16 mm · ca. 40–60 cm"},
          {k:"Haken", v:"Gr. 14–18 · Made/Mais/Teig"}
        ],
        tipp:"Wenn's weiter raus oder mit Futterkorb gehen soll statt Stippe – der Ninja X Feeder deckt größere Distanzen ab."
      }
    ]
  },
  {
    id:"wels", name:"Wels (Waller)", typ:"Raubfisch", emoji:"🐋",
    gewaesser:["elbe","nok","see"],
    info:"Europas größter Süßwasserfisch. Kräftiges Spezialgerät zwingend – Sicherheit geht vor.",
    ansaetze:[
      {
        methode:"Ansitz – Köderfisch/Tauwurmbündel", status:"wunsch", braucht:"wels",
        gewaesser:["nok","see"],
        montage:[
          {k:"Hauptschnur", v:"Geflochten 0,40–0,45 mm"},
          {k:"Schlagschnur", v:"Monofil 0,8–1 mm"},
          {k:"Blei/Unterwasserpose", v:"nach Methode, 60–150 g"},
          {k:"Haken", v:"großer Einzelhaken/Drilling · Köderfisch od. Tauwurmbündel"}
        ],
        tipp:"Mit deinem aktuellen Gerät nicht machbar. Dafür das Wels-Setup. Großwels in der Elbe (2 m+) ist nochmal eine eigene Liga (Spezialgerät + Boot/Guide)."
      }
    ]
  },
  {
    id:"dorsch", name:"Dorsch", typ:"Meeresfisch", emoji:"🐟",
    gewaesser:["kutter","ostsee"],
    info:"Klassischer Kutterfisch der Ostsee. Senkrecht gepilkt vom Boot – oder von der Küste in der kalten Jahreszeit.",
    ansaetze:[
      {
        methode:"Pilken vom Kutter", status:"wunsch", braucht:"pilk",
        gewaesser:["kutter"],
        montage:[
          {k:"Hauptschnur", v:"Geflochten 0,20–0,25 mm"},
          {k:"Pilker", v:"Ostsee 60–120 g · Nordsee bis 200 g"},
          {k:"Beifänger", v:"1–2 Twister (rot/schwarz) über dem Pilker"},
          {k:"Vorfach", v:"Monofil 50–70 cm"}
        ],
        tipp:"Braucht die kompakte Pilkrute (Wunschliste) – senkrecht ablassen/anheben. Deine langen Spinn-/Sbiro-Ruten passen dafür nicht."
      }
    ]
  },
  {
    id:"hering", name:"Hering / Makrele", typ:"Meeresfisch", emoji:"🐟",
    gewaesser:["ostsee","nok","kutter"],
    info:"Saisonaler Schwarmfisch – im Frühjahr/Herbst von Molen und Häfen mit Mehrhaken-Paternoster.",
    ansaetze:[
      {
        methode:"Heringspaternoster von der Mole", status:"bedingt", setup:"setup1", braucht:"paternoster",
        gewaesser:["ostsee","nok"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm (vorhanden)"},
          {k:"Paternoster", v:"fertiges System mit 5–7 Haken (Lametta)"},
          {k:"Abschlussblei", v:"30–60 g je nach Wurfweite/Strömung"}
        ],
        tipp:"Genau hier reicht deine Prorex (+ Freams) laut deiner eigenen Liste völlig aus – nur ein fertiges Paternoster (5–10 €) dazu."
      }
    ]
  },
  {
    id:"wolfsbarsch", name:"Wolfsbarsch", typ:"Meeresfisch", emoji:"🐟",
    gewaesser:["ostsee","nordsee","eider"],
    info:"Kämpferischer Küstenräuber – wird an Molen, Stränden und Brackwasser aktiv beangelt.",
    ansaetze:[
      {
        methode:"Spinnfischen an der Küste", status:"bedingt", setup:"setup1", braucht:"brandung",
        gewaesser:["ostsee","nordsee","eider"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm (nach Salzwasser gut spülen!)"},
          {k:"Vorfach", v:"Fluorocarbon 0,30–0,35 mm · 1 m"},
          {k:"Köder", v:"Gummifisch/Wobbler/Blinker 10–20 g"}
        ],
        tipp:"Aktiv gespinnt geht der Wolfsbarsch mit der Prorex. Fürs klassische Grundangeln an der Brandung brauchst du das Brandungs-Setup.",
        gezeiten:"An der Nordsee/Eider (echter Tidenhub): am produktivsten ca. 1–2 h vor bis nach Niedrigwasser – die Strömung konzentriert Kleinfisch, den der Wolfsbarsch jagt. An der Ostsee sind Gezeiten minimal (~20 cm) – hier zählt Wind/Wellengang mehr als die Tide."
      }
    ]
  },
  {
    id:"flunder", name:"Flunder / Scholle", typ:"Meeresfisch", emoji:"🐟",
    gewaesser:["ostsee","nordsee","eider"],
    info:"Plattfische am sandigen Grund – klassisch mit Wattwurm an der Brandung (Ost- & Nordsee).",
    ansaetze:[
      {
        methode:"Brandungsangeln – Grundmontage mit Wattwurm", status:"wunsch", braucht:"brandung",
        gewaesser:["ostsee","nordsee","eider"],
        montage:[
          {k:"Hauptschnur", v:"Geflochten 0,18–0,25 mm + mono Schlagschnur 0,40–0,50 mm"},
          {k:"Krallenblei", v:"Ostsee 100–150 g · Nordsee 150–200 g (hält im Sand/Strömung)"},
          {k:"Vorfach", v:"Brandungsvorfach mit 2–3 Haken (Perlen/Auftrieb)"},
          {k:"Haken", v:"Gr. 2–1/0 · Watt-/Seeringelwurm"}
        ],
        tipp:"Braucht die lange Brandungsrute + Weitwurfrolle (Wunschliste). Deine Süßwasser-Setups reichen für Wurfweite & Salzwasser nicht.",
        gezeiten:"Nordsee/Wattenmeer: klassisch mit der auflaufenden Flut werfen – Plattfische ziehen dann mit dem Wasser Richtung Ufer/Watt zum Fressen. Ostsee: kaum Tideneinfluss, hier zählt eher Wetter/Wind als die Gezeiten."
      }
    ]
  },
  {
    id:"meerforelle", name:"Meerforelle", typ:"Meeresfisch", emoji:"🐟",
    gewaesser:["ostsee","eider"],
    info:"Der Küsten-Klassiker in SH. Silberblanke Kämpferin – vom Ufer der Ostsee und im Brackwasser der Eider blank gefischt. Frühjahr & Herbst top.",
    ansaetze:[
      {
        methode:"Küstenspinnen – Blinker/Küstenwobbler", status:"bedingt", setup:"setup1", braucht:"kuestenspinn",
        gewaesser:["ostsee","eider"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm (nach Salzwasser gründlich spülen!)"},
          {k:"Vorfach", v:"Fluorocarbon 0,28–0,35 mm · ca. 1–1,5 m"},
          {k:"Köder", v:"Küstenblinker/-wobbler 12–28 g (weit werfen)"}
        ],
        tipp:"Dafür ist die Salmonoid SG2 (3,05 m) da: Sie wirft Küstenblinker weit und federt die Fluchten der Meerforelle ab. Wurfweite & Wathose sind hier Gold wert. Nach dem Angeln Rute und Rolle mit Süßwasser abspülen.",
        gezeiten:"Ostsee: kaum Tideneinfluss (~20 cm) – wichtiger ist bewegtes Wasser durch Wind/Strömung. Eider (Brackwasser): hier gibt's echten Tidenhub – am besten 2 h vor bis 2 h nach Niedrigwasser, wenn die Forellen in der ablaufenden Strömung jagen."
      }
    ]
  },
  {
    id:"hornhecht", name:"Hornhecht", typ:"Meeresfisch", emoji:"🐟",
    gewaesser:["ostsee"],
    info:"Kommt im Frühjahr (etwa Mai) in Schwärmen an die Ostseeküste. Spaßiger, grätiger Fisch – ideal, um Küstenspinnen zu lernen.",
    ansaetze:[
      {
        methode:"Küstenspinnen – kleiner Blinker (mit Wollfaden)", status:"bedingt", setup:"setup1", braucht:"kuestenspinn",
        gewaesser:["ostsee"],
        montage:[
          {k:"Hauptschnur", v:"J-Braid 0,16 mm (Salzwasser abspülen)"},
          {k:"Vorfach", v:"Fluorocarbon 0,28 mm · 1 m"},
          {k:"Köder", v:"kleiner Blinker 10–20 g, oft mit rotem Wollfaden dahinter"}
        ],
        tipp:"Der schmale Knochenschnabel hakt schlecht – ein Stück rote Wolle hinter dem Blinker verfängt sich in den Zähnen und erhöht die Hakquote. Perfekter Übungsfisch.",
        gezeiten:"Kaum Tideneinfluss an der Ostsee – wichtiger als die Gezeiten ist die Schwarmpräsenz im Frühjahr (Mai), oft tagsüber bei ruhigem, klarem Wasser."
      }
    ]
  }
];

/* ---------- 5) KNOTENKUNDE ----------
   Für Einsteiger: so wenige Knoten wie möglich, so sicher wie nötig.
   Mit diesen 4 Knoten deckst du ALLE deine aktuellen Setups ab.
------------------------------------------------------------ */
const KNOTEN_REGELN = [
  { icon:"💧", titel:"Immer anfeuchten", text:"Vor dem Zuziehen den Knoten mit Speichel oder Wasser befeuchten. Trocken zugezogen wird die Schnur heiß und verliert bis zu 50 % Tragkraft." },
  { icon:"🐢", titel:"Langsam zuziehen", text:"Gleichmäßig und ohne Ruck festziehen – an beiden Enden gleichzeitig, damit sich der Knoten sauber legt." },
  { icon:"✂️", titel:"Enden richtig kürzen", text:"Überstand nicht bündig an der Kante abschneiden – 1–2 mm stehen lassen, sonst kann der Knoten aufrutschen." },
  { icon:"🏠", titel:"Trocken üben", text:"Übe jeden Knoten erst zu Hause mit dickerer Schnur, bis er sitzt. Am Wasser mit kalten Fingern ist es schwerer." }
];

const KNOTEN = [
  {
    id:"palomar", name:"Palomar-Knoten", niveau:"Anfänger", sterne:1,
    wofuer:"Schnur an ein Öhr binden: Wirbel, Snap/Karabiner, Haken, Jigkopf. DEIN Standardknoten für die geflochtene J-Braid (Prorex & Presso).",
    warum:"Der stärkste wirklich einfache Knoten – perfekt für Geflecht, kaum Kraftverlust, schwer falsch zu machen.",
    schritte:[
      "Lege die Schnur zu einer Schlaufe und stecke die DOPPELTE Schnur durch das Öhr (bei sehr kleinen Öhren ggf. zweimal durchführen).",
      "Mache mit der doppelten Schnur einen einfachen Überhandknoten (locker lassen) – Haken/Wirbel hängt in der unteren Schlaufe.",
      "Führe die Schlaufe komplett über den Haken/Wirbel herum.",
      "Anfeuchten, an Hauptschnur und Ende gleichmäßig festziehen. Überstand auf ~2 mm kürzen."
    ],
    sicher:"Sehr sicher, wenn die Schlaufe sauber über den Köder gestülpt wird und du vor dem Zuziehen anfeuchtest.",
    svg:`<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Palomar-Knoten Schema">
      <ellipse cx="238" cy="60" rx="14" ry="20" fill="none" stroke="#9db6c4" stroke-width="3"/>
      <path d="M20 46 C120 46 190 46 224 54" fill="none" stroke="#33c3a6" stroke-width="3"/>
      <path d="M20 74 C120 74 190 74 224 66" fill="none" stroke="#33c3a6" stroke-width="3"/>
      <path d="M252 60 C275 40 275 80 252 60" fill="none" stroke="#33c3a6" stroke-width="3"/>
      <circle cx="90" cy="60" r="15" fill="none" stroke="#eaf3f7" stroke-width="3"/>
      <text x="60" y="105" fill="#9db6c4" font-size="11" font-family="sans-serif">doppelte Schnur → Überhandknoten → Schlaufe über den Haken</text>
    </svg>`
  },
  {
    id:"clinch", name:"Verbesserter Clinch-Knoten", niveau:"Anfänger", sterne:1,
    wofuer:"Schnur an ein Öhr binden – ideal für monofile & Fluorocarbon-Schnur (deine Vorfächer und den Sbiro).",
    warum:"Der Klassiker für Mono/FC. „Verbessert“ heißt: das Ende läuft am Schluss noch durch die große Schlaufe – das macht ihn rutschfest.",
    schritte:[
      "Schnur durch das Öhr stecken, ca. 15 cm Ende überstehen lassen.",
      "Das Ende 5–7× um die Hauptschnur wickeln (bei dünner Schnur eher 7×).",
      "Das Ende zurück durch die erste kleine Schlaufe direkt am Öhr führen.",
      "Dann das Ende zusätzlich durch die große Schlaufe führen, die dabei entstanden ist (= „verbessert“).",
      "Anfeuchten, langsam an der Hauptschnur ziehen, bis sich die Wicklungen sauber legen. Kürzen."
    ],
    sicher:"Für geflochtene Schnur NICHT ideal (kann rutschen) – dafür lieber den Palomar. Für Mono/FC top.",
    svg:`<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clinch-Knoten Schema">
      <ellipse cx="60" cy="60" rx="13" ry="18" fill="none" stroke="#9db6c4" stroke-width="3"/>
      <path d="M280 60 C200 60 150 60 90 60" fill="none" stroke="#33c3a6" stroke-width="3"/>
      <g stroke="#33c3a6" stroke-width="3" fill="none">
        <path d="M95 60 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0 q10 -14 20 0"/>
      </g>
      <path d="M95 66 C120 80 180 80 210 66" fill="none" stroke="#eaf3f7" stroke-width="2.5" stroke-dasharray="4 3"/>
      <text x="40" y="105" fill="#9db6c4" font-size="11" font-family="sans-serif">durchs Öhr → 5–7× wickeln → zurück durch beide Schlaufen</text>
    </svg>`
  },
  {
    id:"grinner", name:"Doppelter Grinner (Uni-to-Uni)", niveau:"Etwas Übung", sterne:2,
    wofuer:"Schnur an Schnur: Hauptschnur direkt mit dem Vorfach verbinden, wenn du KEINEN Wirbel dazwischen setzt.",
    warum:"Zuverlässige Schnur-an-Schnur-Verbindung, die sich noch gut merken lässt. (Tipp: Am einfachsten ist es, stattdessen einen Wirbel/Snap zu benutzen – dann brauchst du diesen Knoten gar nicht.)",
    schritte:[
      "Beide Schnüre ca. 15 cm überlappen lassen (parallel nebeneinander).",
      "Mit dem Ende der ersten Schnur eine Schlaufe legen und 4–5× um beide Schnüre wickeln, dann durch die Schlaufe – zuziehen. Das ist EIN Grinner.",
      "Jetzt dasselbe mit dem Ende der zweiten Schnur in die andere Richtung – zweiter Grinner.",
      "Beide Knoten anfeuchten, dann an den beiden Hauptschnüren ziehen, bis die zwei Knoten zusammenrutschen.",
      "Enden kurz abschneiden."
    ],
    sicher:"Sicher, wenn beide Grinner gleich viele Wicklungen haben und du sie fest zusammenziehst. Für dickere Sprünge (0,06 an 0,30) lieber den Wirbel nehmen.",
    svg:`<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Doppelter Grinner Schema">
      <path d="M10 60 H150" stroke="#33c3a6" stroke-width="3" fill="none"/>
      <path d="M290 60 H150" stroke="#2aa0d8" stroke-width="3" fill="none"/>
      <g fill="none" stroke-width="3">
        <rect x="95" y="46" width="34" height="28" rx="8" stroke="#33c3a6"/>
        <rect x="171" y="46" width="34" height="28" rx="8" stroke="#2aa0d8"/>
      </g>
      <text x="55" y="105" fill="#9db6c4" font-size="11" font-family="sans-serif">2 Grinner-Knoten, die zusammengezogen werden</text>
    </svg>`
  },
  {
    id:"rapala", name:"Rapala-Schlaufenknoten", niveau:"Etwas Übung", sterne:2,
    wofuer:"Wobbler & harte Kunstköder direkt anbinden – die feste Schlaufe lässt den Köder frei „spielen“ (mehr Aktion).",
    warum:"Wenn du Wobbler ohne Snap direkt anknotest, würde ein fester Knoten die Bewegung dämpfen. Die Schlaufe hält Abstand und der Köder läuft lebendiger.",
    schritte:[
      "Mache einen einfachen Überhandknoten in die Schnur (offen lassen), ca. 12 cm vom Ende.",
      "Das Ende durch das Köder-Öhr und zurück durch den offenen Überhandknoten fädeln.",
      "Das Ende 3× um die Hauptschnur wickeln.",
      "Das Ende zurück durch den Überhandknoten führen und dann durch die dabei entstandene große Schlaufe.",
      "Anfeuchten, vorsichtig zuziehen – es bleibt eine feste Schlaufe am Köder."
    ],
    sicher:"Etwas fummeliger, aber sicher. Wenn dir das (noch) zu viel ist: Einfach deinen Snap/Karabiner benutzen – der macht dasselbe (Köder pendelt frei) ganz ohne Knoten am Köder.",
    svg:`<svg viewBox="0 0 300 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rapala-Schlaufenknoten Schema">
      <ellipse cx="235" cy="60" rx="13" ry="18" fill="none" stroke="#9db6c4" stroke-width="3"/>
      <path d="M10 60 H150" stroke="#33c3a6" stroke-width="3" fill="none"/>
      <circle cx="175" cy="60" r="18" fill="none" stroke="#33c3a6" stroke-width="3"/>
      <path d="M193 60 H222" stroke="#33c3a6" stroke-width="3" fill="none"/>
      <rect x="110" y="50" width="26" height="20" rx="6" fill="none" stroke="#eaf3f7" stroke-width="2.5"/>
      <text x="45" y="105" fill="#9db6c4" font-size="11" font-family="sans-serif">Knoten hält eine feste Schlaufe – Köder spielt frei</text>
    </svg>`
  }
];

/* Welcher Knoten ist im Berater für welche Verbindung gemeint? (nur Anzeige) */
const KNOTEN_KURZ = {
  palomar:"Palomar", clinch:"Verb. Clinch", grinner:"Dopp. Grinner", rapala:"Rapala-Schlaufe"
};

/* ---------- 6) MEINE EMPFEHLUNG (optional) ----------
   Ergänzt deine bestehende Wunschliste, ohne sie zu ändern.
   Alles hier ist Vorschlag, kein Ersatz.
------------------------------------------------------------ */
const EMPFEHLUNG = {
  reihenfolge: [
    "Deine <b>Rutenseite ist durch</b>: Raubfisch, Forelle, Ansitz, Feeder, Pose und Stippe sind alle abgedeckt. Eine weitere Rute schließt keine Lücke mehr – der Zuwachs kommt jetzt aus Technik und Zubehör.",
    "<b>Alle Ruten sind bestückt</b>: die dritte Aryas läuft jetzt mit der Cardinal X 1000. Bei den beiden Black Widow 2500 fehlt noch die Schnur.",
    "<b>Beim Zubehör bist du praktisch durch</b> – ausrüstungsseitig ist alles Pflichtmaterial vorhanden. Offen bleibt nur die Ersatzspule für die häufig gefischten Rollen; Regenkleidung und Rutentasche sind Komfort. (Der Erlaubnisschein steht dauerhaft als Pflicht in der Checkliste – der gilt gewässerbezogen und ist vor jeder Tour neu zu prüfen, nicht einmalig abzuhaken.)",
    "<b>Küstenspinnen</b> auf Meerforelle/Hornhecht – die Kombi ist komplett: Salmonoid SG2 mit Crossfire LT3000-C und Geflochtener 0,12 mm.",
    "<b>Brandung &amp; Pilk</b> erst kurz vor dem tatsächlichen Küsten-/Kuttertermin kaufen (Kutter vermieten oft Gerät).",
    "<b>Reise-Steckrute &amp; Großwels</b>: Fernziele – ganz nach hinten."
  ],
  setups: {
    kuestenspinn: {
      key:"kuestenspinn", name:"Küstenspinn-Setup (Meerforelle / Hornhecht)",
      rute:"✓ gekauft: Savage Gear Salmonoid SG2 Medium Game · 3,05 m · WG 9–35 g (11/2026)",
      rolle:"✓ vorhanden: Daiwa Crossfire LT3000-C (nach Salzwasser gründlich abspülen)",
      schnur:"Hauptschnur geflochten 0,10–0,12 mm, z. B. Daiwa J-Braid Grand X8 · Vorfach Fluorocarbon 0,28–0,30 mm, 1,0–1,5 m",
      preis:"vorhanden",
      dazu:"Küstenblinker 12–28 g (Snaps, Møre Silda, Hansen Fight), Wathose, Polbrille – Rolle & Schnur nach jedem Einsatz mit Süßwasser spülen",
      warum:"Die Kombi ist komplett: Salmonoid SG2, Crossfire LT3000-C und Geflochtene 0,12 mm.",
      stufen:[
        { label:"💰 Günstiger Einstieg (ca. 180–230 €)", rute:"Savage Gear SGS6 Coastal · 3,00 m · WG 12–36 g (~120 €)", rolle:"Shimano Nasci 4000 XG (~100 €)", schnur:"Daiwa J-Braid X8 0,10 mm + FC-Vorfach 0,28 mm (~20 €)" },
        { label:"⭐ Empfehlung – gehobene Mittelklasse (ca. 300–380 €)", rute:"Sportex Air Spin Seatrout · 3,05 m · WG 15–40 g (~190 €)", rolle:"Daiwa Fuego LT 4000-C (~110 €)", schnur:"Daiwa J-Braid Grand X8 0,10 mm + FC-Vorfach 0,28–0,30 mm (~25 €)" },
        { label:"🏆 Premium (ca. 450–550 €)", rute:"Sportex Kev Spin bzw. HTO Nebula · ~3,00 m · WG bis 40 g (~230–280 €)", rolle:"Shimano Stradic FL 4000 (~180 €)", schnur:"Daiwa J-Braid Grand X8 0,10 mm + Stroft/Seaguar FC-Vorfach (~35 €)" }
      ],
      hinweis:"⚠️ Modelljahre & Preise vor dem Kauf beim Händler (z. B. Moritz) verifizieren – Serien wechseln jährlich, geringe Abweichungen bei Modellbezeichnung/WG möglich."
    }
  },
  zubehoer: [
    { name:"Ersatzspule + Ersatzschnur", warum:"Die letzte offene Position mit Stufe „wichtig“. Bei den Ruten, die du wirklich oft fischst (Prorex, Presso, die Aryas): ein Schnurbruch beendet sonst den Tag. Nicht für jede Rolle nötig.", preis:"ca. 15–30 € je" },
    { name:"Regenkleidung / Angeljacke", warum:"Du hast Ansitz- und Tremarella-Gerät für lange Sessions – nass und ausgekühlt brichst du trotzdem früher ab.", preis:"ca. 60–150 €" },
    { name:"Wathose / Watstiefel", warum:"Erweitert erreichbare Stellen enorm: Eider-Ufer, Küste, Brandung, Meerforelle. Wird erst relevant, wenn das Küstenspinnen dazukommt – dann aber zusammen mit der Rute kaufen.", preis:"ca. 60–150 €" },
    { name:"Rutentasche / Futteral", warum:"Bei 15 Ruten die Position mit dem meisten Alltagsnutzen: Transportschutz und schneller Zugriff, gerade für die 7-teilige Aryas und die 7-m-Stippe.", preis:"ca. 30–80 €" }
  ],
  aufschieben: [
    "<b>Reise-Steckrute</b> aufschieben, solange du deine Heimatgewässer lernst – schön, aber Luxus.",
    "<b>Pilk-/Kuttergerät</b> nicht auf Vorrat kaufen: Viele Kutter vermieten Ausrüstung. Erst kaufen, wenn Kutterangeln „dein Ding“ wird.",
    "<b>Großwels (5c)</b> bleibt Fernziel – erst nach Erfahrung mit normalem Welsangeln (Sicherheit)."
  ]
};

/* ---------- 7) ZUBEHÖR-CHECKLISTE ----------
   Gleicht automatisch mit deinem Bestand ab (Feld "match" = Stichwörter,
   die in deinem Equipment/Zubehör gesucht werden → dann "hast du schon" ✅).
   stufe: "pflicht" | "wichtig" | "nice"
------------------------------------------------------------ */
const ZUBEHOER_CHECK = [
  {
    kategorie:"Dokumente & Pflicht", icon:"📄",
    items:[
      { name:"Fischereischein", stufe:"pflicht", warum:"Ohne geht gar nichts – immer dabeihaben.", match:["fischereischein"] },
      { name:"Erlaubnisschein / Angelkarte fürs Gewässer", stufe:"pflicht", warum:"Gilt gewässerbezogen (Verein/Pächter). Ohne gültige Karte ist es Schwarzfischen.", match:[] },
      { name:"Fangbuch / Fangkarte", stufe:"wichtig", warum:"An vielen Gewässern Pflicht: Fänge dokumentieren. Auch sonst hilfreich zum Lernen.", match:["angeltagebuch","fangbuch"] }
    ]
  },
  {
    kategorie:"Fisch versorgen & waidgerecht", icon:"🐟",
    items:[
      { name:"Kescher", stufe:"pflicht", warum:"Fisch schonend landen statt am Ufer zu zerren.", match:["kescher"] },
      { name:"Abhakmatte", stufe:"wichtig", warum:"Schützt den Fisch (Schleimhaut) beim Abhaken am Ufer.", match:["abhakmatte"] },
      { name:"Hakenlöser / Lösezange", stufe:"pflicht", warum:"Haken sicher lösen, ohne Fisch (und Finger) zu verletzen.", match:["zange","hakenlöser","lösezange"] },
      { name:"Maulspreizer", stufe:"wichtig", warum:"Bei Raubfischen (Hecht/Zander) das Maul offen halten zum Abhaken.", match:["maulspreizer"] },
      { name:"Fischtöter (Totschläger)", stufe:"pflicht", warum:"Waidgerecht betäuben/töten bei Entnahme.", match:["fischtöter","totschläger"] },
      { name:"Messer (scharf)", stufe:"wichtig", warum:"Kehlschnitt/Ausnehmen, Filetieren.", match:["messer","morakniv"] },
      { name:"Seitenschneider für Drillinge", stufe:"wichtig", warum:"Tief sitzende Haken/Drillinge notfalls durchtrennen – schonender als Reißen.", match:["seitenschneider","knipex"] },
      { name:"Bissfeste Handschuhe", stufe:"nice", warum:"Griff & Schutz beim Landen von Hecht/Zander.", match:["handschuhe"] },
      { name:"Lippgreifer (Fischgreifer)", stufe:"nice", warum:"Raubfisch sicher am Maul greifen zum Fotografieren/Abhaken.", match:["lippgreifer","fischgreifer","boga"] },
      { name:"Maßband / Messlatte", stufe:"pflicht", warum:"Mindestmaß am Wasser prüfen – rechtlich wichtig! Untermaßige sofort zurücksetzen.", match:["maßband","messlatte","messbrett","maßband"] },
      { name:"Kescher-/Digitalwaage", stufe:"nice", warum:"Fanggewicht bestimmen (Fangbuch, eigene Statistik).", match:["waage"] }
    ]
  },
  {
    kategorie:"Schnur, Montage & Kleinteile", icon:"🧵",
    items:[
      { name:"Ersatzspule + Ersatzschnur", stufe:"wichtig", warum:"Schnurbruch/Perücke beendet sonst den Tag.", match:["ersatzspule"] },
      { name:"Vorfachmaterial (Mono + Fluorocarbon)", stufe:"wichtig", warum:"In 2–3 Stärken – Basis fast jeder Montage.", match:["fluorocarbon","vorfachmaterial"] },
      { name:"Haken-Sortiment", stufe:"wichtig", warum:"Verschiedene Größen je Fisch/Köder.", match:["gamakatsu","haken-sort","hakensort"] },
      { name:"Blei-Sortiment (Lauf-, Krallen-, Schrotblei)", stufe:"wichtig", warum:"Gewicht an Strömung/Wurfweite anpassen.", match:["schrotblei","bleisort","blei-sort"] },
      { name:"Wirbel, Snaps & Karabiner", stufe:"wichtig", warum:"Schnellverbindung + verhindert Schnurdrall. Köderwechsel ohne Neuknoten.", match:["wirbel","snap","karabiner"] },
      { name:"Stahl-/Hardmono-Vorfächer (Raubfisch)", stufe:"wichtig", warum:"Pflicht bei Hecht (Zähne). Du hast Perca-Stahlvorfächer.", match:["stahlvorf","stahlvorfach"] },
      { name:"Posen-Sortiment", stufe:"nice", warum:"Für Pose-/Friedfischangeln in verschiedenen Tragkräften.", match:["pose","troutmaster"] },
      { name:"Gummiperlen & Posenstopper", stufe:"nice", warum:"Prellschutz für Knoten, Tiefeneinstellung bei Laufmontagen.", match:["perle","stopper"] },
      { name:"Braid-Schere / Schnurschneider", stufe:"wichtig", warum:"Geflochtene Schnur ist mit normaler Schere kaum sauber zu schneiden.", match:["braid-schere","schnurschneider","schere"] },
      { name:"Rig-/Vorfachbox (Aufbewahrung)", stufe:"nice", warum:"Fertige Montagen & Vorfächer ordentlich & griffbereit.", match:["rig-box","vorfachbox"] }
    ]
  },
  {
    kategorie:"Am Wasser: Sicherheit & Komfort", icon:"🦺",
    items:[
      { name:"Polarisationsbrille (Polbrille)", stufe:"wichtig", warum:"Fisch/Struktur im Wasser erkennen UND Augenschutz vor fliegenden Haken.", match:["polbrille","polarisation"] },
      { name:"Kopflampe", stufe:"wichtig", warum:"Aal, Zander, Quappe sind Nacht-/Dämmerungsfische – ohne Licht kein Nachtansitz.", match:["kopflampe","stirnlampe"] },
      { name:"Erste-Hilfe-Set (inkl. Hakenlösetechnik)", stufe:"pflicht", warum:"Ein Haken im Finger passiert schnell. Pflaster, Desinfektion, Verband.", match:["erste-hilfe","erste hilfe"] },
      { name:"Wathose / Watstiefel", stufe:"nice", warum:"Mehr erreichbare Stellen: Eider-Ufer, Küste, Brandung, Meerforelle.", match:["wathose","watstiefel"] },
      { name:"Regenkleidung / Angeljacke", stufe:"wichtig", warum:"Trocken & warm bleiben – hält dich länger konzentriert am Wasser.", match:["regenkleidung","angeljacke","regenjacke"] },
      { name:"Sitzmöglichkeit / Schirm", stufe:"nice", warum:"Komfort bei längeren Ansitzen.", match:["stuhl","sitz","schirm"] },
      { name:"Rutenhalter / Banksticks + Bissanzeiger", stufe:"wichtig", warum:"Rute sicher ablegen + Biss erkennen (auch improvisiert mit der Prorex).", match:["rutenhalter","bankstick","bissanzeiger","glöckchen"] },
      { name:"Insektenschutz", stufe:"nice", warum:"Mücken am Wasser können den schönsten Ansitz ruinieren.", match:["insektenschutz","mückenschutz"] },
      { name:"Handtuch / Lappen", stufe:"nice", warum:"Hände säubern (Schleim, Köder) – hygienischer & angenehmer.", match:["handtuch","lappen"] },
      { name:"Müllbeutel (Schnurreste!)", stufe:"wichtig", warum:"Schnurreste NIE liegen lassen – tödlich für Vögel. Alles mitnehmen.", match:["müllbeutel"] }
    ]
  },
  {
    kategorie:"Transport & Aufbewahrung", icon:"🎒",
    items:[
      { name:"Gerätetasche / Tackle-Rucksack", stufe:"wichtig", warum:"Alles ordentlich transportieren.", match:["gerätetasche","rucksackbox","tackle"] },
      { name:"Ködertaschen / Köderboxen", stufe:"nice", warum:"Kunstköder sortiert & griffbereit.", match:["spoon-tasche","köder-set","köderbox"] },
      { name:"Rutentasche / Futteral", stufe:"nice", warum:"Ruten geschützt transportieren (Ringe/Spitzen sind empfindlich).", match:["rutentasche","futteral"] },
      { name:"Ködereimer mit Belüftung (Naturköder)", stufe:"nice", warum:"Maden/Würmer/Köderfisch frisch halten.", match:["ködereimer","belüftung"] },
      { name:"Kühltasche für den Fang", stufe:"wichtig", warum:"Entnommenen Fisch kühl & frisch nach Hause bringen.", match:["kühltasche","kühlbox"] }
    ]
  }
];

/* ---------- 8) SCHONZEITEN & MINDESTMASSE (Schleswig-Holstein) ----------
   Orientierungswerte, Recherche-Stand 2026. Diese Angaben ändern sich z. T.
   jährlich (v. a. EU-Quoten für Meeresfische) und je nach Gewässer/Verein.
   VOR JEDEM ANGELTAG die aktuelle Binnenfischereiordnung SH bzw. den
   eigenen Erlaubnisschein/Gewässerordnung prüfen!
------------------------------------------------------------ */
const RECHT_SH = {
  hecht:       { schonzeit:"15. Februar – 30. April",  mindestmass:"45 cm", hinweis:"Viele Vereinsgewässer setzen 50 cm – im Erlaubnisschein prüfen." },
  zander:      { schonzeit:"15. Februar – 31. Mai",     mindestmass:"45 cm", hinweis:"Vereinsgewässer setzen teils 50 cm." },
  barsch:      { schonzeit:"keine gesetzliche Schonzeit", mindestmass:"kein gesetzl. Mindestmaß", hinweis:"Manche Vereine setzen ~20 cm." },
  forelle:     { schonzeit:"16. Oktober – 15. Februar (Laichzeit Bachforelle)", mindestmass:"25 cm", hinweis:"An Forellenseen (Put &amp; Take) gilt meist die Gewässerordnung statt der gesetzlichen Schonzeit." },
  rapfen:      { schonzeit:"ganzjährig geschont", mindestmass:"–", hinweis:"⚠️ Rapfen ist eine besonders geschützte Art (FFH-Richtlinie) – einen gefangenen Rapfen sofort schonend zurücksetzen, keine Entnahme.", schutz:true },
  doebel:      { schonzeit:"keine gesetzliche Schonzeit", mindestmass:"kein gesetzl. Mindestmaß", hinweis:"" },
  aal:         { schonzeit:"keine landesweite Schonzeit", mindestmass:"kein gesetzl. Mindestmaß (vereinsseitig oft 35 cm empfohlen)", hinweis:"⚠️ Bestand stark gefährdet. Die EU-Aalverordnung schränkt Fangmengen/Zeiten regional ein – aktuellen Stand beim Verein/Fischereiamt erfragen.", schutz:true },
  quappe:      { schonzeit:"1. Dezember – 28./29. Februar (Laichzeit)", mindestmass:"35 cm", hinweis:"⚠️ In manchen Gewässern ganzjährig geschont (Rote Liste) – Gewässerordnung unbedingt prüfen.", schutz:true },
  karpfen:     { schonzeit:"keine gesetzliche Schonzeit", mindestmass:"kein gesetzl. Mindestmaß (vereinsseitig oft 35 cm)", hinweis:"" },
  schleie:     { schonzeit:"oft 1.–31. Mai (gewässerabhängig)", mindestmass:"25 cm", hinweis:"Schonzeit ist häufig vereinsspezifisch geregelt." },
  rotauge:     { schonzeit:"keine gesetzliche Schonzeit", mindestmass:"kein gesetzl. Mindestmaß", hinweis:"" },
  wels:        { schonzeit:"keine gesetzliche Schonzeit", mindestmass:"kein gesetzl. Mindestmaß", hinweis:"Bei großen Welsen wird Catch &amp; Release zum Bestandsschutz empfohlen." },
  dorsch:      { schonzeit:"jährlich per EU-Quote festgelegt (oft Jan./Feb. eingeschränkt)", mindestmass:"35 cm (westliche Ostsee)", hinweis:"⚠️ Der Dorschbestand in der westlichen Ostsee ist stark eingebrochen – die EU legt Schonzeiten &amp; Tageslimits jährlich neu fest. Vor jeder Kuttertour aktuelle Regelung prüfen (Thünen-Institut/Fischereiamt SH)!", schutz:true },
  hering:      { schonzeit:"seit 2024 für Freizeitangler in der westlichen Ostsee stark eingeschränkt/zeitweise verboten", mindestmass:"–", hinweis:"⚠️ Wegen Bestandskrise gelten seit 2024 verschärfte EU-Regeln für die Freizeitfischerei auf Hering – unbedingt aktuellen Stand prüfen, bevor du ein Paternoster einpackst.", schutz:true },
  wolfsbarsch: { schonzeit:"gewässer-/gebietsabhängig (EU-Regelung)", mindestmass:"42 cm", hinweis:"Tageslimit für Freizeitangler meist auf wenige Fische begrenzt (EU-Bag-Limit) – aktuelle Zahl vor dem Angeln prüfen." },
  flunder:     { schonzeit:"keine landesweite Schonzeit", mindestmass:"25 cm", hinweis:"" },
  meerforelle: { schonzeit:"1. November – 15. Januar (Laichzeit)", mindestmass:"40 cm", hinweis:"" },
  hornhecht:   { schonzeit:"keine gesetzliche Schonzeit", mindestmass:"kein gesetzl. Mindestmaß", hinweis:"" }
};
const RECHT_SH_META = {
  stand:"Recherche-Stand 2026 – nur Orientierungswerte!",
  disclaimer:"Diese Werte ersetzen NICHT die aktuelle Binnenfischereiordnung Schleswig-Holstein, EU-Fangquoten für Meeresfische oder deinen Erlaubnisschein/Gewässerordnung. Schonzeiten, Mindestmaße und Tageslimits ändern sich – vor JEDEM Angeltag selbst prüfen (z. B. beim Verein, Fischereiamt SH oder auf schleswig-holstein.de)."
};

/* ---------- 9) „LOHNT SICH HEUTE?“ – Erfahrungswissen zum Selbst-Einschätzen ----------
   Kein Wetterdienst, sondern eine transparente Punkte-Heuristik aus
   Angel-Erfahrungswissen (Dämmerung, Luftdruck, Himmel, Wind, Saison).
------------------------------------------------------------ */
/* ---------- 10) SPOT-DATENBANK (Startbefüllung Karte "Fänge & Spots") ----------
   Übernommen aus dem bisherigen Angeltagebuch-Tool. Wird beim allerersten Laden
   (wenn noch keine eigenen Spots gespeichert sind) automatisch importiert.
------------------------------------------------------------ */
const SPOTS_SEED = [
  { name:'Forellensee Nordhackstedt', type:'see', region:'sh', lat:54.7332, lng:9.1674, price:35.00, notes:'Regenbogenforelle, Lachsforelle, Saibling | Grundwasserquellen, Stege | forelle-nord.de' },
  { name:'Forellenhof Wester-Ohrstedt', type:'see', region:'sh', lat:54.5093, lng:9.19, price:30.00, notes:'Lachsforelle, Goldforelle, Stör, Aal | Ferienwohnungen, Kiloteich | forellenhof-wester-ohrstedt.de' },
  { name:'Forellensee Ahrenviöl', type:'see', region:'sh', lat:54.5299, lng:9.2057, price:32.00, notes:'Forellen, Stör, Wels, Afrowels | Artenreich, Verleih vor Ort | forellensee-ahrenvioel.de' },
  { name:'Angelsee Hof Horsbüll', type:'see', region:'sh', lat:54.813, lng:8.7001, price:28.00, notes:'Regenbogenforelle, Aal, Karpfen | Direkt an der Grenze zu DK | forellenseen.de' },
  { name:'Angelsee Idstedt', type:'see', region:'sh', lat:54.5864, lng:9.5112, price:25.00, notes:'Regenbogenforelle, Lachsforelle | Ruhige Waldrandlage | angelsee-idstedt.de' },
  { name:'Hvide Sande Slusen', type:'kueste', region:'dk', lat:56.0011, lng:8.1281, price:0, notes:'Meerforelle, Hering, Dorsch, Hornhecht, Aal | Schleuse zwischen Ringkøbing Fjord und Nordsee, Top-Spot v. a. April/Mai (Heringszug) | Position ungefähr, vor Anfahrt prüfen' },
  { name:'Hvide Sande Molen (Süd-/Nordmole)', type:'kueste', region:'dk', lat:55.995, lng:8.13, price:0, notes:'Meerforelle, Dorsch, Platfisch, Hering, Makrele, Aal | Südmole ca. 700m lang, sehr bekannter Molen-Spot | Position ungefähr, vor Anfahrt prüfen' },
  { name:'Blåvand / Hvidbjerg Strand', type:'kueste', region:'dk', lat:55.56, lng:8.12, price:0, notes:'Wolfsbarsch (v. a. nachts), Platfisch (Scholle bis Steinbutt) | Klassischer Brandungsangel-Strand | Position ungefähr, vor Anfahrt prüfen' },
  { name:'Søndervig Strand', type:'kueste', region:'dk', lat:56.09, lng:8.15, price:0, notes:'Platfisch (steigende Fänge letzte Jahre), Wolfsbarsch | Brandungsangeln | Position ungefähr, vor Anfahrt prüfen' },
  { name:'Skjern Å (Mündung Ringkøbing Fjord)', type:'fluss', region:'dk', lat:55.94, lng:8.35, price:0, notes:'Meerforelle, Lachs | Dänemarks bekanntester Meerforellen-/Lachsfluss, mündet in den Ringkøbing Fjord | Position ungefähr, vor Anfahrt prüfen' },
  { name:'Schlei (Kappeln/Schleswig)', type:'see', region:'sh', lat:54.6642, lng:9.9318, price:10.00, notes:'Hering, Barsch, Aal, Meerforelle, Zander | Legendärer Heringslauf im Frühjahr | hejfish.com' },
  { name:'Treene (Schwabstedt)', type:'see', region:'sh', lat:54.3959, lng:9.1895, price:8.00, notes:'Hecht, Zander, Barsch, Aland, Rapfen | Gezeitenstrom spürbar | hejfish.com' },
  { name:'Arenholzer See', type:'see', region:'sh', lat:54.5386, lng:9.4962, price:9.50, notes:'Hecht, Barsch, Karpfen, Aal, Weißfisch | Natursee, Flachzonen | hejfish.com' },
  { name:'Langsee', type:'see', region:'sh', lat:54.5853, lng:9.5857, price:10.00, notes:'Hecht, Zander, Schleie, Karpfen, Barsch | Sehr langgestreckt, Strukturkanten | hejfish.com' },
  { name:'Idstedter See', type:'see', region:'sh', lat:54.5864, lng:9.5112, price:8.00, notes:'Hecht, Karpfen, Barsch, Schleie | Natursee, Uferangeln | lav-sh.de' },
  { name:'Flensburger Förde (Küste Holnis)', type:'kueste', region:'sh', lat:54.8486, lng:9.5685, price:0.00, notes:'Meerforelle, Hornhecht, Dorsch, Plattfisch | Watangeln, Seegraswiesen | meldeportal.schleswig-holstein.de' },
  { name:'Sorge (Abschnitt Hohn)', type:'fluss', region:'sh', lat:54.2982, lng:9.5064, price:7.50, notes:'Hecht, Schleie, Karpfen, Aal, Weißfische | Langsam fließender Niederungsfluss | hejfish.com' },
  { name:'Lüttensee', type:'see', region:'sh', lat:54.3414, lng:9.1991, price:8.00, notes:'Hecht, Zander, Brassen, Barsch | Direkte Verbindung zur Eider | hejfish.com' },
  { name:'Loiter Au', type:'fluss', region:'sh', lat:54.6124, lng:9.7012, price:10.00, notes:'Bachforelle, Meerforelle, Aal | Salmonidengewässer, Fliegenfischen | asv-kappeln.de' },
  { name:'Windebyer Noor', type:'see', region:'sh', lat:54.4716, lng:9.8375, price:12.00, notes:'Hecht, Zander, Große Maräne, Barsch, Aal | Direkt an Eckernförde grenzend | sv-windebyer-noor.de' },
  { name:'Angelsee Alt Duvenstedt', type:'see', region:'sh', lat:54.3586, lng:9.6438, price:30.00, notes:'Lachsforelle, Regenbogenforelle, Stör, Aal | 24h geöffnet, Nachtangeln | angelsee-altduvenstedt.de' },
  { name:'Peters Angelsee', type:'see', region:'sh', lat:54.2435, lng:9.8333, price:35.00, notes:'Großforellen, Saiblinge, Goldforellen | Bis 11m tief, Unterstände | petersangelsee.de' },
  { name:'Forellensee Fang Mehr', type:'see', region:'sh', lat:54.2435, lng:9.8333, price:30.00, notes:'Regenbogenforelle, Lachsforelle | Sehr sauber, Holzhütten | forellenseefangmehr.de' },
  { name:'Forellensee Krogaspe', type:'see', region:'sh', lat:54.1316, lng:9.9288, price:30.00, notes:'Regenbogenforelle, Goldforelle, Bachforelle | Direkt an der A7, guter Parkplatz | forellensee-krogaspe.de' },
  { name:'Angelsee Loop', type:'see', region:'sh', lat:54.1491, lng:9.9502, price:30.00, notes:'Regenbogenforelle, Lachsforelle, Saibling | Quellsee, sehr klares Wasser | forellensee-loop.de' },
  { name:'Angelsee Jevenstedt', type:'see', region:'sh', lat:54.2336, lng:9.6607, price:28.00, notes:'Forellen, Karpfen, Schleie, Aal | Räucherei vor Ort | angelsee-jevenstedt.de' },
  { name:'Angelpark Hof Holm', type:'see', region:'sh', lat:53.6782, lng:10.4318, price:29.00, notes:'Forellen, Afrowels, Stör | Nahe Ostsee, 3 Teiche | hof-holm.de' },
  { name:'Angelsee Warder', type:'see', region:'sh', lat:54.2135, lng:9.8861, price:27.00, notes:'Regenbogenforelle, Lachsforelle | Ruhige, ländliche Lage | forellenseen.de' },
  { name:'Angelsee Bokel', type:'see', region:'sh', lat:54.2158, lng:9.7941, price:26.00, notes:'Forellen, Karpfen, Aal | Naturufer, Bäume | angelsee-bokel.de' },
  { name:'Forellensee Brokenlande', type:'see', region:'sh', lat:53.9738, lng:9.9688, price:30.00, notes:'Regenbogenforelle, Stör, Karpfen | Direkt an Abfahrt A7, Imbiss | brokenlande.de' },
  { name:'Nord-Ostsee-Kanal (NOK Rendsburg)', type:'kanal', region:'sh', lat:54.3003, lng:9.665, price:12.00, notes:'Zander, Barsch, Aal, Hering, Plattfisch | Steinpackungen, Top-Zanderrevier | hejfish.com' },
  { name:'Eider (Rendsburg/Achterwehr)', type:'fluss', region:'sh', lat:54.3003, lng:9.665, price:9.00, notes:'Hecht, Zander, Barsch, Karpfen, Brassen | Keine Gezeiten in der Obereider | hejfish.com' },
  { name:'Großer Plöner See', type:'see', region:'sh', lat:54.1581, lng:10.4177, price:15.00, notes:'Hecht, Barsch, Zander, Maräne, Karpfen | Größter See SHs, Freiwasserhechte | hejfish.com' },
  { name:'Westensee', type:'see', region:'sh', lat:54.2757, lng:9.9021, price:12.50, notes:'Hecht, Zander, Barsch, Wels, Aal, Karpfen | LAV-SH Verbandgewässer | lav-sh.de' },
  { name:'Wittensee', type:'see', region:'sh', lat:54.4055, lng:9.7688, price:13.00, notes:'Hecht, Maräne, Barsch, Aal | Schleppangeln vom Boot beliebt | hejfish.com' },
  { name:'Bistensee', type:'see', region:'sh', lat:54.4039, lng:9.6916, price:10.00, notes:'Hecht, Barsch, Aal, Friedfisch | Windgeschützter als Wittensee | hejfish.com' },
  { name:'Schwentine (Preetz)', type:'fluss', region:'sh', lat:54.2359, lng:10.2818, price:10.00, notes:'Hecht, Barsch, Aal, Bachforelle | Urwüchsig, Spinnfischen | hejfish.com' },
  { name:'Wardersee (Kreis Segeberg)', type:'see', region:'sh', lat:53.9938, lng:10.4195, price:12.00, notes:'Hecht, Zander, Karpfen, Barsch, Aal | Strukturreich, ausgeprägte Kanten | hejfish.com' },
  { name:'Brahmsee', type:'see', region:'sh', lat:54.2117, lng:9.9302, price:11.00, notes:'Hecht, Zander, Barsch, Aal, Weißfisch | Bekannter Hechtsee | hejfish.com' },
  { name:'Schierensee (Großer)', type:'see', region:'sh', lat:54.2566, lng:9.9851, price:10.00, notes:'Hecht, Barsch, Schleie, Karpfen | Sehr klares Wasser | lav-sh.de' },
  { name:'Postsee', type:'see', region:'sh', lat:54.2359, lng:10.2818, price:12.00, notes:'Hecht, Barsch, Zander, Aal, Karpfen | Langgestreckt, gute Uferplätze | hejfish.com' },
  { name:'Einfelder See', type:'see', region:'sh', lat:54.0703, lng:9.9884, price:9.00, notes:'Hecht, Zander, Barsch, Karpfen, Aal | Stadtnahes Top-Barschrevier | asv-neumuenster.de' },
  { name:'Dobersdorfer See', type:'see', region:'sh', lat:54.3182, lng:10.2814, price:11.50, notes:'Hecht, Karpfen, Barsch, Zander, Aal | Ruhiger Natursee | hejfish.com' },
  { name:'Passader See', type:'see', region:'sh', lat:54.3582, lng:10.316, price:12.00, notes:'Hecht, Barsch, Große Maräne, Aal | Maränenbesatz, klares Wasser | hejfish.com' },
  { name:'Kieler Förde (Sartorikai)', type:'kueste', region:'sh', lat:54.3227, lng:10.1356, price:0.00, notes:'Hering, Dorsch, Plattfisch, Makrele | Massenfänge von Hering im Frühjahr | kieler-angler.de' },
  { name:'Angelsee RAB Lentföhrden', type:'see', region:'sh', lat:53.8731, lng:9.8856, price:35.00, notes:'Forellen, Saibling, Stör, Karpfen | Windgeschützte Einzelbuchten | angelseerablentfhrden-wec.de' },
  { name:'Angelteiche Koesterrieth', type:'see', region:'sh', lat:53.5965, lng:10.2821, price:40.00, notes:'Regenbogen-, Lachs-, Bachforelle | Naturbelassen, Nachtangeln | angelteiche-koesterrieth.de' },
  { name:'Fischersee-Forelle (Kronshorst)', type:'see', region:'sh', lat:53.5965, lng:10.2821, price:35.00, notes:'Lachsforelle, Regenbogenforelle, Aal | Gehört zu Koesterrieth | angelteiche-koesterrieth.de' },
  { name:'Forellensee Quickborn', type:'see', region:'sh', lat:54.0111, lng:9.2115, price:35.00, notes:'Regenbogenforelle, Saibling, Hecht | Tiefer Kiessee (12m), klares Wasser | instagram.com/forellensee_quickborn' },
  { name:'Angelsee Rosenweiher', type:'see', region:'sh', lat:53.9495, lng:9.7189, price:32.00, notes:'Lachsforelle, Stör, Wels, Aal | Regelmäßige Großfisch-Events | angelsee-rosenweiher.de' },
  { name:'Angelteich Bargfeld-Stegen', type:'see', region:'sh', lat:53.7667, lng:10.2, price:30.00, notes:'Regenbogenforelle, Goldforelle, Karpfen | Familiäre Anlage, kurze Wege | angel-forellenteich.de' },
  { name:'Großer Ratzeburger See', type:'see', region:'sh', lat:53.7011, lng:10.7743, price:15.00, notes:'Hecht, Zander, Barsch, Maräne, Wels | Große Maränenvorkommen | hejfish.com' },
  { name:'Schaalsee (SH-Anteil)', type:'see', region:'sh', lat:53.6196, lng:10.8673, price:15.00, notes:'Riesenbarsch, Hecht, Maräne, Aal | Bis 72m tief, Biosphärenreservat | hejfish.com' },
  { name:'Elbe-Lübeck-Kanal (ELK)', type:'kanal', region:'sh', lat:53.6289, lng:10.688, price:10.00, notes:'Zander, Barsch, Aal, Karpfen, Quappe | Wenig Schiffsverkehr, Zandertipp | hejfish.com' },
  { name:'Elbe (Lauenburg)', type:'fluss', region:'sh', lat:53.371, lng:10.565, price:10.00, notes:'Zander, Rapfen, Wels, Hecht, Aal | Buhnenangeln, harte Strömung | hejfish.com' },
  { name:'Wakenitz', type:'fluss', region:'sh', lat:53.8664, lng:10.6847, price:12.00, notes:'Hecht, Wels, Barsch, Karpfen, Schleie | Amazonas des Nordens, urig | luebecker-anglerverein.de' },
  { name:'Großer Segeberger See', type:'see', region:'sh', lat:53.9369, lng:10.3045, price:12.00, notes:'Hecht, Zander, Barsch, Aal, Karpfen | Bootsvermietung am See | hejfish.com' },
  { name:'Hohendeicher See (Oortkaten)', type:'see', region:'hh', lat:53.5502, lng:10.0013, price:12.00, notes:'Hecht, Zander, Barsch, Regenbogenforelle | Tiefer Grundwassersee, Taucherbereich | asv-hamburg.de' },
  { name:'Hamburg Hafen (Norderelbe)', type:'fluss', region:'hh', lat:53.5502, lng:10.0013, price:0.00, notes:'Zander, Barsch, Aal, Rapfen, Stint | Gezeiten, Spinnfischer-Mekka | elbangler.de' },
  { name:'Dove Elbe (Regattastrecke)', type:'fluss', region:'hh', lat:53.4903, lng:10.1593, price:10.00, notes:'Hecht, Zander, Großbarsch, Karpfen, Schleie | Keine Tide, hervorragendes Stillwasser | asv-hamburg.de' },
  { name:'Gose Elbe', type:'fluss', region:'hh', lat:53.4207, lng:10.1999, price:10.00, notes:'Schleie, Karpfen, Hecht, Barsch | Sehr krautreich im Sommer, Seerosen | asv-hamburg.de' },
  { name:'Bille (Bergedorf)', type:'fluss', region:'hh', lat:53.4898, lng:10.2066, price:9.00, notes:'Hecht, Barsch, Aal, Karpfen, Döbel | Abwechslungsreicher, teils urbaner Fluss | asv-hamburg.de' },
  { name:'Alster (Außenalster)', type:'see', region:'hh', lat:53.5502, lng:10.0013, price:0.00, notes:'Hecht, Zander, Barsch, Karpfen, Aland | Mitten in der Stadt, Streetfishing | hamburg.de/angeln' },
  { name:'Angelsee Fredenbeck', type:'see', region:'ni', lat:53.5227, lng:9.3982, price:35.00, notes:'Lachsforelle, Regenbogenforelle, Saibling | Riesige Anlage, Top-Besatz | angelsee-fredenbeck.de' },
  { name:'Forellensee Meckelfeld', type:'see', region:'ni', lat:53.4197, lng:9.926, price:30.00, notes:'Forellen, Karpfen, Aal | Sehr strukturierter Boden | forellensee-meckelfeld.de' },
  { name:'Angelparadies V d. Ah', type:'see', region:'ni', lat:53.4341, lng:8.8183, price:28.00, notes:'Regenbogenforelle, Stör, Großwels | Mehrere Teiche, Großwelsbesatz | angelparadies-von-der-ah.de' },
  { name:'Angelsee Maschen', type:'see', region:'ni', lat:53.4197, lng:9.926, price:30.00, notes:'Forellen, Saiblinge, Stör | Direkt am Maschener Kreuz | angelsee-maschen.de' },
  { name:'Forellenhof Wedehorn', type:'see', region:'ni', lat:52.8496, lng:8.7284, price:30.00, notes:'Forellen, Lachsforellen, Goldforellen | Idyllisch in der Heide | forellenhof-wedehorn.de' },
  { name:'Angelparadies Herrlichkeit', type:'see', region:'ni', lat:52.8971, lng:8.4364, price:27.00, notes:'Regenbogenforelle, Karpfen, Aal | Ruhig, fließendes Quellwasser | angelparadies-herrlichkeit.de' },
  { name:'Angelsee Klein-Süstedt', type:'see', region:'ni', lat:52.9841, lng:10.5386, price:28.00, notes:'Forelle, Großforelle, Saibling | Gepflegtes Heidegewässer | angelsee-klein-suestedt.de' },
  { name:'Forellensee Heisterende', type:'see', region:'ni', lat:53.4132, lng:9.6111, price:26.00, notes:'Regenbogenforelle, Goldforelle, Aal | Naturteich mit Insel | forellenseen.de' },
  { name:'Angelsee Sandbostel', type:'see', region:'ni', lat:53.4093, lng:9.1333, price:25.00, notes:'Forellen, Karpfen, Weißfisch | Sehr ruhige ländliche Lage | angelsee-sandbostel.de' },
  { name:'Angelsee Immenbeck', type:'see', region:'ni', lat:53.4767, lng:9.7004, price:30.00, notes:'Regenbogenforelle, Lachsforelle, Saibling | Gut gepflegtes, klares Wasser | angelsee-immenbeck.de' },
  { name:'Weser (Bremen-Stadtstrecke)', type:'fluss', region:'ni', lat:53.0758, lng:8.8072, price:10.00, notes:'Zander, Barsch, Aal, Rapfen, Plattfisch | Tidegewässer mitten in Bremen | hejfish.com' },
  { name:'Elbe (Stade/Drochtersen)', type:'fluss', region:'ni', lat:53.5998, lng:9.4754, price:10.00, notes:'Zander, Aal, Finte, Stint, Kaulbarsch | Sandstrände, Buhnenköpfe, extreme Tide | angelsport-stade.de' },
  { name:'Ilmenau (Lüneburg)', type:'fluss', region:'ni', lat:53.2487, lng:10.4079, price:12.00, notes:'Bachforelle, Äsche, Hecht, Barsch, Aal | Traumhaftes Fliegenfischerrevier | av-lueneburg.de' },
  { name:'Elbe-Seitenkanal (Lüneburg)', type:'kanal', region:'ni', lat:53.2929, lng:10.5068, price:8.00, notes:'Zander, Barsch, Aal, Karpfen | Steile Spundwände, Vertikalangeln | hejfish.com' },
  { name:'Oste (Bremervörde)', type:'fluss', region:'ni', lat:53.485, lng:9.1362, price:9.50, notes:'Hecht, Zander, Barsch, Aal, Meerforelle | Lachs- und Meerforellen-Rückkehrprogramm | hejfish.com' },
  { name:'Vörder See', type:'see', region:'ni', lat:53.485, lng:9.1362, price:10.00, notes:'Zander, Hecht, Großkarpfen, Schleie, Barsch | Künstlicher See mit Parkanlage | hejfish.com' },
  { name:'Wümme (Rotenburg)', type:'fluss', region:'ni', lat:53.1109, lng:9.4049, price:10.00, notes:'Hecht, Barsch, Bachforelle, Aal, Karpfen | Stark mäandrierend, Naturschutzzonen | sfv-rotenburg.de' },
  { name:'Luhe', type:'fluss', region:'ni', lat:53.3636, lng:10.2059, price:15.00, notes:'Bachforelle, Meerforelle, Äsche | Klarer Heidefluss, Watangeln | hejfish.com' },
  { name:'Kreidesee Hemmoor', type:'see', region:'ni', lat:53.6887, lng:9.1595, price:25.00, notes:'Lachsforelle, Seesaibling, Regenbogenforelle | Bis 60m tief, glasklar, Taucherparadies | kreidesee.de' },
  { name:'Aller (Verden)', type:'fluss', region:'ni', lat:52.976, lng:9.1808, price:10.00, notes:'Zander, Hecht, Barsch, Wels, Aal, Barbe | Schnelle Strömung, Barbenregion | hejfish.com' },
  { name:'Angelparadies Kritzow', type:'see', region:'mv', lat:53.4459, lng:12.1318, price:30.00, notes:'Lachsforelle, Goldforelle, Stör, Wels | Sehr saubere Steganlagen | angelparadies-kritzow.de' },
  { name:'Forellenanlage Brahlstorf', type:'see', region:'mv', lat:53.3641, lng:10.9501, price:25.00, notes:'Regenbogenforelle, Lachsforelle | Grenznah zu SH/Lauenburg | forellenseen.de' },
  { name:'Angelteiche Goldenbow', type:'see', region:'mv', lat:53.3981, lng:10.9688, price:26.00, notes:'Forellen, Karpfen, Schleie | Ruhiges Waldgebiet | vellahn.de' },
  { name:'Schweriner Innensee', type:'see', region:'mv', lat:53.6288, lng:11.4148, price:12.00, notes:'Barsch, Hecht, Zander, Große Maräne, Aal | Riesiges Raubfischrevier, tiefes Wasser | lav-mv.de' },
  { name:'Schweriner Außensee', type:'see', region:'mv', lat:53.6919, lng:11.4322, price:12.00, notes:'Hecht, Zander, Großbarsch, Maräne, Aal | Flach- und Tiefenzonen, Krautbetten | lav-mv.de' },
  { name:'Schaalsee (Zarrentin-Anteil)', type:'see', region:'mv', lat:53.4917, lng:10.8948, price:15.00, notes:'Maräne, Hecht, Großbarsch, Aal | MV-Seite, Nationalparkregeln beachten | zarrentin.de' },
  { name:'Goldberger See', type:'see', region:'mv', lat:53.5903, lng:12.0883, price:11.00, notes:'Hecht, Zander, Aal, Karpfen, Schleie | Sehr guter Friedfisch- und Hechtbestand | hejfish.com' },
  { name:'Boizenburger Elbe', type:'fluss', region:'mv', lat:53.3751, lng:10.7232, price:10.00, notes:'Zander, Wels, Rapfen, Aal, Quappe | Grenzflusscharakter, Buhnen | lav-mv.de' },
  { name:'Sude', type:'fluss', region:'mv', lat:53.3751, lng:10.7232, price:9.00, notes:'Hecht, Barsch, Döbel, Aal, Meerforelle | Mündet in die Elbe, starker Fischzug | lav-mv.de' },
  { name:'Sternberger See', type:'see', region:'mv', lat:53.7118, lng:11.8288, price:12.00, notes:'Hecht, Barsch, Zander, Karpfen, Schleie | Durchflossen von der Warnow, sauber | hejfish.com' },
  { name:'Pinnower See', type:'see', region:'mv', lat:53.6021, lng:11.5485, price:10.00, notes:'Hecht, Zander, Barsch, Maräne, Aal | Sehr klares Wasser, steile Kanten | lav-mv.de' },
  { name:'Cambser See', type:'see', region:'mv', lat:53.6965, lng:11.5282, price:11.00, notes:'Hecht, Barsch, Aal, Karpfen | Sehr strukturreich, Krautkanten | hejfish.com' },
  { name:'Neumühler See', type:'see', region:'mv', lat:53.6261, lng:11.3623, price:10.00, notes:'Hecht, Barsch, Schleie, Karpfen, Aal | Schmal und waldreich, windgeschützt | hejfish.com' },
  { name:'Barniner See', type:'see', region:'mv', lat:53.5946, lng:11.6963, price:10.00, notes:'Zander, Hecht, Barsch, Brassen, Karpfen | Trüberes Wasser, ideal für Zander | hejfish.com' },
  { name:'Dümmer See (MV)', type:'see', region:'mv', lat:53.5814, lng:11.209, price:11.00, notes:'Hecht, Barsch, Aal, Schleie, Karpfen | Flach auslaufende Uferzonen, Naturpark | hejfish.com' }
];

const TAGESCHECK_HINT = {
  zander:      { daemmerung:true,  nachtaktiv:true,  bevorzugtWetter:"bedeckt/trüb",        topSaison:["Herbst","Winter"] },
  hecht:       { daemmerung:true,                     bevorzugtWetter:"bedeckt",             topSaison:["Herbst","Frühling"] },
  barsch:      { daemmerung:false,                    bevorzugtWetter:"egal, mag Struktur" },
  forelle:     { daemmerung:true,                     bevorzugtWetter:"bedeckt",             topSaison:["Herbst","Winter","Frühling"] },
  rapfen:      { daemmerung:false,                    bevorzugtWetter:"sonnig, warme Monate" },
  doebel:      { daemmerung:false,                    bevorzugtWetter:"warm" },
  aal:         { daemmerung:true,  nachtaktiv:true,   bevorzugtWetter:"warm, Gewitterstimmung", topSaison:["Sommer"] },
  quappe:      { daemmerung:true,  nachtaktiv:true,   bevorzugtWetter:"kalt, dunkel",        topSaison:["Winter"] },
  karpfen:     { daemmerung:true,                     bevorzugtWetter:"warm, stabil",        topSaison:["Sommer"] },
  schleie:     { daemmerung:false,                    bevorzugtWetter:"warm",                topSaison:["Frühling","Sommer"] },
  rotauge:     { daemmerung:false,                    bevorzugtWetter:"egal" },
  wels:        { daemmerung:true,  nachtaktiv:true,   bevorzugtWetter:"warm",                topSaison:["Sommer"] },
  dorsch:      { daemmerung:false,                    bevorzugtWetter:"Strömung wichtiger als Wetter", topSaison:["Herbst","Winter"] },
  hering:      { daemmerung:false,                    bevorzugtWetter:"egal",                topSaison:["Frühling","Herbst"] },
  wolfsbarsch: { daemmerung:true,                      bevorzugtWetter:"bewegtes Wasser",     topSaison:["Frühling","Sommer","Herbst"] },
  flunder:     { daemmerung:false,                    bevorzugtWetter:"egal",                topSaison:["Sommer","Herbst"] },
  meerforelle: { daemmerung:true,                     bevorzugtWetter:"bewegtes Wasser, leicht bedeckt", topSaison:["Frühling","Herbst"] },
  hornhecht:   { daemmerung:false,                    bevorzugtWetter:"sonnig",              topSaison:["Frühling"] }
};

/* ---------- Wochenend-Planer: vordefinierte Vorhaben ----------
   Bündelt typische Ausflüge zu ein oder mehreren Ansätzen aus FISCHE, damit man
   nicht erst Fisch+Gewässer einzeln durchklicken muss. Verweist per fischId +
   exaktem methode-Text auf den jeweiligen Ansatz (keine Datenduplizierung –
   Montage/Setup/Tipp kommen live aus FISCHE). ---------- */
const VORHABEN = [
  {
    id:"forellenteich", name:"Forellenteich-Tag", emoji:"🐠",
    beschreibung:"Besatzforellen am Put & Take – Spoon oder Sbirolino.",
    einsaetze:[
      {fischId:"forelle", methode:"Trout Area – Spoons"},
      {fischId:"forelle", methode:"Sbirolino / Pose (Forellensee)"}
    ]
  },
  {
    id:"ansitz-karpfen", name:"Ruhiger Ansitz auf Karpfen & Co.", emoji:"🎏",
    beschreibung:"Grund-/Feederangeln mit Futterkorb an See/Kanal – Karpfen, Brasse, Schleie.",
    einsaetze:[
      {fischId:"karpfen", methode:"Grund-/Feederangeln – Futterkorb mit Boilie/Mais"}
    ]
  },
  {
    id:"stippen-weissfisch", name:"Entspanntes Stippen (Weißfisch)", emoji:"🐟",
    beschreibung:"Feines Posenangeln an der Krautkante – Rotauge, Schleie, Brasse.",
    einsaetze:[
      {fischId:"rotauge", methode:"Stippen (Posenangeln)"},
      {fischId:"schleie", methode:"Stippen an der Krautkante"}
    ]
  },
  {
    id:"spinnen-raubfisch", name:"Spinnfischen auf Hecht & Zander", emoji:"🐊",
    beschreibung:"Aktives Spinnfischen mit Gummifisch/Wobbler an Fluss/Kanal/See.",
    einsaetze:[
      {fischId:"hecht", methode:"Spinnfischen – Gummifisch/Wobbler"},
      {fischId:"zander", methode:"Spinnfischen – Gummifisch am Jigkopf (Faulenzen)"}
    ]
  },
  {
    id:"light-game-barsch", name:"Light Game auf Barsch", emoji:"🐟",
    beschreibung:"Leichtes, aktives Jiggen an Kanten und Strukturen.",
    einsaetze:[
      {fischId:"barsch", methode:"Light Game – kleiner Gummifisch/Spinner (aktiv)"}
    ]
  },
  {
    id:"kueste-mefo", name:"Küstentag: Meerforelle & Hornhecht", emoji:"🌊",
    beschreibung:"Küstenspinnen an der Ostsee – weit werfen, Wathose lohnt sich.",
    einsaetze:[
      {fischId:"meerforelle", methode:"Küstenspinnen – Blinker/Küstenwobbler"},
      {fischId:"hornhecht", methode:"Küstenspinnen – kleiner Blinker (mit Wollfaden)"}
    ]
  },
  {
    id:"rapfen-jagd", name:"Rapfen-Jagd an der Oberfläche", emoji:"🐡",
    beschreibung:"Weite, schnelle Würfe an Strömungskanten & Buhnen, wenn der Rapfenschlag zu sehen ist.",
    einsaetze:[
      {fischId:"rapfen", methode:"Spinnfischen – weite Würfe, schnelle Führung"}
    ]
  },
  {
    id:"doebel-spinnen", name:"Döbel am Fließwasser", emoji:"🐟",
    beschreibung:"Leichtes Spinnen auf scheue Döbel knapp unter der Oberfläche.",
    einsaetze:[
      {fischId:"doebel", methode:"Leichtes Spinnen auf große Döbel"}
    ]
  },
  {
    id:"nachtansitz-aal", name:"Nachtansitz auf Aal", emoji:"🐍",
    beschreibung:"Grundangeln auf Tauwurm in warmen Sommernächten – Geduld und Bissanzeiger.",
    einsaetze:[
      {fischId:"aal", methode:"Grundangeln – Tauwurm (Nachtansitz)"}
    ]
  },
  {
    id:"winter-quappe", name:"Winter-Ansitz auf Quappe", emoji:"🐟",
    beschreibung:"Kalte, dunkle Nächte (Nov–Feb) – Grundangeln auf den einzigen heimischen Dorschartigen im Süßwasser.",
    einsaetze:[
      {fischId:"quappe", methode:"Grundangeln – Fisch-/Wurmköder (Winternacht)"}
    ]
  },
  {
    id:"hering-mole", name:"Heringssaison von der Mole", emoji:"🐟",
    beschreibung:"Frühjahr/Herbst mit Mehrhaken-Paternoster von Molen und Häfen.",
    einsaetze:[
      {fischId:"hering", methode:"Heringspaternoster von der Mole"}
    ]
  },
  {
    id:"wolfsbarsch-kueste", name:"Wolfsbarsch-Spinnen an der Küste", emoji:"🐟",
    beschreibung:"Aktives Spinnfischen an Molen, Stränden und im Brackwasser der Eider.",
    einsaetze:[
      {fischId:"wolfsbarsch", methode:"Spinnfischen an der Küste"}
    ]
  },
  {
    id:"wels-ansitz", name:"Wels-Ansitz (noch nicht ausgerüstet)", emoji:"🐋",
    beschreibung:"Europas größter Süßwasserfisch – braucht kräftiges Spezialgerät, das du aktuell noch nicht hast.",
    einsaetze:[
      {fischId:"wels", methode:"Ansitz – Köderfisch/Tauwurmbündel"}
    ]
  },
  {
    id:"kutter-pilken", name:"Pilken vom Kutter (noch nicht ausgerüstet)", emoji:"🐟",
    beschreibung:"Senkrecht gepilkter Dorsch auf hoher See – braucht eine kompakte Pilkrute, die du aktuell noch nicht hast.",
    einsaetze:[
      {fischId:"dorsch", methode:"Pilken vom Kutter"}
    ]
  },
  {
    id:"brandung-flunder", name:"Brandungsangeln auf Flunder (noch nicht ausgerüstet)", emoji:"🐟",
    beschreibung:"Grundmontage mit Wattwurm an Ost-/Nordseestrand – braucht Brandungsrute + Weitwurfrolle, die du aktuell noch nicht hast.",
    einsaetze:[
      {fischId:"flunder", methode:"Brandungsangeln – Grundmontage mit Wattwurm"}
    ]
  }
];

/* ---------- Angelmethoden-Übersicht ----------
   Allgemeine, fischunabhängige Übersicht gängiger Angelmethoden. Status wird
   NICHT hier fest eingetragen, sondern zur Laufzeit aus AKTUELL/WUNSCH
   berechnet (siehe app.js: methodeStatus()) - passendeSetups = damit voll
   machbar, bedingtSetups = geht zur Not, ist aber nicht optimal dafür
   ausgelegt, wunschKey = Verweis auf WUNSCH-Eintrag für "was bräuchte ich". */
const ANGELMETHODEN = [
  {
    id:"spinnfischen", name:"Spinnfischen", emoji:"🎣",
    beschreibung:"Aktives Werfen und kontinuierliches Einholen von Kunstködern (Gummifisch, Wobbler, Blinker, Spoon) – der Köder imitiert flüchtenden Beutefisch. Die vielseitigste Methode auf Raubfisch wie Hecht, Zander, Barsch, Forelle.",
    passendeSetups:["setup1","setup2","setup17","setup18","setup4","setup6"]
  },
  {
    id:"dropshot", name:"Dropshot-Angeln", emoji:"🎣",
    beschreibung:"Der Köder hängt an einem abgesetzten Haken über dem Blei, das am Grund bleibt – so lässt sich der Köder praktisch auf der Stelle verführerisch zittern lassen. Sehr effektiv auf Barsch.",
    passendeSetups:["setup2","setup4"]
  },
  {
    id:"tremarella", name:"Tremarella", emoji:"🐠",
    beschreibung:"Italienische Forellensee-Technik: eine lange, parabolische Rute wird beim sehr langsamen Einholen dauerhaft in Vibration gehalten, die Larve am langen Fluorocarbon-Vorfach zittert verführerisch. Tiefe über Bleigewicht und Absinkzeit steuern – mehrere gleiche Ruten mit verschiedenem Blei vorrüsten und wechseln statt umbauen.",
    passendeSetups:["setup12","setup15"],
    bedingtSetups:["setup13"]
  },
  {
    id:"posenangeln", name:"Posenangeln / Stippen", emoji:"🎣",
    beschreibung:"Klassisches Angeln mit schwimmender Pose, die Bisse sichtbar anzeigt. Stippen (feste Rute ohne Rolle) für Ufernähe, Laufpose mit Rolle für mehr Distanz. Grundtechnik für Weißfisch, Schleie, Forelle.",
    passendeSetups:["setup16","setup19","setup7","setup8","setup9"]
  },
  {
    id:"grundfeedern", name:"Grund-/Feederangeln", emoji:"🎣",
    beschreibung:"Köder liegt am Grund, oft mit Futterkorb (Feeder) zum gezielten Anfüttern der Stelle. Ruhiger Ansitz mit Rutenhalter, Bissanzeige über Rutenspitze oder elektronischen Bissanzeiger. Standard für Karpfen, Brasse, Aal.",
    passendeSetups:["setup5","setup11"]
  },
  {
    id:"sbirolino", name:"Sbirolino-Angeln", emoji:"🎣",
    beschreibung:"Ein durchsichtiger, mit Wasser befüllbarer Schwimmkörper (Sbirolino) ersetzt das Wurfgewicht und ermöglicht das weite Auswerfen sehr leichter Köder – ideal für Forellen am Forellensee oder Meerforelle an der Küste.",
    passendeSetups:["setup3"]
  },
  {
    id:"ansitzangeln", name:"Ansitzangeln (passiv, mit Freilauf)", emoji:"🎣",
    beschreibung:"Rute liegt in der Halterung, ein Freilauf-System lässt den Fisch die Schnur abziehen, ohne die Rute von der Halterung zu reißen. Klassisch für Karpfen, Aal, Wels, Quappe über längere Wartezeiten.",
    passendeSetups:["setup10","setup14"],
    bedingtSetups:["setup1"]
  },
  {
    id:"kuestenspinnen", name:"Küstenspinnen (Salzwasser)", emoji:"🌊",
    beschreibung:"Spinnfischen von Strand, Mole oder watend an der Ostsee-/Nordseeküste – auf Meerforelle, Hornhecht, Wolfsbarsch. Braucht salzwasserfeste Rolle und meist mehr Wurfweite als reines Süßwasser-Spinnfischen.",
    bedingtSetups:["setup1"],
    wunschKey:"kuestenspinn"
  },
  {
    id:"brandungsangeln", name:"Brandungsangeln", emoji:"🌊",
    beschreibung:"Grundmontage mit schwerem Krallenblei, weit in die Brandung geworfen – auf Plattfisch, Wolfsbarsch, Dorsch von Sandstränden der Nord- und Ostsee. Braucht lange Wurfweite und robustes Gerät.",
    wunschKey:"brandung"
  },
  {
    id:"pilken", name:"Pilken (Kutter/Hochsee)", emoji:"🌊",
    beschreibung:"Senkrechtes Führen eines schweren Metallköders (Pilker) vom Boot aus, meist mit Beifängern – der Klassiker beim Dorschangeln auf Kutterfahrten in Nord- und Ostsee.",
    wunschKey:"pilk"
  },
  {
    id:"paternoster", name:"Paternoster-Angeln", emoji:"🌊",
    beschreibung:"Fertigsystem mit mehreren Haken übereinander an einer Hauptschnur, meist mit buntem Lametta besetzt – der Standard für Heringsschwärme von Molen und Häfen im Frühjahr/Herbst.",
    passendeSetups:["setup1"]
  },
  {
    id:"vertikalangeln", name:"Vertikalangeln / Jiggen", emoji:"🎣",
    beschreibung:"Der Köder wird senkrecht unter der Rutenspitze geführt statt weit geworfen – z. B. vom Boot oder von Steilufern/Spundwänden am Kanal auf Zander und Barsch.",
    bedingtSetups:["setup1"]
  },
  {
    id:"fliegenfischen", name:"Fliegenfischen", emoji:"🪰",
    beschreibung:"Eine sehr leichte Kunstfliege wird nicht durch das Gewicht des Köders, sondern durch das Gewicht der speziellen Fliegenschnur ausgeworfen – eigene Rutenklasse, eigene Wurftechnik. Klassisch für Bachforelle und Äsche in Fließgewässern."
  },
  {
    id:"trolling", name:"Trolling / Schleppangeln", emoji:"🚤",
    beschreibung:"Köder werden hinter einem langsam fahrenden Boot hergezogen, um große Wasserflächen nach Raubfisch abzusuchen – braucht zusätzlich zum Angelgerät ein Boot."
  }
];

/* ---------- LAV Schleswig-Holstein – Vergünstigte/kostenlose Mitgliedsgewässer ----------
   Quelle: Gewässersteckbriefe auf lav-sh.de. Preise können sich ändern - vor
   dem Angeln immer aktuellen Stand auf lav-sh.de prüfen (siehe Disclaimer). */
const LAV_GEWAESSER = [
  {
    id:"westensee", name:"Westensee", typ:"See", lat:54.283, lng:9.898, url:"https://lav-sh.de/westensee-3/",
    kostenlosLav:true,
    gruppen:[
      { name:"LAV-Mitglieder", preise:"Kostenlos (nur Boot 10 €/Tag zusätzlich)" },
      { name:"DAFV-Mitglieder", preise:"10 €/Tag · 40 €/Woche" }
    ]
  },
  {
    id:"pruessee", name:"Prüßsee", typ:"See", lat:54.163, lng:10.436, url:"https://lav-sh.de/pruesssee/",
    kostenlosLav:false,
    gruppen:[
      { name:"LAV-Mitglieder", preise:"10 €/Tag · 20 €/3 Tage · 40 €/Woche · 120 €/Jahr" }
    ]
  },
  {
    id:"dobersdorfer-see", name:"Dobersdorfer See", typ:"See", lat:54.240, lng:10.281, url:"https://lav-sh.de/dobersdorfer-see/",
    kostenlosLav:true,
    gruppen:[
      { name:"LAV-Mitglieder", preise:"Kostenlos (Boot 10 €/Tag zusätzlich)" },
      { name:"DAFV-Mitglieder", preise:"10 €/Tag · 40 €/Woche" }
    ]
  },
  {
    id:"einfelder-see", name:"Einfelder See", typ:"See", lat:54.093, lng:9.965, url:"https://lav-sh.de/einfelder-see/",
    kostenlosLav:false,
    gruppen:[
      { name:"DAFV-/LAV-Mitglieder", preise:"10 €/Tag · 40 €/Woche · 100 €/Jahr" },
      { name:"Nicht organisiert", preise:"20 €/Tag · 80 €/Woche · 200 €/Jahr" }
    ],
    details:[
      "📏 ca. 182 ha, Ø 3,73 m tief (bis ca. 8 m)",
      "📅 Saison 01.05.–31.12., Nachtangeln erlaubt",
      "🎣 Mindestmaß Hecht/Zander 50 cm, Schonzeit 01.01.–31.05.",
      "🚶 Nur Uferangeln für Gastangler, zahlreiche Plätze vorhanden"
    ]
  },
  {
    id:"stolper-see", name:"Stolper See", typ:"See", lat:54.335, lng:10.415, url:"https://lav-sh.de/stolper-see/",
    kostenlosLav:true,
    gruppen:[
      { name:"LAV-Mitglieder", preise:"Kostenlos (Boot 10 €/Tag zusätzlich)" },
      { name:"DAFV-Mitglieder", preise:"10 €/Tag · 40 €/Woche" }
    ]
  },
  {
    id:"ploener-see", name:"Großer Plöner See & Seenverbund", typ:"See", lat:54.161, lng:10.417, url:"https://lav-sh.de/grosser-ploener-see-seenverbund/",
    kostenlosLav:false,
    gruppen:[
      { name:"Mitglieder (auch LAV)", preise:"17 €/24h · 70 €/Woche · 215 €/Jahr" }
    ],
    hinweis:"Leihboote in Bosau kosten zusätzlich 10 €/Tag."
  },
  {
    id:"nok", name:"Nord-Ostsee-Kanal (NOK)", typ:"Kanal", lat:54.293, lng:9.663, url:"https://lav-sh.de/nord-ostsee-kanal-nok/",
    kostenlosLav:false,
    gruppen:[
      { name:"LAV-Mitglieder", preise:"15 €/24h · 21 €/3 Tage · 29 €/Woche · 47 €/Jahr" },
      { name:"Nicht-Mitglieder", preise:"28 €/24h · 47 €/3 Tage · … bis 138 €/Jahr (deutlich teurer)" }
    ]
  },
  {
    id:"elk", name:"Elbe-Lübeck-Kanal (ELK)", typ:"Kanal", lat:53.755, lng:10.616, url:"https://lav-sh.de/elbe-luebeck-kanal-elk/",
    kostenlosLav:false,
    gruppen:[
      { name:"DAFV-Mitglieder", preise:"13 €/Tag · 28 €/Woche · 41 €/Jahr" }
    ]
  },
  {
    id:"elbe-lauenburg", name:"Elbe bei Lauenburg", typ:"Fluss", lat:53.371, lng:10.565, url:"https://lav-sh.de/elbe-bei-lauenburg/",
    kostenlosLav:false,
    gruppen:[
      { name:"LAV-/AVN-Mitglieder", preise:"12 €/Tag · 19 €/3 Tage · 27 €/Woche · 43 €/Jahr" }
    ]
  }
];
const LAV_GEWAESSER_META = {
  stand: "Stand: Juli 2026, Quelle lav-sh.de",
  disclaimer: "Preise und Regelungen können sich ändern – vor jedem Angeltag den aktuellen Stand auf lav-sh.de oder direkt beim LAV Schleswig-Holstein prüfen. „LAV-Mitglieder“ = Mitglieder im Landesangelverband SH selbst, „DAFV-Mitglieder“ = Mitglieder im Bundesverband (oft nur diese Preisstufe explizit auf der jeweiligen Gewässerseite genannt, uneinheitlich gepflegt)."
};

/* ---------- Dänemark Put & Take: 162 Anlagen (eigene Liste, Stand 21.10.2026) ----------
   Quelle: Daenemark_PutTake_Uebersicht_v2.pdf (Daten fishingindenmark.info + eigene Liste).
   Koordinaten per OpenStreetMap-Nominatim aus der Adresse ermittelt (p: a = Adresse, s = nur Straße,
   o = nur PLZ/Ort) und gegen die "km ab Fockbek" der Liste plausibilisiert. Preise stehen in der
   Quelle nicht - bitte je Anlage selbst prüfen. nr = Nummer auf der A3-Karte. ---------- */
const DK_PUTTAKE_REGIONEN = [{"key": "sued", "label": "Südjütland", "orte": "Grenze bis Kolding"}, {"key": "suedwest", "label": "Südwestjütland", "orte": "Esbjerg, Ribe, Varde, Blåvand, Grindsted"}, {"key": "west", "label": "Westjütland", "orte": "Ringkøbing Fjord, Hvide Sande, Skjern, Herning"}, {"key": "nordwest", "label": "Nordwestjütland", "orte": "Lemvig, Thy, Mors, Salling, Skive"}, {"key": "mittelost", "label": "Mittel-/Ostjütland", "orte": "Vejle, Silkeborg, Viborg, Aarhus, Djursland"}, {"key": "nord", "label": "Nordjütland", "orte": "Vendsyssel, Himmerland, Aalborg"}, {"key": "fuenen", "label": "Fünen", "orte": "Fünen & Langeland"}, {"key": "seeland", "label": "Seeland", "orte": "Seeland, Lolland-Falster"}, {"key": "bornholm", "label": "Bornholm", "orte": "Bornholm"}];
const DK_PUTTAKE = [
  {"nr":1,"name":"Frueskov Lystfiskersø","adr":"Frueskovvej 2, 6340 Kruså","g":"sued","km":64,"lat":54.87682,"lng":9.47319,"p":"a","gew":"2 Seen · 1,7 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop","Übernachtung"],"tel":"+45 2241 4979","links":[["frueskov.dk","https://frueskov.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":2,"name":"Rens Fiskesø","adr":"Rens Damager 4, 6372 Bylderup-Bov","g":"sued","km":73,"lat":54.89724,"lng":9.08418,"p":"a","gew":"1 See · 8.000 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"0049 0173 32 62 219","links":[["rens-forellen.dk","https://rens-forellen.dk/fiskeso-3/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":3,"name":"Uge Lystfiskeri & Camping","adr":"Åbenråvej 95, 6360 Tinglev","g":"sued","km":75,"lat":54.96155,"lng":9.29326,"p":"a","gew":"4 Seen · 1,4 ha","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Kindersee","Übernachtung"],"tel":"+45 7464 4498","links":[["uge-lystfiskeri.dk","https://uge-lystfiskeri.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":4,"name":"Egen Mølle Put and Take","adr":"Nordborgvej 120, 6430 Nordborg","g":"sued","km":76,"lat":54.97616,"lng":9.88579,"p":"a","gew":"1 See · 1,1 ha","saison":"ganzjährig","hund":null,"aus":["Kiosk/Shop"],"tel":"+45 7445 8092","links":[["Facebook","https://www.facebook.com/share/g/1PnCGRf47C/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":5,"name":"Lovtrup Lystfiskesø","adr":"Friisvej, 6360 Tinglev","g":"sued","km":76,"lat":54.93152,"lng":9.24278,"p":"o","gew":"1 See · 1,5 ha · bis 8 m tief","saison":"ganzjährig","hund":null,"aus":["WC"],"tel":"+45 6177 3225","links":[["lovtrupfiskesoe.dk","https://www.lovtrupfiskesoe.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":6,"name":"Terkelsbøl Lystfiskeri & Camping","adr":"Terkelsbøl Bygade 50, 6360 Tinglev","g":"sued","km":76,"lat":54.95051,"lng":9.1965,"p":"s","gew":"1 See · 6.000 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Kiosk/Shop","Übernachtung"],"tel":"+45 7464 2371","links":[["camping-fischen-bruno.de","https://camping-fischen-bruno.de/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":7,"name":"Bakkegården Put & Take","adr":"Bodumvej 3, 6230 Rødekro","g":"sued","km":87,"lat":55.08001,"lng":9.369,"p":"a","gew":"2 Seen · 5,6 ha","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Kiosk/Shop"],"tel":"+45 5382 6200","links":[["bakkegaardenputandtake.dk","https://bakkegaardenputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":8,"name":"Mjøls Lystfiskeri","adr":"Arnhøjvej 2, 6230 Rødekro","g":"sued","km":87,"lat":55.06704,"lng":9.29899,"p":"a","gew":"2 Seen · 12,5 ha · bis 16 m tief","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch"],"tel":"+45 4034 8601","links":[["fangdinfisktilmiddag.dk","https://fangdinfisktilmiddag.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":9,"name":"Møgeltønder Fiskesø","adr":"Sønderstrengvej, 6270 Tønder","g":"sued","km":87,"lat":54.93835,"lng":8.79798,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 73 72 03 72","links":[["Facebook","https://www.facebook.com/share/1CP3y2PS6p/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":10,"name":"Arndrup Lystfiskersø","adr":"Arndrupgårdvej 3, 6240 Løgumkloster","g":"sued","km":88,"lat":55.04197,"lng":9.08131,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2128 33 59","links":[],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":11,"name":"Rødekro Fiskepark","adr":"Østermarkvej 7, 6230 Rødekro","g":"sued","km":89,"lat":55.09094,"lng":9.3018,"p":"a","gew":"4 Seen · 3,5 ha · bis 14 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 4033 5503","links":[["rodekro-fiskepark.dk","https://rodekro-fiskepark.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":12,"name":"Krogs Fiskesøer","adr":"Øst Gammelby 9, 6261 Bredebro","g":"sued","km":94,"lat":55.05457,"lng":8.7712,"p":"o","gew":"2 Seen · 6.000 m² · bis 2,5 m tief","saison":"ganzjährig","hund":null,"aus":[],"tel":"+45 2248 2000","links":[["Facebook","https://www.facebook.com/share/1Ma8xviumU/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":13,"name":"Arrild Fiskesø","adr":"Sydmarken 1, 6520 Toftlund","g":"sued","km":103,"lat":55.15361,"lng":8.94983,"p":"a","gew":"2 Seen · 1,7 ha","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch","Kiosk/Shop","Übernachtung"],"tel":"+45 7483 4000","links":[["arrild-fiskesee.dk","https://www.arrild-fiskesee.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":14,"name":"Dyringkær Put and Take","adr":"Ribe Landevej 152, 6100 Haderslev","g":"sued","km":105,"lat":55.24715,"lng":9.43865,"p":"a","gew":null,"saison":null,"hund":null,"aus":["WC","Putztisch"],"tel":"+45 7461 8070","links":[["sydfisk.dk","https://www.sydfisk.dk/forside/fiskevand/dyringkaer-put-take"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":15,"name":"Renbæk Fiskersø","adr":"Rømøvej 50, 6520 Toftlund","g":"sued","km":107,"lat":55.17804,"lng":9.01516,"p":"a","gew":"1 See · 1,6 ha","saison":null,"hund":null,"aus":["barrierefrei","Übernachtung"],"tel":"+45 7483 4371","links":[],"mail":"plantesoren@bbsyd.dk","hinweis":"Website im Portal gelöscht – vorher anrufen","flags":["webWeg"]},
  {"nr":16,"name":"Skovhave Fiskesø","adr":"Vejstruprødvej 39, 6093 Sjølund","g":"sued","km":119,"lat":55.38109,"lng":9.514,"p":"a","gew":"1 See · 4.250 m²","saison":null,"hund":null,"aus":["Putztisch"],"tel":"+45 75 57 42 77","links":[["skovhave.dk","http://www.skovhave.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":17,"name":"Stenvad Put & Take","adr":"Stenvad 3, 6000 Kolding","g":"sued","km":135,"lat":55.51469,"lng":9.37712,"p":"a","gew":"1 See · 9.500 m² · bis 5 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 5363 1784","links":[["stenvadputandtake.dk","https://stenvadputandtake.dk/"]],"mail":null,"hinweis":"neu (aus der neuen Liste)","flags":["neu"]},
  {"nr":18,"name":"Refsgård Lystfiskersøer","adr":"Refsgårdvej 1, 6040 Egtved","g":"sued","km":150,"lat":55.64256,"lng":9.28598,"p":"a","gew":"3 Seen · 1,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 2244 3478","links":[],"mail":"lars.gram@bbsyd.dk","hinweis":null,"flags":[]},
  {"nr":19,"name":"Lystfiskerparadiset","adr":"Spjarupvej 11, 6040 Egtved","g":"sued","km":150,"lat":55.64181,"lng":9.26847,"p":"s","gew":"4 Seen · 1,1 ha","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee","Übernachtung"],"tel":"+45 2251 3147","links":[["Facebook","https://www.facebook.com/share/1DsGaQfuxe/"],["kjf.dk","https://www.kjf.dk/lystfiskerparadiset"]],"mail":null,"hinweis":"neu (aus der neuen Liste)","flags":["neu"]},
  {"nr":20,"name":"Rømø Fiskesø","adr":"Juvrevej 107, 6792 Rømø","g":"suedwest","km":119,"lat":55.16052,"lng":8.55241,"p":"s","gew":"2 Seen · 2,6 ha · bis 2 m tief","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch"],"tel":"+45 2425 3945","links":[],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen","flags":["unklar"]},
  {"nr":21,"name":"Storkesøen Ribe Fiske- og Familiepark","adr":"Haulundvej 164, 6760 Ribe","g":"suedwest","km":124,"lat":55.31735,"lng":8.75965,"p":"a","gew":"4 Seen · 4,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop","Übernachtung"],"tel":"+45 7541 0411","links":[["storkesoen.dk","https://storkesoen.dk/startzeite/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":22,"name":"Foldingbro Camping og Fiskesø","adr":"Kongeåvej 110, 6650 Brørup","g":"suedwest","km":132,"lat":55.44128,"lng":8.99993,"p":"a","gew":"1 See · 3.400 m² · bis 4,5 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Stör / C&R","Kiosk/Shop"],"tel":"+45 7538 1078","links":[["foldingbro-camping.dk","https://foldingbro-camping.dk/fiskesoe/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":23,"name":"Drostrup Lystfiskersø","adr":"Drostrupgårdvej 12, 6600 Vejen","g":"suedwest","km":138,"lat":55.5214,"lng":9.13945,"p":"a","gew":"1 See · 6.000 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"+45 40 83 70 99","links":[["Facebook","https://www.facebook.com/share/19tfFwTrLB/"],["drostrup-fiskesoe.dk","http://www.drostrup-fiskesoe.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":24,"name":"Gesten Lystfiskersø og Camping","adr":"Gestenvej 51, 6621 Gesten","g":"suedwest","km":138,"lat":55.5322,"lng":9.24202,"p":"a","gew":"1 See · 9.000 m²","saison":null,"hund":null,"aus":["WC","Putztisch","Kiosk/Shop","Leihgerät","Übernachtung"],"tel":"+45 7555 7270","links":[["Facebook","https://www.facebook.com/share/1E2MEqVniZ/"],["camping-gesten.dk","http://www.camping-gesten.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":25,"name":"Sølvdal Lystfiskersøer","adr":"Grindstedvej 14, 6670 Holsted","g":"suedwest","km":144,"lat":55.54624,"lng":8.9315,"p":"a","gew":"2 Seen · 1,0 ha","saison":"ganzjährig","hund":null,"aus":["WC"],"tel":"+45 26815444","links":[["Facebook","https://www.facebook.com/share/1FMohWMqnA/"],["solvdal.dk","http://www.solvdal.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":26,"name":"Hovborg Fiskesø","adr":"Holmeåvej 25, 6682 Hovborg","g":"suedwest","km":150,"lat":55.60421,"lng":8.94063,"p":"a","gew":"2 Seen · 6.000 m²","saison":"ganzjährig","hund":null,"aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 5122 8603","links":[["Facebook","https://www.facebook.com/share/1EpLg8vaUE/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":27,"name":"Donslundmølle","adr":"Langgade 70, 7250 Hejnsvig","g":"suedwest","km":154,"lat":55.64278,"lng":8.9467,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2173 0075","links":[["Facebook","https://www.facebook.com/share/1MTTjb7sWX/"],["donslundmolle.dk","https://donslundmolle.dk"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":28,"name":"Nebel Sø Put and Take","adr":"Vestervadvej 17, 6715 Esbjerg","g":"suedwest","km":154,"lat":55.54962,"lng":8.54356,"p":"a","gew":"2 Seen · 3,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop","Übernachtung"],"tel":"+45 5122 9076","links":[["dgm.nu","https://dgm.nu/nebel-soe/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":29,"name":"Østergård Put and Take","adr":"Refshøjvej 5, 7200 Grindsted","g":"suedwest","km":161,"lat":55.69321,"lng":8.84847,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 7533 9501","links":[],"mail":null,"hinweis":"neu (aus der neuen Liste) · im Portal ohne Beschreibung","flags":["neu","ohneBeschr"]},
  {"nr":30,"name":"Fiskesøen ved Hebo","adr":"Hebovej 86, 6851 Janderup Vestj","g":"suedwest","km":165,"lat":55.63191,"lng":8.41305,"p":"a","gew":"1 See · 7.500 m²","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 2244 3544","links":[["fiskesoen-hebo.dk","https://fiskesoen-hebo.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":31,"name":"Ho Fiskesø","adr":"Almosetoften 12, 6857 Blåvand","g":"suedwest","km":165,"lat":55.56163,"lng":8.21802,"p":"a","gew":"1 See · 8.500 m²","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 4053 5632","links":[["Facebook","https://www.facebook.com/share/1MXTLoxcji/"],["hofisk.dk","http://www.hofisk.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":32,"name":"Grindsted Lystfiskersø","adr":"Hedemarken 18, 7200 Grindsted","g":"suedwest","km":166,"lat":55.75264,"lng":8.95495,"p":"a","gew":"1 See · 7.500 m²","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch"],"tel":"+45 7532 4433","links":[["Facebook","https://www.facebook.com/share/1FEP3MdQpd/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":33,"name":"Filskov Lystfiskersø","adr":"Bredsten Landevej 7, 7200 Grindsted","g":"suedwest","km":171,"lat":55.75491,"lng":9.30865,"p":"s","gew":"3 Seen · 9.300 m² · bis 3,5 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Stör / C&R","Kiosk/Shop","Übernachtung"],"tel":"+45 3012 8431","links":[["lystfisker.net","https://www.lystfisker.net/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":34,"name":"Vrøgum Fiskesø","adr":"Hedelundvej 15, 6840 Oksbøl","g":"suedwest","km":171,"lat":55.65469,"lng":8.31062,"p":"a","gew":"1 See · 1,2 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch"],"tel":"+45 7527 1662","links":[["vroegumfiskesoe.dk","https://vroegumfiskesoe.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":35,"name":"Bækhuse Fiskesø","adr":"Bækhusevej 55, 6855 Outrup","g":"suedwest","km":174,"lat":55.71001,"lng":8.38168,"p":"a","gew":"2 Seen · 1,3 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch","Kiosk/Shop","Übernachtung"],"tel":"+45 2240 8157","links":[["baekhuse.dk","http://www.baekhuse.dk"]],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen","flags":["unklar"]},
  {"nr":36,"name":"Henne Put & Take","adr":"Strandvejen 31, 6855 Outrup","g":"suedwest","km":174,"lat":55.69474,"lng":8.33085,"p":"a","gew":"1 See · 4.000 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Übernachtung"],"tel":"+45 2021 4211","links":[["henneputandtake.dk","https://henneputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":37,"name":"Kløvergaardens Put and Take","adr":"Kollevej 50, 6830 Nørre Nebel","g":"suedwest","km":182,"lat":55.76445,"lng":8.30242,"p":"a","gew":"1 See · 2.200 m²","saison":null,"hund":"an Leine","aus":["WC","Putztisch","Übernachtung"],"tel":"+45 2020 0026","links":[["kloevergaarden.com","https://kloevergaarden.com/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":38,"name":"Dragonfly Put & Take","adr":"Brosbølvej 21, 6880 Tarm","g":"suedwest","km":185,"lat":55.84488,"lng":8.4751,"p":"a","gew":"3 Seen · 3,4 ha","saison":null,"hund":null,"aus":["Stör / C&R"],"tel":"+45 2061 8252","links":[["Facebook","https://www.facebook.com/share/1KkTmixU8h/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":39,"name":"Nørre Nebel Ørredsø","adr":"Tarmvej 20, 6830 Nørre Nebel","g":"suedwest","km":185,"lat":55.78281,"lng":8.28324,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 7528 9100","links":[["Facebook","https://www.facebook.com/share/18KJLBLj7y/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":40,"name":"Foersum Teglværkssøer","adr":"Teglgårdsvej 7, 6880 Tarm","g":"suedwest","km":187,"lat":55.87031,"lng":8.51636,"p":"a","gew":"2 Seen · 4,0 ha · bis 18 m tief","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Stör / C&R"],"tel":"+45 23456 369","links":[["foersum-putandtake.dk","http://foersum-putandtake.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":41,"name":"Lilleflod Ørredfiskeri","adr":"Vesterhavsvej 180, 6830 Nørre Nebel","g":"suedwest","km":188,"lat":55.80767,"lng":8.22152,"p":"a","gew":"1 See · 1,6 ha · bis 2,5 m tief","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Übernachtung"],"tel":"+45 7528 9940","links":[],"mail":null,"hinweis":null,"flags":[]},
  {"nr":42,"name":"Hemmet Fiskesø","adr":"Svinkvej 1, 6893 Hemmet","g":"suedwest","km":191,"lat":55.86624,"lng":8.33198,"p":"a","gew":"1 See · 4.500 m² · bis 3 m tief","saison":null,"hund":"an Leine","aus":["WC","Putztisch"],"tel":"+45 6176 1437","links":[["Facebook","https://www.facebook.com/share/g/1CAeVQnXCH/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":43,"name":"Nymindegab Ørredsø","adr":"Vesterhavsvej 301, 6830 Nørre Nebel","g":"suedwest","km":191,"lat":55.81684,"lng":8.19604,"p":"a","gew":"2 Seen · 3,6 ha · bis 7 m tief","saison":"ganzjährig","hund":null,"aus":[],"tel":"+45 7528 9222","links":[],"mail":null,"hinweis":null,"flags":[]},
  {"nr":44,"name":"Skaven Strand Put and Take","adr":"Nordre Skavenvej 3, 6880 Tarm","g":"suedwest","km":193,"lat":55.8941,"lng":8.37803,"p":"a","gew":"1 See · 7.500 m² · bis 3,5 m tief","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Kiosk/Shop","Übernachtung"],"tel":"+45 4059 9610","links":[["skavenstrand-putandtake.dk","https://skavenstrand-putandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":45,"name":"BH Ribari Fiskeforening Brande","adr":"Vejlevej 100, 7330 Brande","g":"west","km":183,"lat":55.93181,"lng":9.14454,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":null,"links":[["Facebook","https://www.facebook.com/share/g/19iAGasQcG/"]],"mail":null,"hinweis":"neu (aus der neuen Liste) · Vereinsgewässer – ob Tageskarten für Gäste, vorher klären","flags":["neu"]},
  {"nr":46,"name":"Brande Camping og Fiskesø","adr":"Herningvej 107, 7330 Brande","g":"west","km":187,"lat":55.96599,"lng":9.0934,"p":"a","gew":"1 See · 2.200 m²","saison":null,"hund":null,"aus":["WC","Kiosk/Shop","Übernachtung"],"tel":"+45 9718 1049","links":[["brandecamping.dk","https://brandecamping.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":47,"name":"Højkilde Lystfiskerpark","adr":"Hovedgaden 48, 6933 Kibæk","g":"west","km":190,"lat":55.97345,"lng":8.89857,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 9719 6364","links":[["Facebook","https://www.facebook.com/share/1cj9ksCKQU/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":48,"name":"Silstrup Put & Take","adr":"Skjernvej 119, 6933 Kibæk","g":"west","km":190,"lat":55.96852,"lng":8.87179,"p":"a","gew":"1 See · 6.500 m²","saison":"ganzjährig","hund":null,"aus":["WC"],"tel":"+45 9719 6767","links":[],"mail":null,"hinweis":null,"flags":[]},
  {"nr":49,"name":"Sønderskov Put & Take","adr":"Sønderskovvej 21, 6900 Skjern","g":"west","km":191,"lat":55.92972,"lng":8.59359,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2464 5489","links":[["soenderskov-lystfiskersoe.dk","http://www.soenderskov-lystfiskersoe.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":50,"name":"Vestjyllands Put and Take","adr":"Arnborgvej 43, 6900 Skjern","g":"west","km":191,"lat":55.95589,"lng":8.72496,"p":"a","gew":"2 Seen · 1,9 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch","Übernachtung"],"tel":"+45 27849222","links":[["vestjyllandsputandtake.dk","https://vestjyllandsputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":51,"name":"Stauning Fiskesø","adr":"Hølletvej 1, 6900 Skjern","g":"west","km":197,"lat":55.956,"lng":8.39869,"p":"a","gew":"1 See · 1,0 ha","saison":null,"hund":null,"aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 2097 4908","links":[["stauning-fiskesø.dk","https://xn--stauning-fiskes-kub.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":52,"name":"Stauning Havn Fiskesø","adr":"Strandvejen, 6900 Skjern","g":"west","km":199,"lat":55.95899,"lng":8.37842,"p":"a","gew":"1 See · 4.000 m²","saison":null,"hund":"an Leine","aus":["Übernachtung"],"tel":"+45 9736 9104","links":[],"mail":null,"hinweis":"neu (aus der neuen Liste)","flags":["neu"]},
  {"nr":53,"name":"Kærshovedgaard Put & Take","adr":"Teglgårdsvej, Kærshoved 7441 Bording","g":"west","km":200,"lat":56.15064,"lng":9.27091,"p":"o","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2178 2454","links":[["Facebook","https://www.facebook.com/share/1C4c82U8Ts/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":54,"name":"Bjerrely Fiskesø & Feriehuse","adr":"Bjerrevej 55, 7400 Herning","g":"west","km":203,"lat":56.08176,"lng":8.84342,"p":"a","gew":"2,2 ha · bis 9 m tief","saison":"ganzjährig","hund":null,"aus":["Kiosk/Shop","Leihgerät","Übernachtung"],"tel":"+45 2564 2080","links":[["bjerrely.com","https://bjerrely.com/de/forellen-angelsee-danemark/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":55,"name":"Herborg Sø Camping Put & Take","adr":"Finderupvej 13, 6920 Videbæk","g":"west","km":205,"lat":56.06516,"lng":8.59312,"p":"a","gew":"1 See · 1.750 m²","saison":null,"hund":null,"aus":["WC","Putztisch","Übernachtung"],"tel":"+45 2460 0444","links":[["Facebook","https://www.facebook.com/share/19gtr872gH/"],["herborgturistfart.dk","http://www.herborgturistfart.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":56,"name":"Klittens Put and Take","adr":"Sønder Klitvej 53, 6960 Hvide Sande","g":"west","km":206,"lat":55.96167,"lng":8.14697,"p":"a","gew":"2 Seen · 1,1 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch","Übernachtung"],"tel":"+45 2048 6586","links":[["klittens-putandtake.dk","https://klittens-putandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":57,"name":"Herning Fiskepark","adr":"Langvadbjergvej 23, 7400 Herning","g":"west","km":208,"lat":56.13664,"lng":8.91797,"p":"a","gew":"3 Seen · 2,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["familienfreundlich","WC","Putztisch","Kindersee","Stör / C&R","Kiosk/Shop"],"tel":"+45 9716 1600","links":[["Facebook","https://www.facebook.com/share/1FWUPjeLFY/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":58,"name":"Skyggehale Put and Take","adr":"Karupvej 31A, 7442 Engesvang","g":"west","km":212,"lat":56.20374,"lng":9.24349,"p":"a","gew":"3 Seen · 1,2 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 8686 1947","links":[["skyggehale.dk","https://skyggehale.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":59,"name":"Sinding Lystfiskersø","adr":"Kvindvadvej 11, 7400 Herning","g":"west","km":214,"lat":56.19019,"lng":8.86688,"p":"a","gew":"2 Seen · 1,8 ha","saison":null,"hund":"an Leine","aus":["Übernachtung"],"tel":"+45 9713 6251","links":[["Facebook","https://www.facebook.com/share/1E9ntZab5G/"],["sindingferiecenter.dk","http://www.sindingferiecenter.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":60,"name":"Oxriver Put and Take","adr":"Stampevej 3, 6950 Ringkøbing","g":"west","km":216,"lat":56.11521,"lng":8.33465,"p":"a","gew":"5 Seen · 5,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch","Übernachtung"],"tel":"+45 3089 3631","links":[["oxriver.dk","https://oxriver.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":61,"name":"Klegod Fiskesø","adr":"Holmsland Klitvej 100, 6950 Ringkøbing","g":"west","km":218,"lat":56.08279,"lng":8.1209,"p":"a","gew":"2 Seen · 1,2 ha","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch"],"tel":"+45 4014 6911","links":[["klegodfiskesoe.dk","https://klegodfiskesoe.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":62,"name":"Ringkøbing Put and Take Sø","adr":"Toftvej 2, 6950 Ringkøbing","g":"west","km":218,"lat":56.1031,"lng":8.22525,"p":"a","gew":"1 See · 1,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch"],"tel":"+45 3097 0363","links":[["Facebook","https://www.facebook.com/share/1A17Buf8SC/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":63,"name":"Camping & Familiepark West","adr":"Hovervej 56, 6950 Ringkøbing","g":"west","km":220,"lat":56.14218,"lng":8.29646,"p":"a","gew":"3 Seen","saison":null,"hund":null,"aus":["Übernachtung"],"tel":"+45 9733 5411","links":[["campingfamiliepark.dk","https://www.campingfamiliepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":64,"name":"Søndervig Put and Take","adr":"Holmsland Klitvej 126, 6950 Ringkøbing","g":"west","km":220,"lat":56.1013,"lng":8.12961,"p":"a","gew":"1 See · 7.000 m²","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch"],"tel":"+45 9733 7282","links":[],"mail":null,"hinweis":null,"flags":[]},
  {"nr":65,"name":"Lodbjerg Hede Ørredsø","adr":"Klevevej 41, 6950 Ringkøbing","g":"west","km":224,"lat":56.14369,"lng":8.13342,"p":"a","gew":"1 See · 1,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch"],"tel":"+45 5174 1713","links":[["Facebook","https://www.facebook.com/share/1CXjBo7N95/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":66,"name":"Fårbæk Put & Take","adr":"Fårbækvej 20, 7540 Haderup","g":"west","km":231,"lat":56.36408,"lng":9.05447,"p":"a","gew":null,"saison":null,"hund":null,"aus":["WC","Putztisch"],"tel":"+45 9745 6262","links":[["Facebook","https://www.facebook.com/share/1Bb1TrzBBr/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":67,"name":"Vibholm Ørredsø","adr":"Skorkærvej 16, 6990 Ulfborg","g":"west","km":231,"lat":56.24826,"lng":8.27561,"p":"a","gew":"1 See · 4.000 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"+45 9749 2565","links":[],"mail":null,"hinweis":null,"flags":[]},
  {"nr":68,"name":"Fjand Fiskepark","adr":"Sdr Fjandvej 1, 6990 Ulfborg","g":"west","km":241,"lat":56.31837,"lng":8.14631,"p":"a","gew":"1 See · 4.000 m²","saison":"ganzjährig","hund":null,"aus":["Putztisch"],"tel":null,"links":[["Facebook","https://www.facebook.com/share/19Z8Jxj5m6/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":69,"name":"Loch Nees Put & Take","adr":"Sandbækvej 9, 7570 Vemb","g":"west","km":247,"lat":56.38619,"lng":8.19494,"p":"a","gew":"4 Seen · 2,7 ha","saison":"ganzjährig","hund":null,"aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Stör / C&R","Übernachtung"],"tel":"+45 2044 1730","links":[["neesputandtake.dk","https://www.neesputandtake.dk/dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":70,"name":"Rydes Put and Take Sø","adr":"Stendisvej 18, 7830 Vinderup","g":"nordwest","km":242,"lat":56.43463,"lng":8.78128,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2262 1179","links":[],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen · im Portal ohne Beschreibung","flags":["unklar","ohneBeschr"]},
  {"nr":71,"name":"Bækmarksbro Put and Take","adr":"Søhusvej 28, 7660 Bækmarksbro","g":"nordwest","km":248,"lat":56.41014,"lng":8.28078,"p":"a","gew":"1 See · 6.000 m²","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch"],"tel":"+45 4010 2902","links":[["baekmarksbro-putandtake.dk","http://www.baekmarksbro-putandtake.dk/index.asp"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":72,"name":"Bøvling Put and Take","adr":"Krogshedevej 7, 7650 Bøvlingbjerg","g":"nordwest","km":252,"lat":56.43006,"lng":8.19247,"p":"a","gew":"2 Seen · 6.000 m²","saison":null,"hund":null,"aus":["Putztisch"],"tel":"+45 4027 8844","links":[["boevling-putandtake.dk","https://boevling-putandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":73,"name":"Øster Ørs Fiskesø","adr":"Ørsvej 16, 7620 Lemvig","g":"nordwest","km":253,"lat":56.4688,"lng":8.35759,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2125 2219","links":[],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen · im Portal ohne Beschreibung","flags":["unklar","ohneBeschr"]},
  {"nr":74,"name":"HP's Fiskesø","adr":"Andrupvej 12C, 7860 Spøttrup","g":"nordwest","km":264,"lat":56.65476,"lng":8.92486,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2176 6610","links":[["hpfiskeso.dk","https://hpfiskeso.dk/"]],"mail":null,"hinweis":"Quelle: VisitDenmark","flags":[]},
  {"nr":75,"name":"Ellemose Put and Take","adr":"Ellemosevej 10, 7620 Lemvig","g":"nordwest","km":267,"lat":56.58032,"lng":8.21473,"p":"a","gew":"2 Seen · 6.600 m² · bis 6 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop"],"tel":"+45 9783 6535","links":[["ellemoseputandtake.dk","https://ellemoseputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":76,"name":"Vejlby Put and Take","adr":"Normarkvej 6, 7673 Harboøre","g":"nordwest","km":268,"lat":56.57869,"lng":8.15148,"p":"a","gew":"1 See · 5.000 m² · bis 3 m tief","saison":"ganzjährig","hund":"an Leine","aus":["WC"],"tel":"+45 3066 4070","links":[["vejlbyklitferiepark.dk","https://vejlbyklitferiepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":77,"name":"Jesperhus Camping","adr":"Legindvej 30, 7900 Nykøbing Mors","g":"nordwest","km":277,"lat":56.7645,"lng":8.81578,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 9670 1400","links":[["jesperhus.dk","https://www.jesperhus.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":78,"name":"Morsø Fiskepark","adr":"Frueled 78, 7900 Nykøbing Mors","g":"nordwest","km":279,"lat":56.78118,"lng":8.82254,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 97 72 10 29","links":[["Facebook","https://www.facebook.com/share/g/1PwC5yoUuv/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":79,"name":"Midtthy Fiskepark","adr":"Damsgårdvej 3, 7752 Snedsted","g":"nordwest","km":291,"lat":56.85128,"lng":8.46903,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 3177 9111","links":[["Facebook","https://www.facebook.com/share/1HoJm4RxkW/"],["koustrupmolle.dk","http://www.koustrupmolle.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":80,"name":"Snedsted Fiskepark","adr":"Mosevej 40, 7752 Snedsted","g":"nordwest","km":297,"lat":56.91331,"lng":8.54317,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 9793 4895","links":[["Facebook","https://www.facebook.com/share/1Fy7jNT52b/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":81,"name":"Nørhå Fiskepark","adr":"Kærgårdsvej 32, 7752 Snedsted","g":"nordwest","km":298,"lat":56.91113,"lng":8.46268,"p":"a","gew":"1 See · 4.000 m²","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch"],"tel":"+45 9793 4334","links":[["Facebook","https://www.facebook.com/share/1A1yTaEk7K/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":82,"name":"Ballerum Lystfiskeri","adr":"Tangrimme 14, 7700 Thisted","g":"nordwest","km":308,"lat":57.04129,"lng":8.76647,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 9798 5335","links":[],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":83,"name":"Ræhr Put and Take","adr":"Bybakken 1, 7730 Hanstholm","g":"nordwest","km":315,"lat":57.08983,"lng":8.67426,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 40 21 60 90","links":[["Facebook","https://www.facebook.com/share/1FvrSs6KWy/"],["thy-minicamping.dk","http://thy-minicamping.dk"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":84,"name":"Nebbemølle Put & Take","adr":"Nebbe Møllevej 106, 7080 Børkop","g":"mittelost","km":147,"lat":55.63086,"lng":9.71523,"p":"a","gew":"3 Seen · 1,1 ha","saison":null,"hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Kindersee","Kiosk/Shop","Leihgerät","Übernachtung"],"tel":"+45 2096 9027","links":[["nebbemølle.dk","https://www.xn--nebbemlle-q8a.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":85,"name":"Juelsminde Put & Take","adr":"Tofteskovvej, 7130 Juelsminde","g":"mittelost","km":158,"lat":55.70828,"lng":10.00048,"p":"a","gew":"1 See · 1,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["Putztisch"],"tel":"+45 2128 9687","links":[["Facebook","https://www.facebook.com/share/1DKVUeNraj/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":86,"name":"Jelling Put and Take","adr":"Fårupvej 40, 7300 Jelling","g":"mittelost","km":160,"lat":55.73939,"lng":9.41311,"p":"a","gew":"1 See · 5.000 m²","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch"],"tel":"+45 2462 8482","links":[["jellingputandtake.dk","https://jellingputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":87,"name":"Hedensted Put and Take","adr":"Mørtelvej 5, 8722 Hedensted","g":"mittelost","km":163,"lat":55.77773,"lng":9.70776,"p":"a","gew":"5 Seen · 3,0 ha","saison":"ganzjährig","hund":null,"aus":["WC","Übernachtung"],"tel":"+45 75 89 00 00","links":[["hedenstedputandtake.dk","https://hedenstedputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":88,"name":"Stilbjerg Lystfiskersø","adr":"Stilbjergvej 7 b, 7190 Billund","g":"mittelost","km":165,"lat":55.7699,"lng":9.10268,"p":"a","gew":"1 See · 2.600 m²","saison":"ganzjährig","hund":null,"aus":["Übernachtung"],"tel":"+45 2287 4243","links":[["stilbjerglystfiskersoe.dk","https://stilbjerglystfiskersoe.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":89,"name":"Klaks Mølle Lystfiskersø","adr":"Klaks møllevej 50, 8762 Flemming","g":"mittelost","km":173,"lat":55.86408,"lng":9.68672,"p":"a","gew":"2 Seen · 3.900 m²","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 4037 5605","links":[["Facebook","https://www.facebook.com/share/1YmrCQeTT5/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":90,"name":"Hansted Put and Take","adr":"Munkhøjvej 3, 8700 Horsens","g":"mittelost","km":177,"lat":55.89476,"lng":9.8544,"p":"a","gew":"1 See · 4.000 m²","saison":null,"hund":null,"aus":[],"tel":"+45 75 65 69 76","links":[["hanstedputandtake.dk","https://www.hanstedputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":91,"name":"Lundum Lystfiskersø","adr":"Torpvej 64, 8700 Horsens","g":"mittelost","km":180,"lat":55.92929,"lng":9.76692,"p":"a","gew":"4 Seen · 2.800 m²","saison":"ganzjährig","hund":"an Leine","aus":["familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 7565 4144","links":[["lundumlystfiskersø.dk","https://lundumlystfiskersø.dk"]],"mail":null,"hinweis":"neu (aus der neuen Liste)","flags":["neu"]},
  {"nr":92,"name":"Vester Mølle Put and Take","adr":"Vester Møllevej 7, 7323 Give","g":"mittelost","km":181,"lat":55.93239,"lng":9.33951,"p":"a","gew":"3 Seen · 3,1 ha","saison":"ganzjährig","hund":null,"aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 7573 6101","links":[["Facebook","https://www.facebook.com/share/1FBYCWGVtc/"],["vestermollefisk.dk","http://www.vestermollefisk.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":93,"name":"Fyelmose Put & Take","adr":"Birknæsvej 7, 8752 Østbirk","g":"mittelost","km":186,"lat":55.98148,"lng":9.70552,"p":"a","gew":"3 Seen · 5,5 ha · bis 17 m tief","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop"],"tel":"+45 7171 8088","links":[["Facebook","https://www.facebook.com/share/1EZ8LxC3mW/"],["fyelmose.dk","http://www.fyelmose.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":94,"name":"Nørhoved Put & Take (Hærvejens Ferie)","adr":"Nørhovedvej 16, 8766 Nørre Snede","g":"mittelost","km":187,"lat":55.99581,"lng":9.39567,"p":"s","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 20 48 80 25","links":[["haervejensferie.dk","https://www.haervejensferie.dk/"]],"mail":null,"hinweis":"neu (aus der neuen Liste) · im Portal ohne Beschreibung","flags":["neu","ohneBeschr"]},
  {"nr":95,"name":"Midtjysk Lystfiskecenter","adr":"Løvbjergvej 19, 7361 Ejstrupholm","g":"mittelost","km":190,"lat":56.00239,"lng":9.25123,"p":"a","gew":"6 Seen · 3,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["Übernachtung"],"tel":"+45 40 89 21 84","links":[["midtjysklystfiskercenter.dk","https://m.midtjysklystfiskercenter.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":96,"name":"Bryrup Put and Take","adr":"Hovedgaden 18, 8654 Bryrup","g":"mittelost","km":191,"lat":56.02498,"lng":9.50982,"p":"a","gew":"1 See · 2.500 m²","saison":"ganzjährig","hund":null,"aus":[],"tel":"+45 5130 5969","links":[["Facebook","https://www.facebook.com/share/1FiYwhUNgr/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":97,"name":"Holmens Camping fiskesø","adr":"Klostervej 148, 8680 Ry","g":"mittelost","km":197,"lat":56.07649,"lng":9.76537,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 86 89 17 62","links":[["holmenscamping.dk","https://holmenscamping.dk/fiskeri/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":98,"name":"Pinds Mølle Put and Take","adr":"Pindsmøllevej 35, 8362 Hørning","g":"mittelost","km":202,"lat":56.10963,"lng":10.01137,"p":"a","gew":"4 Seen · 2,0 ha","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 8692 3340","links":[["pindsmoelle.dk","https://pindsmoelle.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":99,"name":"Ørnsø Fiskesø","adr":"Funderholmevej 28, 8600 Silkeborg","g":"mittelost","km":204,"lat":56.1459,"lng":9.50364,"p":"a","gew":null,"saison":null,"hund":null,"aus":["barrierefrei","WC","Putztisch"],"tel":"+45 8681 1686","links":[["ornso-fiskeso.dk","http://www.ornso-fiskeso.dk"]],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen · im Portal ohne Beschreibung","flags":["unklar","ohneBeschr"]},
  {"nr":100,"name":"Harlev Put & Take","adr":"Højbyvej 9, 8462 Aarhus","g":"mittelost","km":205,"lat":56.13631,"lng":10.02109,"p":"a","gew":"2 Seen · 1,2 ha","saison":null,"hund":null,"aus":[],"tel":"+45 22 95 44 30","links":[["harlev-pt.dk","http://www.harlev-pt.dk/"]],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen","flags":["unklar"]},
  {"nr":101,"name":"Tollundgaard Put & Take","adr":"Tollundvej 3, 8600 Silkeborg","g":"mittelost","km":205,"lat":56.15305,"lng":9.42356,"p":"a","gew":"1 See · 4,0 ha","saison":"ganzjährig","hund":null,"aus":["Übernachtung"],"tel":"+45 8685 1008","links":[["tollundgaard.dk","http://www.tollundgaard.dk/put-and-take.aspx"]],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen","flags":["unklar"]},
  {"nr":102,"name":"Skellerup Put and Take","adr":"Skellerupvej 73, 8600 Silkeborg","g":"mittelost","km":207,"lat":56.17411,"lng":9.68477,"p":"a","gew":"3 Seen · 1,2 ha","saison":"ganzjährig","hund":null,"aus":["Kindersee"],"tel":"+45 20 68 74 25","links":[["resenbro-putandtake.dk","https://resenbro-putandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":103,"name":"Resenbro Put and Take","adr":"Møllegårdsvej 56, 8600 Silkeborg","g":"mittelost","km":209,"lat":56.18475,"lng":9.66502,"p":"a","gew":"2 Seen · 6.000 m²","saison":"ganzjährig","hund":null,"aus":["Kindersee","Kiosk/Shop"],"tel":"+45 2068 7425","links":[["resenbro-putandtake.dk","https://resenbro-putandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":104,"name":"Christianshøj Put & Take","adr":"Gilbakkevej 15, 8620 Kjellerup","g":"mittelost","km":212,"lat":56.21336,"lng":9.36088,"p":"a","gew":"1 See · 7.000 m²","saison":"ganzjährig","hund":"an Leine","aus":[],"tel":"+45 8688 0591","links":[["Facebook","https://www.facebook.com/share/19zKs1BDbE/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":105,"name":"Lystfisker Oasen","adr":"Gjermosevej 15, 8600 Silkeborg","g":"mittelost","km":214,"lat":56.23548,"lng":9.6072,"p":"a","gew":"3 Seen · 8.600 m²","saison":null,"hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 6092 6790","links":[["fiskeroasen.dk","https://www.fiskeroasen.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":106,"name":"Engholm Lystfiskersø","adr":"Engholmsvej 10A, 8620 Kjellerup","g":"mittelost","km":216,"lat":56.24579,"lng":9.45286,"p":"a","gew":"1 See · 1,0 ha · bis 6 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch"],"tel":"+45 2032 3555","links":[["engholmpt.dk","https://engholmpt.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":107,"name":"Tusaagaard Put & Take","adr":"Uhrevej 80, 7470 Viborg","g":"mittelost","km":221,"lat":56.27667,"lng":9.18582,"p":"a","gew":"4 Seen · 1,6 ha","saison":"ganzjährig","hund":null,"aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop","Übernachtung"],"tel":"+45 4020 6321","links":[["tusaagaard.dk","https://tusaagaard.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":108,"name":"Karup Å Lystfiskeri (Hessellund Sø-Camping)","adr":"Hessellundvej 12, 7470 Karup J","g":"mittelost","km":226,"lat":56.32331,"lng":9.11565,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":null,"links":[["hessellundcamping.dk","https://www.hessellundcamping.dk/aktiviteter/fiskeri/"]],"mail":null,"hinweis":"Zuordnung wahrscheinlich, nicht sicher · Quelle: VisitDenmark","flags":[]},
  {"nr":109,"name":"Fiskeparken Svejstrup","adr":"Svejstrupvej 8, 8370 Hadsten","g":"mittelost","km":228,"lat":56.34468,"lng":9.97491,"p":"a","gew":"2 Seen · 2,0 ha · bis 8 m tief","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch","Kiosk/Shop"],"tel":"+45 4940 9288","links":[["lindegaardensvejstrup.dk","https://lindegaardensvejstrup.dk/en/pages/fiskeparken-svejstrup"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":110,"name":"Gudenådalens Lystfiskersø","adr":"Stærkærvej 85, 8850 Bjerringbro","g":"mittelost","km":230,"lat":56.37026,"lng":9.66789,"p":"a","gew":"1 See · 1,0 ha · bis 3,5 m tief","saison":"ganzjährig","hund":"an Leine","aus":["WC"],"tel":"+45 8687 1270","links":[["Facebook","https://www.facebook.com/share/1HFUrhzLzT/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":111,"name":"Torp Lystfiskersø","adr":"Åhusevej 57, 7470 Viborg","g":"mittelost","km":230,"lat":56.3559,"lng":9.10333,"p":"a","gew":"2 Seen · 3.500 m²","saison":"ganzjährig","hund":null,"aus":["WC","Übernachtung"],"tel":null,"links":[["Facebook","https://www.facebook.com/share/1CKWWfbazv/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":112,"name":"Moesholm Put & Take","adr":"Thorsagervej 32D, 8550 Ryomgård","g":"mittelost","km":235,"lat":56.35926,"lng":10.47982,"p":"a","gew":"1 See · 1,2 ha","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"+45 40 79 52 15","links":[["moesholm.dk","https://moesholm.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":113,"name":"Djurs Fiskepark","adr":"Kanalvej 90, 8560 Kolind","g":"mittelost","km":243,"lat":56.40013,"lng":10.71045,"p":"a","gew":"3 Seen · 1,1 ha","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 8633 2606","links":[["djurs-fiskepark.dk","https://djurs-fiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":114,"name":"Nørreris Put and Take","adr":"Nørrerisvej 9, 8832 Skals","g":"mittelost","km":253,"lat":56.57877,"lng":9.31063,"p":"a","gew":"3 Seen · 1,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 4040 8489","links":[["noerreris-putandtake.dk","https://noerreris-putandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":115,"name":"Volstrup Fiskepark","adr":"Rosbjergvej 9, 9500 Hobro","g":"nord","km":264,"lat":56.6725,"lng":9.7132,"p":"s","gew":"1 See · 8.500 m²","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch"],"tel":"+45 9855 2144","links":[["volstrupfiskepark.dk","https://volstrupfiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":116,"name":"Revsbæk Put & Take","adr":"Revsbækvej 8, 9560 Hadsund","g":"nord","km":267,"lat":56.69534,"lng":10.11266,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 9857 2421","links":[["Facebook","https://www.facebook.com/share/1DLLT4EZZ8/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":117,"name":"Fiskegaarden Hvalpsund","adr":"Illerisørevej 38C, 9640 Farsø","g":"nord","km":268,"lat":56.70538,"lng":9.20895,"p":"a","gew":null,"saison":null,"hund":null,"aus":["Kiosk/Shop"],"tel":"+45 9866 1410","links":[["Facebook","https://www.facebook.com/share/1FJm3Dm1d3/"],["fiskegaarden.dk","http://www.fiskegaarden.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":118,"name":"Hadsund Put & Take","adr":"Alsvej 71, 9560 Hadsund","g":"nord","km":272,"lat":56.72485,"lng":10.13208,"p":"a","gew":"1 See · 1,0 ha · bis 6 m tief","saison":"ganzjährig","hund":null,"aus":["WC"],"tel":"+45 42 96 32 48","links":[["Facebook","https://www.facebook.com/share/1JoJ5A18r1/"],["hadsundputandtake.dk","http://hadsundputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":119,"name":"Medestedet Put & Take","adr":"Milmosevej 2A, 9510 Arden","g":"nord","km":273,"lat":56.75939,"lng":9.95873,"p":"a","gew":"3 Seen · 1,8 ha","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"+45 6038 9459","links":[["medestedet.dk","https://medestedet.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":120,"name":"Gunderup Fiskesø","adr":"Gunderupvej 96, 9640 Farsø","g":"nord","km":281,"lat":56.82386,"lng":9.23799,"p":"a","gew":"2 Seen · 1,7 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch"],"tel":"+45 9863 6406","links":[["puttake.dk","https://www.puttake.dk/de/gunderup-put-take"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":121,"name":"Buderupholm Fiskesøer","adr":"Buderupholmvej 47, 9530 Støvring","g":"nord","km":284,"lat":56.86234,"lng":9.85615,"p":"a","gew":"2 Seen · 1,0 ha","saison":null,"hund":null,"aus":["Putztisch"],"tel":"+45 6038 9459","links":[["buderupholm-fiskesoer.dk","https://buderupholm-fiskesoer.dk/de/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":122,"name":"Vesthimmerlands Put and Take","adr":"Østergårdvej 4, 9600 Aars","g":"nord","km":284,"lat":56.85748,"lng":9.42345,"p":"a","gew":"2 Seen · 6.000 m²","saison":null,"hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee"],"tel":"+45 3110 5900","links":[["fiskesøerne.dk","https://xn--fiskeserne-5cb.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":123,"name":"Brøndumgaard Fiskesø","adr":"Aalborgvej 191, 9670 Løgstør","g":"nord","km":296,"lat":56.96496,"lng":9.36619,"p":"a","gew":null,"saison":null,"hund":null,"aus":["Stör / C&R"],"tel":"+45 9868 1283","links":[],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":124,"name":"Møllehallens Fiskesø","adr":"Ferslevvej 1A, 9230 Svenstrup J","g":"nord","km":297,"lat":56.97206,"lng":9.88136,"p":"a","gew":"1 See · 2.500 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"+45 4221 6337","links":[["Facebook","https://www.facebook.com/share/18iFf38unu/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":125,"name":"St. Restrup Put & Take","adr":"Nibevej 427, 9240 Nibe","g":"nord","km":300,"lat":57.00289,"lng":9.77751,"p":"a","gew":"1 See · 3.000 m²","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":null,"links":[],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen","flags":["unklar"]},
  {"nr":126,"name":"Gøttrup Put & Take","adr":"Gøttrupvej 311C, 9690 Fjerritslev","g":"nord","km":306,"lat":57.05202,"lng":9.21022,"p":"a","gew":"1 See · 9,3 ha","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":null,"links":[["Facebook","https://www.facebook.com/share/1HBiPqitgt/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":127,"name":"Lagunen Fiskepark","adr":"Lagunen 3, 9370 Hals","g":"nord","km":307,"lat":57.04033,"lng":10.35877,"p":"s","gew":"1 See · 6.000 m²","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 3023 6911","links":[["Facebook","https://www.facebook.com/share/1BhMR6SmZe/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":128,"name":"Hvorupgaard Fiskepark","adr":"Hvorupgårdvej 17, 9400 Nørresundby","g":"nord","km":312,"lat":57.11261,"lng":9.92331,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":null,"links":[["Facebook","https://www.facebook.com/share/19v1pt6g5z/"]],"mail":null,"hinweis":"Quelle: VisitDenmark","flags":[]},
  {"nr":129,"name":"Blokhus Fiskepark","adr":"Kvorupvej 89, 9490 Pandrup","g":"nord","km":323,"lat":57.21005,"lng":9.66622,"p":"a","gew":"6 Seen · 2,5 ha · bis 5 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch"],"tel":"+45 4296 5050","links":[["blokhusfiskepark.dk","https://blokhusfiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":130,"name":"Serritslev Fiskepark","adr":"Ågårdsvej 35A, 9700 Brønderslev","g":"nord","km":333,"lat":57.29751,"lng":9.95921,"p":"a","gew":"3 Seen · 1,9 ha","saison":null,"hund":null,"aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 9883 7154","links":[["Facebook","https://www.facebook.com/share/18hG5qFbcu/"],["serritslevfiskepark.dk","http://www.serritslevfiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":131,"name":"Ny Thorup Fiskepark","adr":"Torupvej 24, 9700 Brønderslev","g":"nord","km":334,"lat":57.30312,"lng":9.93117,"p":"a","gew":"5 Seen · 3,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["WC","Putztisch","Stör / C&R"],"tel":"+45 6038 3600","links":[["ny-thorup-fiskepark.dk","https://ny-thorup-fiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":132,"name":"Løkken Fiskepark","adr":"Trudslevvej 87, 9480 Løkken","g":"nord","km":337,"lat":57.3333,"lng":9.70375,"p":"a","gew":"3 Seen · 9.000 m²","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee","Kiosk/Shop","Leihgerät"],"tel":"+45 9888 3600","links":[["loekkeneventpark.dk","https://loekkeneventpark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":133,"name":"Poulstrup Ørredfiskeri","adr":"Gønderupvej 10, 9760 Vrå","g":"nord","km":339,"lat":57.34488,"lng":10.01919,"p":"a","gew":"2 Seen · 1,0 ha · bis 3 m tief","saison":"ganzjährig","hund":null,"aus":["barrierefrei","WC","Putztisch"],"tel":"+45 9898 8150","links":[["Facebook","https://www.facebook.com/share/1E7tNRR9o8/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":134,"name":"Gølstrup Fiskepark","adr":"Jelstrupvej, 9480 Løkken","g":"nord","km":346,"lat":57.42221,"lng":9.8123,"p":"s","gew":"2 Seen · 8.000 m²","saison":"ganzjährig","hund":null,"aus":[],"tel":"+45 27 73 18 89","links":[["Facebook","https://www.facebook.com/share/g/19abbyZWwm/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":135,"name":"Dvergetved Søpark Put and Take","adr":"Dvergetvedvej 401, 9870 Sindal","g":"nord","km":356,"lat":57.48063,"lng":10.37395,"p":"a","gew":"3 Seen · 2,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["familienfreundlich","WC","Kindersee","Stör / C&R","Kiosk/Shop","Übernachtung"],"tel":"+45 2684 5914","links":[["dvergfisk.dk","https://www.dvergfisk.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":136,"name":"Bindslev Fiskepark","adr":"Trynbakkevej 4, 9881 Bindslev","g":"nord","km":361,"lat":57.53766,"lng":10.22605,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2093 8815","links":[["bindslevfiskeparkputandtake.dk","http://bindslevfiskeparkputandtake.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":137,"name":"Tversted Lystfiskeri","adr":"Skagensvej 80, 9881 Bindslev","g":"nord","km":366,"lat":57.58071,"lng":10.21612,"p":"a","gew":"1 See · 1,0 ha","saison":"ganzjährig","hund":null,"aus":["WC","Putztisch"],"tel":"+45 6024 1167","links":[["Facebook","https://www.facebook.com/share/1MSs175iDG/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":138,"name":"Langelands Lystfiskersø","adr":"Slåvænget 9, 5932 Humble","g":"fuenen","km":92,"lat":54.80186,"lng":10.74741,"p":"a","gew":"1 See · 1,0 ha","saison":null,"hund":null,"aus":["WC","Putztisch"],"tel":"+45 2320 1555","links":[["putandtake-langeland.dk","https://www.putandtake-langeland.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":139,"name":"Agernæs Saltvandssøer","adr":"Helnæsvej 15, 5631 Ebberup","g":"fuenen","km":101,"lat":55.19202,"lng":9.98949,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 2944 1056","links":[],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen · Quelle: VisitDenmark","flags":["unklar"]},
  {"nr":140,"name":"Blue Rock Fiskepark","adr":"Ravnegårdsvej 16, 5762 Vester Skerninge","g":"fuenen","km":101,"lat":55.0527,"lng":10.47488,"p":"a","gew":"3 Seen · 18,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Stör / C&R"],"tel":"+45 2991 8191","links":[["bluerock.dk","https://bluerock.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":141,"name":"Spodsbjerg Lystfiskersø","adr":"Løkkeby Strandvej 8C, 5953 Tranekær","g":"fuenen","km":106,"lat":54.94159,"lng":10.83408,"p":"a","gew":null,"saison":null,"hund":null,"aus":["WC","Putztisch"],"tel":"+45 6250 1541","links":[["langeland.dk","https://www.langeland.dk/langeland/planlaeg-din-tur/spodsbjerg-lystfiskersoe-gdk612257"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":142,"name":"Højrupgård Put and Take","adr":"Højrupvej 40, 5750 Ringe","g":"fuenen","km":109,"lat":55.18983,"lng":10.34942,"p":"a","gew":"4 Seen · 3,0 ha · bis 7 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Übernachtung"],"tel":"+45 2561 5464","links":[["hoejrupgaard.dk","https://www.hoejrupgaard.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":143,"name":"Aalsbogaard Lystfiskersøer","adr":"Store Landevej 123, 5560 Aarup","g":"fuenen","km":127,"lat":55.42726,"lng":10.01906,"p":"a","gew":"3 Seen · 4,0 ha · bis 7 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","WC","Putztisch","Kindersee","Stör / C&R","Kiosk/Shop","Übernachtung"],"tel":"+45 2088 8653","links":[["aalsbogaard.com","https://aalsbogaard.com/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":144,"name":"Ibjergvejens Put & Take","adr":"Ibjergvej 5–7, 5792 Årslev","g":"fuenen","km":127,"lat":55.32263,"lng":10.52443,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":null,"links":[["Facebook","https://www.facebook.com/share/1E5V41F39q/"]],"mail":null,"hinweis":"neu (aus der neuen Liste) · Lage über Adresse ermittelt (Liste schreibt „Ibjergvejen“)","flags":["neu"]},
  {"nr":145,"name":"Børges Put and Take","adr":"Rydskovvej 22, 5560 Aarup","g":"fuenen","km":129,"lat":55.43371,"lng":10.05849,"p":"a","gew":"5 Seen · 1,2 ha","saison":null,"hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Übernachtung"],"tel":"+45 6051 0068","links":[["børgesputandtake.dk","https://www.xn--brgesputandtake-5tb.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":146,"name":"Marielyst Fiskesø","adr":"Marielyst Strandvej 14, 4873 Guldborgsund","g":"seeland","km":158,"lat":54.69754,"lng":11.94851,"p":"a","gew":"1 See · 1,1 ha","saison":"ganzjährig","hund":"an Leine","aus":[],"tel":"+45 2573 3343","links":[["marielyst-fiskeso-angelsee.dk","https://www.marielyst-fiskeso-angelsee.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":147,"name":"Vesterled Put and Take","adr":"Lundbyvej 20, 4720 Præstø","g":"seeland","km":176,"lat":55.12334,"lng":11.9435,"p":"a","gew":"1 See · 1,9 ha · bis 8 m tief","saison":"ganzjährig","hund":null,"aus":["WC"],"tel":"+45 2573 3343","links":[["vesterledputandtake.dk","https://www.vesterledputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":148,"name":"Sorø Fiskepark","adr":"Stenbjærgvej 12, 4180 Sorø","g":"seeland","km":178,"lat":55.46165,"lng":11.52462,"p":"a","gew":"1 See · 2,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC"],"tel":"+45 5250 1948","links":[["Facebook","https://www.facebook.com/share/1G13JenqbP/"],["soroefiskepark.dk","http://soroefiskepark.dk"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":149,"name":"Nordvestsjællands Fiskepark","adr":"Kaldredvej 29, 4593 Eskebjerg","g":"seeland","km":187,"lat":55.69089,"lng":11.27036,"p":"a","gew":"1 See · 7,0 ha · bis 10 m tief","saison":"ganzjährig","hund":"an Leine","aus":["Stör / C&R","Kiosk/Shop","Übernachtung"],"tel":"+45 2243 9843","links":[["nv-fiskepark.dk","https://nv-fiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":150,"name":"Ørsted Fiskevand","adr":"Åbakkevej 13, 4130 Viby Sjælland","g":"seeland","km":207,"lat":55.52343,"lng":12.05306,"p":"a","gew":null,"saison":null,"hund":null,"aus":["WC","Putztisch"],"tel":"+45 4619 5519","links":[["orstedoutdoor.dk","https://orstedoutdoor.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":151,"name":"Roskilde Fiskeland","adr":"Kamstrupvej 150, 4000 Roskilde","g":"seeland","km":215,"lat":55.6102,"lng":12.06201,"p":"a","gew":"2 Seen · 12,5 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Stör / C&R","Übernachtung"],"tel":"+45 2250 4893","links":[],"mail":"mail@fiskeland.dk","hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen","flags":["unklar"]},
  {"nr":152,"name":"Karlstrup Kalkgrav","adr":"Højagervej 5, 2690 Karlslunde","g":"seeland","km":217,"lat":55.54968,"lng":12.21193,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":null,"links":[["solroed.dn.dk","https://solroed.dn.dk/naturen-i-solroed/karlstrup-kalkgrav/"]],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen · im Portal ohne Beschreibung","flags":["unklar","ohneBeschr"]},
  {"nr":153,"name":"Brynshøj Put & Take","adr":"Tinghulevej 8, 4573 Højby","g":"seeland","km":219,"lat":55.90842,"lng":11.60166,"p":"a","gew":"2 Seen · 1,7 ha · bis 5 m tief","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","familienfreundlich","Kindersee"],"tel":"+45 7172 5657","links":[["brynshoej.dk","https://www.brynshoej.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":154,"name":"Simons Put and Take","adr":"Holmevej 41, 3670 Veksø","g":"seeland","km":229,"lat":55.74305,"lng":12.18151,"p":"a","gew":"3 Seen · 8,6 ha","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Kindersee","Stör / C&R"],"tel":"+45 2245 7578","links":[["simonsputandtake.dk","https://www.simonsputandtake.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":155,"name":"Hove Put and Take","adr":"Kalkgravsvej 22, 4000 Roskilde","g":"seeland","km":230,"lat":55.71182,"lng":12.24249,"p":"a","gew":"2 Seen · 5,0 ha","saison":"ganzjährig","hund":"an Leine","aus":["barrierefrei","WC","Putztisch","Stör / C&R","Kiosk/Shop","Übernachtung"],"tel":"+45 4020 3475","links":[["hovefiskepark.dk","https://hovefiskepark.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":156,"name":"Poppelsøen Put and Take","adr":"Baltorpvej 208, 2750 Ballerup","g":"seeland","km":235,"lat":55.73143,"lng":12.32637,"p":"a","gew":"2 Seen · 6.000 m² · bis 4 m tief","saison":"ganzjährig","hund":null,"aus":["familienfreundlich","WC","Putztisch","Kindersee","Stör / C&R","Kiosk/Shop","Leihgerät"],"tel":"+45 2750 1570","links":[["poppel.dk","https://poppel.dk/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":157,"name":"Solbjerggård Ørredfiskeri","adr":"Strølillevej 7, 3320 Skævinge","g":"seeland","km":239,"lat":55.89245,"lng":12.11553,"p":"s","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 4828 8515","links":[["solbjerggaard.dk","https://www.solbjerggaard.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":158,"name":"Drive In Put and Take","adr":"Nymøllevej 9, 3540 Lynge","g":"seeland","km":241,"lat":55.82098,"lng":12.3071,"p":"a","gew":"2 Seen · 8,0 ha","saison":null,"hund":"an Leine","aus":["WC"],"tel":"+45 2367 1267","links":[["nv-fiskepark.dk","https://nv-fiskepark.dk/drive-in-fiskepark/"]],"mail":null,"hinweis":null,"flags":[]},
  {"nr":159,"name":"Ladegårdssøen","adr":"Auderødvej 52, 3300 Frederiksværk","g":"seeland","km":242,"lat":55.97089,"lng":12.06195,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 4774 2141","links":[],"mail":null,"hinweis":"fehlt in der neuen Liste – Betrieb unklar, vorher anrufen · im Portal ohne Beschreibung","flags":["unklar","ohneBeschr"]},
  {"nr":160,"name":"Søllerød Fiskepark","adr":"Attemosevej, 2840 Holte","g":"seeland","km":250,"lat":55.81982,"lng":12.5139,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":null,"links":[["soelleroedfiskepark.dk","https://soelleroedfiskepark.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]},
  {"nr":161,"name":"Sportdres Put and Take Ørredsø","adr":"Vellensbyvejen, 3700 Rønne","g":"bornholm","km":343,"lat":55.09907,"lng":14.7858,"p":"s","gew":"2 Seen · 1,5 ha · bis 5 m tief","saison":null,"hund":"an Leine","aus":["Putztisch","Stör / C&R"],"tel":"+45 5691 0370","links":[],"mail":"bornholm@sportdres.dk","hinweis":null,"flags":[]},
  {"nr":162,"name":"Stenbrudssøen Put & Take","adr":"Stenbrudsvej 55, 3730 Nexø","g":"bornholm","km":366,"lat":55.07529,"lng":15.14301,"p":"a","gew":null,"saison":null,"hund":null,"aus":[],"tel":"+45 5178 1149","links":[["aedelfisken.dk","https://www.aedelfisken.dk/"]],"mail":null,"hinweis":"im Portal ohne Beschreibung","flags":["ohneBeschr"]}
];
