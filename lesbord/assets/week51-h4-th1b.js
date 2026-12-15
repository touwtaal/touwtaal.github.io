const palette = {
  lavender: '#eee8fa', green: '#e8f1e9', pink: '#f8e6e9',
  beige: '#fff1d9', white: '#ffffff', background: '#edf0f7'
};
const block = (type, title, x, y, w, h, data, color = palette.white) =>
  ({ type, title, x, y, w, h, data, color });
const txt = (title, text, x, y, w, h, color) =>
  block('text', title, x, y, w, h, { text }, color);
const timer = (title, minutes, x = 935, y = 44, w = 460, h = 315) =>
  block('timer', title, x, y, w, h, { seconds: minutes * 60, remaining: minutes * 60, endAt: null, finished: false }, palette.lavender);
const route = (title, text, x, y, w, h) =>
  block('timetable', title, x, y, w, h, { text, active: 0 }, palette.white);
const goals = (text, x, y, w, h) =>
  block('goals', 'Leerdoelen', x, y, w, h, { text }, palette.green);
const list = (title, text, x, y, w, h) =>
  block('checklist', title, x, y, w, h, { text, checked: [] }, palette.green);
const page = (id, name, widgets) => ({
  id, name, background: palette.background,
  widgets: widgets.map((widget, i) => ({ ...widget, id: id + '-' + i }))
});
const deck = (id, folder, name, screens) => ({ id, folder, name, classId: '', screens });
const h4Folder = '4H · Week 51 (2026)';
const thFolder = 'TH1B · Week 51 (2026)';

const h4 = [
  deck('h4-w51-2026-presentaties', h4Folder, 'Les 1 · Presentaties & uiteenzetting · 40 min', [
    page('h4-w51-presentaties', 'Presentaties stedentrip · 40 min', [
      txt('Presentaties stedentrip', 'Iedereen luistert actief en respectvol.\nBen je aan de beurt? Zet je presentatie klaar.\nDonderdag: digitale schrijftoets uiteenzetting.', 44, 44, 870, 315, palette.pink),
      timer('Presentaties · 40 minuten', 40),
      txt('Doel & publiek [20, 23, 24, 39]', 'Uiteenzetten = uitleg geven.\nFeitelijk en objectief.\nGeen eigen mening.\nStem inhoud en taal af op je publiek.', 44, 380, 435, 386, palette.beige),
      txt('Opbouw [5, 17, 39, 55]', 'Schrijfplan + structuur [8–13]\nInleiding: aandacht + hoofdvraag\nMidden: kernzin + uitleg + voorbeeld\nSlot: samenvatting', 499, 380, 435, 386, palette.green),
      txt('Bronnen & taal [66, 56, 61, 62]', 'Gebruik de drie gegeven bronnen.\nVerwijs in de tekst (APA).\nMaak een bronnenlijst.\nControleer taal en alinea’s.', 954, 380, 441, 386, palette.lavender)
    ]),
    page('h4-w51-theorie', 'Naslag · tekststructuren & theorie', [
      txt('Tekststructuren [8–13]', 'Voordelen-en-nadelenstructuur [8]\nVroeger-en-nu / vroeger-nu-toekomststructuur [9]\nProbleem-en-oplossingstructuur [10]\nVerschijnsel-en-verklaringstructuur [11]\nBewering-en-argumentstructuur [12]\nVerschijnsel-en-besprekingstructuur [13]', 44, 44, 685, 450, palette.lavender),
      txt('Schrijfplan en alinea’s', '[5] Onderwerp, deelonderwerp en hoofdgedachte\n[17] Alineaverbanden en signaalwoorden\n[55] Schrijfplan\n[39] Uiteenzetting\nEén deelonderwerp per alinea.', 749, 44, 646, 450, palette.green),
      txt('Overige theorie achter in Op niveau', '[20] Schrijfdoel, tekstsoort, tekstvorm · [23–24] Publiek\n[56–57] Vormgeving en beeld · [66] Bronnen\n[61–62] Feedback en herschrijven · [37–38] Nieuwsbericht en verslag (onderscheid)', 44, 514, 1351, 252, palette.beige)
    ]),
    page('h4-w51-apa', 'Naslag · APA & kwaliteitscheck', [
      txt('APA: verwijzen in je tekst [66]', 'Parafraseer in eigen woorden: (Jansen, 2025).\nOf: Jansen (2025) legt uit dat …\nLetterlijk citeren: “…” (Jansen, 2025, p. 12).\nGeen paginanummer? Gebruik bij een letterlijk citaat een andere vindplaats, indien beschikbaar.', 44, 44, 735, 347, palette.lavender),
      txt('Bronnenlijst (APA)', 'Achternaam, A. (jaar, dag maand). Titel van webpagina. Naam website. URL\nGeen datum? Gebruik z.d.\nAlfabetische volgorde; elke gebruikte bron opnemen. Bij een organisatie als auteur gebruik je de organisatienaam.', 44, 411, 735, 355, palette.beige),
      txt('Waarop wordt gelet?', 'Voorbereiding: volledig schrijfplan en bronnen.\nInhoud: juiste, relevante informatie.\nStructuur: titel, inleiding, midden, slot; signaalwoorden.\nPubliek: stijl, toon en voorkennis.\nWoordenschat: afwisseling.\nTaal: spelling, zinsbouw, leestekens en verzorgde alinea’s.', 799, 44, 596, 722, palette.green)
    ]),
  ]),
  deck('h4-w51-2026-schrijftoets', h4Folder, 'Donderdag 17 dec · Digitale schrijftoets · 80 min', [
    page('h4-w51-schrijftoets', 'Schrijftoets uiteenzetting · 80 min', [
      txt('Digitale schrijftoets', 'Je werkt individueel en in stilte.\nOpen de toetsopdracht zodra de docent dit aangeeft.\nVolg de opdracht: onderwerp, publiek, lengte en instructies.\nGebruik alleen de toegestane bronnen en hulpmiddelen.', 44, 44, 870, 340, palette.white),
      timer('Toetstijd · 80 minuten', 80),
      txt('Aanpak', '1. Lees de opdracht en de drie bronnen.\n2. Selecteer informatie en maak je schrijfplan.\n3. Schrijf je uiteenzetting en vermeld de bronnen.\n4. Controleer en verbeter je tekst.\n5. Lever in volgens de instructies.', 44, 404, 870, 362, palette.beige),
      txt('Tijdens de toets', 'Zelfstandig werken.\nVraag bij een technisch probleem de docent om hulp.\nKlaar? Controleer je werk voor je inlevert.', 935, 380, 460, 386, palette.green)
    ])
  ])
];

const th1b = [
  deck('th1b-w51-2026-les1', thFolder, 'Les 1 · H1 & toetsstof · 40 min', [
    page('th1b-w51-dagopening', 'Dagopening · 10 min', [
      txt('Goedemorgen TH1B', 'Pak je spullen.\nGa op je vaste plek zitten.\nLaptop in de tas.\nWe starten samen met de dagopening.', 44, 44, 870, 315, palette.pink),
      timer('Dagopening', 10),
      route('Vandaag · 40 minuten', '0–10 | Dagopening\n10–30 | H1: verhalen over mensen\n30–40 | Toetsstof H2 + H4 herhalen', 44, 380, 870, 386),
      txt('Donderdag 17 december', 'Leeskwartier\nToets taalverzorging\nNeem je leesboek mee.', 935, 380, 460, 386, palette.beige)
    ]),
    page('th1b-w51-h1', 'H1 · Verhalen over mensen · 20 min', [
      goals('Ik herken gevoelens van personages.\nIk beschrijf personages en hun rol in een verhaal.\nIk kan een verhaal duidelijk voorlezen.', 44, 44, 870, 315),
      timer('Aan de slag · 20 min', 20),
      block('instruction', 'Hoofdstuk 1 · opdracht 13 en 14', 44, 380, 870, 386,
        { text: 'Lees de tekst en maak opdracht 13 en 14. Bespreek de antwoorden wanneer de docent dit aangeeft.', with: 'Eerst individueel', time: '20 minuten', help: 'Herlees het verhaal; zoek naar aanwijzingen.', done: 'Controleer je antwoorden.' }, palette.white),
      txt('Denk aan', 'Wat voelt het personage?\nWaar merk je dat aan?\nWelke rol speelt die persoon?\nLees duidelijk voor.', 935, 380, 460, 386, palette.beige)
    ]),
    page('th1b-w51-toetsstof', 'Toetsstof H2 + H4 · 10 min', [
      txt('Grammatica & werkwoordspelling', '• Lidwoord, werkwoord, zelfstandig en bijvoeglijk naamwoord herkennen.\n• Persoonsvorm, onderwerp en werkwoordelijk gezegde herkennen en benoemen.\n• Werkwoorden vervoegen.\n• Persoonsvorm in de tegenwoordige tijd juist spellen.', 44, 44, 670, 485, palette.green),
      txt('Spelling & taalgebruik', '• Hoofdletters juist gebruiken.\n• Meervouden en verkleinwoorden maken.\n• Bijvoeglijk naamwoord juist spellen.\n• Woorden in lettergrepen verdelen en juist afbreken.\n• Formeel en informeel taalgebruik herkennen en passend toepassen.', 734, 44, 661, 485, palette.beige),
      txt('Hoe leer je voor donderdag?', 'Herhaal H2 én H4. Oefen de regels met nieuwe voorbeelden.\nWelke twee onderdelen moet jij nog oefenen?', 44, 549, 920, 217, palette.pink),
      timer('Herhalen · 10 min', 10, 984, 549, 411, 217)
    ])
  ]),
  deck('th1b-w51-2026-toets', thFolder, 'Donderdag 17 dec · Leeskwartier & toets · 80 min', [
    page('th1b-w51-lezen', 'Leeskwartier · 15 min', [
      txt('Stil lezen', 'Pak je leesboek.\nLees 15 minuten in stilte.\nJe laptop blijft in je tas.', 44, 44, 870, 315, palette.beige),
      timer('Leeskwartier', 15),
      route('Vandaag · 80 minuten', '0–15 | Stil lezen\n15–75 | Toets taalverzorging\n75–80 | Inleveren en afronden', 44, 380, 870, 386),
      txt('Na het leeskwartier', 'Leg je leesboek weg als de docent het zegt.\nZet je toetsspullen klaar.', 935, 380, 460, 386, palette.green)
    ]),
    page('th1b-w51-toetstijd', 'Toets taalverzorging H2 + H4 · 60 min', [
      txt('Toets taalverzorging H2 + H4', 'Je werkt individueel en in stilte.\nLees elke vraag goed.\nSchrijf duidelijk en controleer je antwoorden.\nBegin als de docent het aangeeft.\nKlaar? Volg de instructies van de docent.', 44, 44, 870, 722, palette.white),
      timer('Toetstijd · 60 minuten', 60),
      txt('Toetsafspraken', 'Geen overleg.\nGeen niet-toegestane hulpmiddelen.\nVragen? Steek je hand op.\nHoud het rustig voor anderen.', 935, 380, 460, 386, palette.beige)
    ]),
    page('th1b-w51-afronden', 'Inleveren & afronden · 5 min', [
      txt('Inleveren en opruimen', 'Lever je toets in volgens de instructies.\nRuim je spullen op.\nBlijf rustig op je plek totdat de docent afsluit.', 44, 44, 870, 722, palette.green),
      timer('Afronding', 5),
      txt('Fijne kerstvakantie!', 'Tot na de vakantie.', 935, 380, 460, 386, palette.pink)
    ])
  ])
];

const normalize = s => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const clone = v => JSON.parse(JSON.stringify(v));
export function installWeek51(state, group) {
  const isH4 = group === 'h4';
  const templates = isH4 ? h4 : th1b;
  const aliases = isH4 ? ['4h', 'h4', '4havo', 'havo4'] : ['th1b', '1thb', 'th1', '1th'];
  let classRoom;
  for (const alias of aliases) {
    classRoom = state.classes.find(c => normalize(c.name) === alias);
    if (classRoom) break;
  }
  if (!classRoom) {
    const prior = state.decks.find(d => aliases.some(a => normalize(d.name) === a || normalize(d.name).startsWith(a + 'taalverzorging')));
    classRoom = prior && state.classes.find(c => c.id === prior.classId);
  }
  if (!classRoom) {
    classRoom = { id: isH4 ? 'h4-week51-class' : 'th1b-week51-class', name: isH4 ? '4H' : 'TH1B', names: [] };
    state.classes.push(classRoom);
  }
  for (const template of templates) {
    if (state.decks.some(d => d.id === template.id)) continue;
    const added = clone(template);
    added.classId = classRoom.id;
    state.decks.push(added);
  }
  const first = state.decks.find(d => d.id === templates[0].id);
  state.activeDeck = first.id;
  state.activeScreen = first.screens[0].id;
}
