const folder = 'HV2C · Week 51 (2026)';
const lavender = '#eee8fa';
const green = '#e8f1e9';
const pink = '#f8e6e9';
const beige = '#fff1d9';
const background = '#edf0f7';

function screen(id, name, blocks) {
  return {
    id, name, background,
    widgets: blocks.map((block, index) => ({ id: id + '-' + index, ...block }))
  };
}
function widget(type, title, x, y, w, h, data, color = '#ffffff') {
  return { type, title, x, y, w, h, data, color };
}
function timer(minutes, x = 935, y = 44, w = 460, h = 315, title = 'Tijd') {
  return widget('timer', title, x, y, w, h, { seconds: minutes * 60 }, lavender);
}
function text(title, body, x, y, w, h, color) {
  return widget('text', title, x, y, w, h, { text: body }, color);
}
function goals(body, x, y, w, h) {
  return widget('goals', 'Leerdoelen', x, y, w, h, { text: body }, green);
}
function checklist(title, body, x, y, w, h) {
  return widget('checklist', title, x, y, w, h, { text: body, checked: [] }, green);
}
function route(body) {
  return widget('timetable', 'Vandaag · 80 minuten', 44, 44, 505, 722,
    { text: body, active: 0 });
}
function instruction(title, body, withWhom, duration, help, done, x = 44, y = 44, w = 850, h = 722) {
  return widget('instruction', title, x, y, w, h,
    { text: body, with: withWhom, time: duration, help, done });
}
function seating(id) {
  return screen(id, 'Plattegrond · binnenkomst', [
    widget('seating', 'HV2C · plattegrond', 44, 44, 1352, 722,
      { rows: 3, cols: 9, names: '', phones: false, teacher: 'links', seats: [] })
  ]);
}
function exit(body, x = 44, y = 44, w = 850, h = 722) {
  return widget('exit', 'Exit-ticket · individueel', x, y, w, h, { text: body, mode: 'Schrijf op papier of gebruik de lescode.' }, lavender);
}
const objectives = [
  'Ik kan kort en duidelijk vertellen waar onze pitch over gaat.',
  'Ik kan een pitch opbouwen met een begin, midden en einde.',
  'Ik kan een idee overtuigend presenteren.',
  'Ik kan onze boodschap ondersteunen met drie voordelen/argumenten.'
].join('\n');
const criteria = 'Binnenkomer + probleem\nOplossing\nDrie voordelen\nConclusie + uitsmijter\nAfbeelding/poster\nBeide sprekers';
const prep = {
  id: 'hv2-w51-2026-prep', folder, name: 'Les 1 · Pitch voorbereiden en oefenen',
  classId: '',
  screens: [
    seating('hv2-w51-prep-seating'),
    screen('hv2-w51-prep-start', 'Start · 15 min stillezen', [
      route('0–15 | Stillezen\n15–25 | Pitch ontdekken\n25–35 | Uitvinding kiezen\n35–55 | Spreekplan en afbeelding\n55–70 | Oefenen met feedback\n70–78 | Verbeteren\n78–80 | Exit-ticket'),
      text('Welkom HV2C', 'Pak je leesboek en lees 15 minuten in stilte.\nVandaag bereiden jullie een pitch voor.', 570, 44, 345, 315, pink),
      timer(15, 935, 44, 460, 315, 'Stillezen'),
      goals(objectives, 570, 380, 825, 386)
    ]),
    screen('hv2-w51-prep-model', 'Wat maakt een pitch overtuigend? · 10 min', [
      text('Voorbeeldpitch · de slimme roostersleutel', 'Wie heeft er weleens voor een verkeerd lokaal gestaan?\nOnze sleutel toont je volgende lokaal en trilt bij wijzigingen.\nJe bespaart zoektijd, mist geen lokaalwijziging en hoeft je telefoon niet te pakken.\nDus: minder zoeken, sneller beginnen. Wie wil hem testen?', 44, 44, 850, 430),
      text('Luistervraag', 'Welk voordeel overtuigt jou het meest? Waarom?\nNoem ook de binnenkomer en uitsmijter.', 44, 495, 850, 271, pink),
      timer(10, 935, 44, 460, 315),
      text('Opbouw van 2 minuten', 'Begin · 30 sec\nBinnenkomer + probleem\nMidden · 60 sec\nOplossing + 3 voordelen\nSlot · 30 sec\nConclusie + uitsmijter', 935, 380, 460, 386, green)
    ]),
    screen('hv2-w51-prep-idea', 'Een uitvinding bedenken · 10 min', [
      instruction('Bedenk jullie uitvinding', 'Kies een probleem uit het dagelijks leven.\nBedenk een nieuwe technologische oplossing.\nWie heeft er last van? Hoe werkt de uitvinding?\nNoteer drie verschillende voordelen.', 'In je pitchduo', '10 minuten', 'Denk aan school, sport, thuis of onderweg.', 'Bedenk een pakkende naam.'),
      timer(10),
      text('Voorbeelden van problemen', 'Je vergeet vaak iets.\nJe bent snel afgeleid.\nJe strandt in de regen.\nJe verspilt tijd of energie.', 935, 380, 460, 386, beige)
    ]),
    screen('hv2-w51-prep-plan', 'Spreekplan en afbeelding · 20 min', [
      instruction('Bereid de pitch voor', 'Vul het spreekplan in met trefwoorden.\nMaak een poster of één duidelijke afbeelding van de uitvinding.\nVerdeel de tekst eerlijk. Spreek af wie opent, wie uitlegt en wie afsluit.', 'In je pitchduo', '20 minuten', 'Gebruik het schema begin – midden – slot.', 'Controleer alle punten rechts.'),
      timer(20),
      checklist('Controleer jullie inhoud', criteria, 935, 380, 460, 386)
    ]),
    screen('hv2-w51-prep-practice', 'Oefen en geef feedback · 15 min', [
      instruction('Oefen met een ander duo', 'Ronde 1: duo A pitcht 2 minuten. Duo B geeft 1 minuut feedback.\nRonde 2: wissel.\nOefen daarna allebei opnieuw met de feedback.', 'Twee pitchduo’s', '15 minuten', 'Gebruik de feedbackvragen rechts. Spreek uit trefwoorden.', 'Verdeel de spreektijd zo gelijk mogelijk.'),
      timer(15),
      text('Feedback in 1 minuut', 'Welk probleem lossen ze op?\nWelk argument overtuigt jou?\nWelke presentatie-tip heb je?\nGeef één top en één tip.', 935, 380, 460, 386, pink)
    ]),
    screen('hv2-w51-prep-improve', 'Laatste oefenronde · 8 min', [
      instruction('Maak het af', 'Verwerk de feedback.\nOefen nog één volledige pitch van 2 minuten met jullie afbeelding.\nCheck de taakverdeling en zorg dat beide sprekers klaar zijn.', 'In je pitchduo', '8 minuten', 'Gebruik het spreekplan en de timer.', 'Oefen de binnenkomer en uitsmijter nog een keer.'),
      timer(8),
      timer(2, 935, 380, 460, 386, 'Pitchtimer · reset voor elke oefening')
    ]),
    screen('hv2-w51-prep-exit', 'Afronding · 2 min', [
      exit('Welk probleem lost jullie uitvinding op?\nWat is jullie sterkste argument?\nWat moet je vóór de volgende les nog oefenen?'),
      timer(2),
      text('Volgende les', 'Neem je spreekplan en afbeelding/poster mee.\nJullie pitchen samen 2 minuten.\nHet telt 1× mee.', 935, 380, 460, 386, beige)
    ])
  ]
};
const assessed = {
  id: 'hv2-w51-2026-pitches', folder, name: 'Les 2 · Pitches geven (beoordeling)',
  classId: '',
  screens: [
    seating('hv2-w51-pitches-seating'),
    screen('hv2-w51-pitches-start', 'Welkom · 5 min', [
      route('0–5 | Klaarzetten\n5–10 | Criteria en luistertaak\n10–65 | Pitches en wissels\n65–75 | Buffer / terugblik\n75–80 | Exit-ticket'),
      text('Vandaag is de pitchdag', 'Neem je vaste plek in. Leg je spreekplan en afbeelding klaar.', 570, 44, 345, 315, pink),
      timer(5, 935, 44, 460, 315, 'Klaarzetten'),
      goals(objectives, 570, 380, 825, 386)
    ]),
    screen('hv2-w51-pitches-criteria', 'Beoordeling en luistertaak · 5 min', [
      text('Waar word je op beoordeeld?', 'VORM · 15 punten\n2 minuten, binnenkomer, drie voordelen, uitsmijter, afbeelding\n\nINHOUD · 15 punten\nProbleem, belangrijkste informatie, conclusie, overtuiging, publiek\n\nPRESENTEREN · 15 punten\nEigen woorden, houding, contact, verstaanbaarheid, enthousiasme\n\n0–3 per criterium · totaal 45 punten\nCijfer = punten ÷ 45 × 9 + 1', 44, 44, 850, 722),
      timer(5),
      text('Publiek', 'Luister stil en aandachtig.\nNoteer per pitch: uitvinding + beste argument.\nGeef applaus na afloop.\nBeide sprekers zijn aan het woord.', 935, 380, 460, 386, green)
    ]),
    screen('hv2-w51-pitches-live', 'Pitches · 55 min', [
      instruction('Aan de beurt', 'De docent roept het volgende tweetal op.\nTijdens de pitch: kijk naar het duo, luister en noteer hun overtuigendste argument.\nNa afloop: applaus. Wacht rustig op de volgende pitch.', 'Duo presenteert · rest luistert', '2 minuten per pitch', 'Spreek uit trefwoorden en laat de afbeelding zien.', 'Het volgende duo staat klaar.'),
      timer(2, 935, 44, 460, 340, 'Pitch · reset per duo'),
      text('Volgorde en tijd', '1 pitchronde = 5 minuten\n2 min presenteren\n1 min korte vraag\n2 min beoordeling / wissel\nMax. 11 rondes.\nBij een oneven aantal: één drietal.', 935, 405, 460, 361, beige)
    ]),
    screen('hv2-w51-pitches-buffer', 'Buffer en terugblik · 10 min', [
      instruction('Rond de pitchrondes af', 'Zo nodig geeft het laatste duo zijn pitch.\nDaarna: bespreek met je buur welke uitvinding jou het meest overtuigde en waarom.', 'Eerst klassikaal, daarna in duo’s', '10 minuten', 'Gebruik je aantekeningen van de pitches.', 'Schrijf één advies voor een toekomstige pitch.'),
      timer(10),
      widget('random', 'Wie deelt een argument?', 935, 380, 460, 386,
        { names: '', used: [], result: 'Wie is aan de beurt?', repeat: false }, pink)
    ]),
    screen('hv2-w51-pitches-exit', 'Afsluiting · 5 min', [
      exit('Welke uitvinding heeft jou het meest overtuigd? Waarom?\nWat ging goed in je eigen pitch?\nWat wil je volgende keer verbeteren?'),
      timer(5),
      text('Goed gedaan!', 'Lever je spreekplan in als de docent daarom vraagt.\nDenk aan boekverslag 2 volgens de studiewijzer.\nFijne kerstvakantie!', 935, 380, 460, 386, pink)
    ])
  ]
};

const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
const copy = value => JSON.parse(JSON.stringify(value));

// Copy the existing HV2 classroom-rules screen inside the authenticated lesson state.
export function copyHv2Opening(state) {
  const original = state.decks.find(deck => normalize(deck.name) === 'hv2');
  if (!original) return 0;

  const hasRulesAndPlan = page => !!page &&
    page.widgets.some(widget => widget.type === 'image' && widget.data?.url) &&
    page.widgets.some(widget => normalize(widget.title + ' ' + (widget.data?.text || '')).includes('omgoedsamentekunnenleren'));
  const namedMatches = original.screens.filter(page => page.name === 'Nieuw scherm (kopie)' && hasRulesAndPlan(page));
  const source = hasRulesAndPlan(original.screens[1]) ? original.screens[1]
    : namedMatches.length === 1 ? namedMatches[0] : null;
  if (!source) return 0;

  const destinations = [
    { deckId: prep.id, placeholderId: 'hv2-w51-prep-seating' },
    { deckId: assessed.id, placeholderId: 'hv2-w51-pitches-seating' }
  ];
  let count = 0;
  for (const { deckId, placeholderId } of destinations) {
    const deck = state.decks.find(item => item.id === deckId);
    if (!deck) continue;
    const copyId = placeholderId + '-mentor-copy';
    if (deck.screens.some(page => page.id === copyId)) continue;

    const opening = copy(source);
    opening.id = copyId;
    opening.name = 'Klassenafspraken en plattegrond';
    opening.widgets.forEach((widget, index) => {
      widget.id = copyId + '-' + index;
    });
    const placeholderIndex = deck.screens.findIndex(page => page.id === placeholderId);
    if (placeholderIndex >= 0) {
      deck.screens.splice(placeholderIndex, 1, opening);
    } else {
      deck.screens.unshift(opening);
    }
    if (state.activeDeck === deckId && state.activeScreen === placeholderId) {
      state.activeScreen = copyId;
    }
    count++;
  }
  return count;
}

export function installPitchWeek(state, privatePlan) {
  let classRoom = state.classes.find(item => normalize(item.name) === 'hv2c')
    || state.classes.find(item => normalize(item.name) === 'hv2');
  if (!classRoom) {
    classRoom = { id: 'hv2c-week51-class', name: 'HV2C', names: [] };
    state.classes.push(classRoom);
  }
  if (privatePlan && classRoom.names.length === 0) {
    classRoom.names = [...privatePlan.names];
  }
  for (const template of [prep, assessed]) {
    let deck = state.decks.find(item => item.id === template.id);
    if (!deck) {
      deck = copy(template);
      deck.classId = classRoom.id;
      state.decks.push(deck);
    }
    if (privatePlan) {
      deck.classId = classRoom.id;
      for (const page of deck.screens) {
        const seatWidget = page.widgets.find(item => item.type === 'seating');
        if (!seatWidget) continue;
        const roster = classRoom.names;
        const seats = privatePlan.seats.map(name => {
          const index = roster.findIndex(item => normalize(item) === normalize(name));
          return name && index >= 0 ? { name: roster[index], phone: index + 1 } : { name: '', phone: '' };
        });
        roster.forEach((name, index) => {
          if (seats.some(seat => seat.name === name)) return;
          const empty = seats.findIndex(seat => !seat.name);
          if (empty >= 0) seats[empty] = { name, phone: index + 1 };
          else seats.push({ name, phone: index + 1 });
        });
        seatWidget.data = {
          ...seatWidget.data, rows: Math.max(3, Math.ceil(seats.length / 9)),
          cols: 9, seats, phones: false, names: ''
        };
      }
    }
  }
  copyHv2Opening(state);
  state.activeDeck = prep.id;
  state.activeScreen = state.decks.find(item => item.id === prep.id).screens[0].id;
}

export function validPitchPlan(data) {
  return data?.kind === 'touwtaal-hv2-week51'
    && Array.isArray(data.names) && data.names.length > 0
    && data.names.every(name => typeof name === 'string' && name.trim())
    && Array.isArray(data.seats) && data.seats.length === 27
    && data.seats.every(name => typeof name === 'string')
    && data.seats.filter(Boolean).length === data.names.length
    && new Set(data.names).size === data.names.length
    && new Set(data.seats.filter(Boolean)).size === data.names.length
    && data.seats.filter(Boolean).every(name => data.names.includes(name));
}
