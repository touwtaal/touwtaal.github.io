const targets = [
  { id: 'th1b-w51-2026-les1', room: '107', day: 'Woensdag' },
  { id: 'th1b-w51-2026-toets', room: '124', day: 'Donderdag' },
];
const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
const clone = value => JSON.parse(JSON.stringify(value));
const containsRoom = (value, room) => new RegExp('(^|[^0-9])' + room + '($|[^0-9])').test(String(value || ''));
const className = value => /^(?:th1b|1thb|1bth|1t[h]?b|th1btaalverzorging)/.test(norm(value));
const isPlan = page => Array.isArray(page?.widgets) && page.widgets.some(w =>
  w.type === 'seating' || (w.type === 'image' && (w.data?.url || w.data?.src || w.data?.image))
);
const planLabel = value => /plattegrond|zitplan|seating|lokaal|room/i.test(String(value || ''));
function roomScore(page, room) {
  if (!isPlan(page)) return 0;
  const other = room === '107' ? '124' : '107';
  const singleRoom = value => containsRoom(value, room) && !containsRoom(value, other);
  const title = page.name || '';
  if (singleRoom(title)) return planLabel(title) ? 110 : 90;
  for (const w of page.widgets) {
    if ((w.type === 'seating' || w.type === 'image') && singleRoom(w.title)) return planLabel(w.title) ? 105 : 85;
  }
  for (const w of page.widgets) {
    const label = [w.title, w.data?.text, w.data?.caption, w.data?.alt, w.data?.filename].filter(Boolean).join(' ');
    if (singleRoom(label) && planLabel(label)) return 75;
  }
  return 0;
}
function chooseSource(state, destination, room) {
  const sources = [];
  for (const d of state.decks) {
    if (targets.some(t => t.id === d.id)) continue;
    const label = [d.name, d.folder].filter(Boolean);
    const sameClass = destination.classId && destination.classId === d.classId;
    const matchingClass = className(state.classes?.find(c => c.id === d.classId)?.name);
    const explicitClass = label.some(className);
    if (!sameClass && !matchingClass && !explicitClass) continue;
    // The existing TH1B Taalverzorging 2 lesson is the preferred source.
    const preferred = norm(d.name) === 'th1btaalverzorging2';
    for (const p of d.screens || []) {
      const match = roomScore(p, room);
      if (match) sources.push({ page: p, score: match + (preferred ? 8 : 0) + (sameClass ? 4 : 0) + (explicitClass ? 2 : 0) });
    }
  }
  sources.sort((a,b) => b.score - a.score);
  if (!sources.length) return null;
  const best = sources.filter(item => item.score === sources[0].score);
  // Identical copies are safe, but do not guess between genuinely different plans.
  const signature = p => JSON.stringify([p.background, p.widgets.map(({id,...widget})=>widget)]);
  if (best.some(item => signature(item.page) !== signature(best[0].page))) return null;
  return best[0].page;
}
export function copyTh1bPlans(state) {
  const result = { copied: 0, missing: [], present: 0 };
  if (!state || !Array.isArray(state.decks)) return result;
  for (const target of targets) {
    const destination = state.decks.find(d => d.id === target.id);
    if (!destination || !Array.isArray(destination.screens) || !destination.screens.length) continue;
    result.present++;
    const copyId = target.id + '-plattegrond-' + target.room;
    if (destination.screens.some(p => p.id === copyId)) continue;
    // Respect an existing manually copied plan for this room instead of duplicating it.
    const existing = destination.screens.findIndex(p => roomScore(p, target.room) > 0);
    if (existing === 0) continue;
    const originalFirstId = destination.screens[0].id;
    const selectOpening = state.activeDeck === destination.id && state.activeScreen === originalFirstId;
    if (existing > 0) {
      const [opening] = destination.screens.splice(existing, 1);
      destination.screens.unshift(opening);
      if (selectOpening) state.activeScreen = opening.id;
      result.copied++;
      continue;
    }
    const source = chooseSource(state, destination, target.room);
    if (!source) {
      result.missing.push(target.room);
      continue;
    }
    const opening = clone(source);
    opening.id = copyId;
    opening.name = 'Plattegrond ' + target.room;
    opening.widgets.forEach((widget, index) => { widget.id = copyId + '-' + index; });
    destination.screens.unshift(opening);
    if (selectOpening) state.activeScreen = copyId;
    result.copied++;
  }
  return result;
}
