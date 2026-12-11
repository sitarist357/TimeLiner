// Pure integrity checks over a loaded dataset. Used by scripts/verify-data.ts and tests.
import type { Continuity, Place, Platform, Studio, StoryEvent, Tag, Title, Universe, WorldMap } from './schema.ts';

export interface Dataset {
  universes: Universe[];
  continuities: Continuity[];
  titles: Title[];
  tags: Record<string, Tag[]>; // per universe
  studios: Studio[];
  platforms: Platform[];
  aliases: Record<string, Record<string, string[]>>; // per universe
  maps?: WorldMap[]; // optional data/<universe>/maps.json, all universes
  events?: StoryEvent[]; // optional data/<universe>/events.json, all universes
  places?: Record<string, Place[]>; // optional data/<universe>/places.json, per universe
}

export interface Issue {
  level: 'error' | 'warn';
  code: string;
  where: string;
  message: string;
}

export function checkIntegrity(ds: Dataset, today: string): Issue[] {
  const issues: Issue[] = [];
  const err = (code: string, where: string, message: string) => issues.push({ level: 'error', code, where, message });
  const warn = (code: string, where: string, message: string) => issues.push({ level: 'warn', code, where, message });

  const dupes = <T>(items: T[], key: (t: T) => string, code: string, what: string) => {
    const seen = new Set<string>();
    for (const it of items) {
      const k = key(it);
      if (seen.has(k)) err(code, k, `duplicate ${what} id`);
      seen.add(k);
    }
  };
  dupes(ds.universes, (u) => u.id, 'dup-universe', 'universe');
  dupes(ds.continuities, (c) => c.id, 'dup-continuity', 'continuity');
  dupes(ds.titles, (t) => t.id, 'dup-title', 'title');
  dupes(ds.studios, (s) => s.id, 'dup-studio', 'studio');
  dupes(ds.platforms, (p) => p.id, 'dup-platform', 'platform');
  const allUnits = ds.titles.flatMap((t) => t.units.map((u) => ({ t, u })));
  dupes(allUnits, (x) => x.u.id, 'dup-unit', 'unit');
  // duplicate titles by name within a continuity (likely accidental double entry)
  dupes(ds.titles, (t) => `${t.continuity}::${t.title.toLowerCase()}::${t.type}`, 'dup-title-name', 'title name+type in continuity');

  const universes = new Map(ds.universes.map((u) => [u.id, u]));
  const conts = new Map(ds.continuities.map((c) => [c.id, c]));
  const titles = new Map(ds.titles.map((t) => [t.id, t]));
  const units = new Map(allUnits.map((x) => [x.u.id, x]));
  const studios = new Map(ds.studios.map((s) => [s.id, s]));
  const platforms = new Set(ds.platforms.map((p) => p.id));

  // Registry labels reach the UI: a label equal to its id is an unfinished entry (e.g. "fuji-tv").
  for (const x of [...ds.platforms, ...ds.studios]) if (x.label === x.id) err('registry-label', x.id, 'label is the raw id; give it a display name');

  for (const u of ds.universes) {
    const c = conts.get(u.default_continuity);
    if (!c || c.universe !== u.id) err('ref-default-continuity', u.id, `default_continuity "${u.default_continuity}" missing or not in universe`);
    const schemeIds = new Set(u.grouping_schemes.map((g) => g.id));
    for (const g of u.grouping_schemes) {
      if (g.parent_scheme && !schemeIds.has(g.parent_scheme)) err('ref-scheme', `${u.id}/${g.id}`, `parent_scheme "${g.parent_scheme}" unknown`);
      const parentVals = new Set(u.grouping_schemes.find((x) => x.id === g.parent_scheme)?.values.map((v) => v.id) ?? []);
      for (const v of g.values) if (v.parent && !parentVals.has(v.parent)) err('ref-scheme-value', `${u.id}/${g.id}/${v.id}`, `parent "${v.parent}" not in parent scheme`);
    }
    if (!ds.continuities.some((c) => c.universe === u.id)) warn('empty-universe', u.id, 'universe has no continuities');
  }

  for (const c of ds.continuities) {
    const u = universes.get(c.universe);
    if (!u) { err('ref-universe', c.id, `universe "${c.universe}" missing`); continue; }
    for (const s of c.grouping_schemes) if (!u.grouping_schemes.some((g) => g.id === s)) err('ref-scheme', c.id, `grouping scheme "${s}" not declared on universe`);
    const bids = new Set(c.branches.map((b) => b.id));
    if (c.branches.filter((b) => b.is_main).length !== 1) err('branch-main', c.id, 'exactly one branch must have is_main');
    // markers carry meaning by shape (never colour alone): the main branch's shape is unique to it, and the
    // triangle is reserved for the adjacent tier. Non-main branches may share a shape when they form one
    // category (e.g. MCU realities "outside the Sacred Timeline at a set timeframe"); the legend groups them.
    const main = c.branches.find((b) => b.is_main);
    for (const b of c.branches) {
      if (b.marker === 'triangle') err('marker-reserved', `${c.id}/${b.id}`, 'triangle is reserved for the adjacent tier');
      if (main && b !== main && b.marker === main.marker) err('marker-duplicate', `${c.id}/${b.id}`, `same marker "${b.marker}" as the main branch ${main.id}`);
    }
    for (const b of c.branches) {
      if (b.parent && !bids.has(b.parent)) err('ref-branch-parent', `${c.id}/${b.id}`, `parent "${b.parent}" missing`);
      if (b.merges_into && !bids.has(b.merges_into.branch)) err('ref-branch-merge', `${c.id}/${b.id}`, `merges_into "${b.merges_into.branch}" missing`);
    }
    for (const a of c.alt_orders) {
      const seen = new Set<string>();
      for (const id of a.unit_ids) {
        const x = units.get(id);
        if (!x) err('ref-alt-order', `${c.id}/${a.id}`, `unit "${id}" missing`);
        else if (x.t.continuity !== c.id) err('alt-order-cross-continuity', `${c.id}/${a.id}`, `unit "${id}" belongs to ${x.t.continuity}`);
        if (seen.has(id)) err('dup-alt-order', `${c.id}/${a.id}`, `unit "${id}" listed twice`);
        seen.add(id);
      }
      for (const id of a.optional_unit_ids) if (!seen.has(id)) err('alt-order-optional', `${c.id}/${a.id}`, `optional unit "${id}" is not in unit_ids`);
    }
    // order_index unique per continuity
    const idx = new Map<number, string>();
    if (c.calendar.kind === 'ordered-only' && c.calendar.headings) {
      const scheme = c.calendar.headings;
      if (!universes.get(c.universe)?.grouping_schemes.some((s) => s.id === scheme)) err('calendar-headings', c.id, `headings scheme "${scheme}" not in universe ${c.universe}`);
      else if (!c.grouping_schemes.includes(scheme)) warn('calendar-headings', c.id, `headings scheme "${scheme}" not listed in the continuity's grouping_schemes`);
    }
    for (const x of allUnits.filter((x) => x.t.continuity === c.id)) {
      const oi = x.u.in_universe.order_index;
      if (idx.has(oi)) err('dup-order-index', x.u.id, `order_index ${oi} also used by ${idx.get(oi)}`);
      idx.set(oi, x.u.id);
    }
  }

  for (const t of ds.titles) {
    const where = t.id;
    const u = universes.get(t.universe);
    const c = conts.get(t.continuity);
    if (!u) err('ref-universe', where, `universe "${t.universe}" missing`);
    if (!c) { err('ref-continuity', where, `continuity "${t.continuity}" missing`); continue; }
    if (c.universe !== t.universe) err('continuity-universe-mismatch', where, `continuity ${c.id} belongs to ${c.universe}`);
    if (!studios.has(t.studio_brand)) err('ref-studio', where, `studio "${t.studio_brand}" not in registry`);
    for (const id of [...(t.label ? [t.label] : []), ...t.also_labels]) {
      const l = studios.get(id);
      if (!l) err('ref-label', where, `label "${id}" not in registry`);
      else if (l.kind !== 'label' && l.kind !== 'imprint') warn('label-kind', where, `label "${id}" is a ${l.kind}`);
    }
    if (t.label && t.also_labels.includes(t.label)) err('label-duplicate', where, `label "${t.label}" repeated in also_labels`);
    if (!t.label && t.also_labels.length) err('label-main-missing', where, 'also_labels without a main label');
    if (!platforms.has(t.platform_or_network)) err('ref-platform', where, `platform "${t.platform_or_network}" not in registry`);
    const tags = new Map((ds.tags[t.universe] ?? []).map((x) => [x.id, x]));
    for (const ch of t.characters) { const g = tags.get(ch); if (!g) err('ref-character', where, `character "${ch}" unknown`); else if (g.kind !== 'character') err('tag-kind', where, `"${ch}" is a ${g.kind}, not a character`); }
    for (const f of t.franchises) { const g = tags.get(f); if (!g) err('ref-franchise', where, `franchise "${f}" unknown`); else if (g.kind === 'character') err('tag-kind', where, `"${f}" is a character, not a franchise/team`); }
    for (const l of t.links) if (!titles.has(l.to)) err('ref-link', where, `link to unknown title "${l.to}"`);
    if (t.type === 'crossover-event') {
      if (!t.constituents.length) err('crossover-empty', where, 'crossover-event without constituents');
      for (const ref of t.constituents) {
        const [uid, ep] = ref.split('#e');
        const x = units.get(uid!);
        if (!x) err('ref-constituent', where, `constituent unit "${uid}" missing`);
        else if (x.t.continuity !== t.continuity) err('constituent-continuity', where, `constituent "${uid}" is in ${x.t.continuity}, event is in ${t.continuity}`);
        else if (ep && x.u.episode_count && Number(ep) > x.u.episode_count) err('constituent-episode', where, `episode ${ep} exceeds ${uid} episode_count ${x.u.episode_count}`);
      }
    } else if (t.constituents.length) warn('constituents-non-event', where, 'constituents on a non-crossover title');
    if (t.units.length && t.status !== 'released' && t.units.some((x) => x.status === 'released')) warn('status-rollup', where, 'title status not released but a unit is');

    for (const unit of t.units) {
      const w = unit.id;
      const branch = c.branches.find((b) => b.id === unit.timeline_branch);
      if (!branch) { err('ref-branch', w, `branch "${unit.timeline_branch}" not in ${c.id}`); continue; }
      const iu = unit.in_universe;
      if (Number.isNaN(iu.order_index)) err('order-index', w, 'order_index missing');
      if (c.calendar.kind === 'ordered-only' && iu.start) err('calendar', w, 'ordered-only continuity cannot have calendar dates');
      if (!branch.placeable && iu.start) err('non-placeable-dated', w, `branch ${branch.id} is non-placeable but unit has a date`);
      if ((iu.start === null) !== (iu.end === null)) err('iu-start-end', w, 'start and end must both be set or both null');
      if (iu.start === null && iu.precision !== 'relative') err('iu-precision', w, 'undated units must use precision "relative"');
      if (iu.start && iu.precision === 'relative') err('iu-precision', w, 'dated unit cannot use precision "relative"');
      if (iu.start && iu.end) {
        if (iu.start.y > iu.end.y) err('iu-order', w, 'start after end');
        if (iu.precision === 'year' && iu.start.y !== iu.end.y) err('iu-precision', w, 'precision "year" but start/end differ');
        if (iu.precision === 'range' && iu.start.y === iu.end.y && !iu.start.m) warn('iu-precision', w, 'precision "range" within one year');
        if (iu.start.y === 0 && c.calendar.kind === 'gregorian') err('iu-year-zero', w, 'gregorian calendar has no year 0');
      }
      if (iu.confidence !== 'stated' && !iu.note.trim()) err('iu-note', w, `confidence "${iu.confidence}" requires an explanatory note`);
      if (iu.relative_to) for (const r of [iu.relative_to.after, iu.relative_to.before]) if (r && !units.has(r)) err('ref-relative', w, `relative_to unit "${r}" missing`);
      if (unit.platform_or_network && !platforms.has(unit.platform_or_network)) err('ref-platform', w, `platform "${unit.platform_or_network}" unknown`);
      for (const pr of unit.platform_releases ?? []) if (!platforms.has(pr.platform)) err('ref-platform', w, `platform release "${pr.platform}" unknown`);
      for (const [k, v] of Object.entries(unit.groupings)) {
        if (!c.grouping_schemes.includes(k)) err('ref-grouping', w, `grouping "${k}" not used by continuity ${c.id}`);
        else if (v && !u?.grouping_schemes.find((g) => g.id === k)?.values.some((x) => x.id === v)) err('ref-grouping-value', w, `"${v}" not a value of ${k}`);
      }
      // credit scenes (R-112): known characters and payoff titles; mid-credits scenes come before post-credits ones
      if (unit.credit_scenes) {
        let post = false;
        unit.credit_scenes.scenes.forEach((sc, i) => {
          const sw = `${w} credit scene ${i + 1}`;
          for (const ch of sc.characters) if (!tags.has(ch)) err('ref-character', sw, `character "${ch}" unknown`);
          for (const p of sc.pays_off) if (!titles.has(p)) err('ref-link', sw, `pays off in unknown title "${p}"`);
          if (sc.kind === 'post-credits') post = true;
          else if (post) err('credit-scene-order', sw, 'mid-credits scene listed after a post-credits scene');
        });
        if (unit.status !== 'released' && unit.credit_scenes.scenes.length) warn('credit-scene-unreleased', w, 'credit scenes on an unreleased unit');
      }
      // segments (arcs inside a unit): known schemes and values, ordered ranges, inside the unit's episode span
      if (unit.segments?.length) {
        // Overall episode numbers: this unit covers (sum of earlier units' episode counts) + 1 ... + its own count.
        const idx = t.units.indexOf(unit);
        const earlier = t.units.slice(0, idx);
        const span = earlier.every((x) => x.episode_count) && unit.episode_count
          ? { from: earlier.reduce((n, x) => n + x.episode_count!, 0) + 1, to: earlier.reduce((n, x) => n + x.episode_count!, 0) + unit.episode_count }
          : null;
        let prev: { kind: string; to: number } | null = null;
        unit.segments.forEach((sg, i) => {
          const sw = `${w} segment ${i + 1} (${sg.label})`;
          for (const [k, v] of Object.entries(sg.groupings)) {
            if (!c.grouping_schemes.includes(k)) err('ref-grouping', sw, `grouping "${k}" not used by continuity ${c.id}`);
            else if (!u?.grouping_schemes.find((g) => g.id === k)?.values.some((x) => x.id === v)) err('ref-grouping-value', sw, `"${v}" not a value of ${k}`);
          }
          const r = sg.range;
          if (r.to !== null && r.to < r.from) err('segment-range', sw, `range ${r.from}-${r.to} is reversed`);
          if (r.to === null && i !== unit.segments!.length - 1) err('segment-range', sw, 'only the last segment can be open-ended');
          if (prev && prev.kind === r.kind && r.from <= prev.to) warn('segment-overlap', sw, `starts at ${r.from}, before the previous segment ends (${prev.to})`);
          if (r.kind === 'episode' && span && (r.from < span.from || (r.to ?? r.from) > span.to)) err('segment-span', sw, `episodes ${r.from}-${r.to ?? ''} outside this unit's episodes ${span.from}-${span.to}`);
          prev = { kind: r.kind, to: r.to ?? Number.POSITIVE_INFINITY };
        });
      }
      // release / status
      const d = unit.release.date;
      if (d && unit.release.year !== Number(d.slice(0, 4))) err('release-year', w, 'release.year does not match release.date');
      if (unit.release.end_date && d && unit.release.end_date < d) err('release-end', w, 'end_date before date');
      if (unit.status === 'released' && (!d || d > today)) err('status-released', w, `status released but date ${d ?? 'null'} is not in the past (today ${today})`);
      if ((unit.status === 'upcoming' || unit.status === 'in-production') && d && d.length === 10 && d <= today) warn('status-stale', w, `status ${unit.status} but release date ${d} has passed`);
      if (!d && unit.status === 'released') err('release-missing', w, 'released unit without release date');
      if (unit.status === 'unaired' && !unit.release.note.trim()) err('unaired-note', w, 'unaired unit needs a release note saying what happened to it');
      if (!unit.source_urls.length) warn('unit-sources', w, 'unit has no source_urls (inherits title sources)');
      if (unit.episode_range) {
        const { from, to } = unit.episode_range;
        if (from.season > to.season || (from.season === to.season && from.episode > to.episode)) err('episode-range', w, 'episode_range from > to');
      }
    }
  }

  for (const [uid, map] of Object.entries(ds.aliases)) {
    for (const [oldId, targets] of Object.entries(map)) {
      if (units.has(oldId)) err('alias-live', `${uid}/${oldId}`, 'alias source id is still a live unit');
      for (const t of targets) if (!units.has(t)) err('ref-alias', `${uid}/${oldId}`, `alias target "${t}" missing`);
    }
  }
  // story events: real continuities with a calendar, ordered dates, explained uncertainty, known grouping values
  const eventIds = new Set<string>();
  for (const e of ds.events ?? []) {
    const w = `event:${e.id}`;
    if (eventIds.has(e.id)) err('event-id', w, 'duplicate event id');
    eventIds.add(e.id);
    for (const cid of e.continuities) {
      const c = conts.get(cid);
      if (!c) { err('ref-continuity', w, `continuity "${cid}" missing`); continue; }
      if (c.calendar.kind === 'ordered-only') err('calendar', w, `continuity ${cid} is ordered-only; events need a calendar`);
      const u = universes.get(c.universe);
      for (const [k, v] of Object.entries(e.groupings)) if (!u?.grouping_schemes.find((g) => g.id === k)?.values.some((x) => x.id === v)) err('ref-grouping-value', w, `"${v}" not a value of ${k}`);
    }
    for (const uid of e.shown_in ?? []) {
      const x = units.get(uid);
      if (!x) err('ref-unit', w, `shown_in unit "${uid}" missing`);
      else if (!e.continuities.includes(x.t.continuity)) err('ref-unit', w, `shown_in unit "${uid}" is in ${x.t.continuity}, not one of the event's continuities`);
    }
    for (const b of e.branches ?? []) if (!e.continuities.some((cid) => conts.get(cid)?.branches.some((x) => x.id === b))) err('ref-branch', w, `branch "${b}" is not a branch of the event's continuities`);
    if (e.end.y < e.start.y) err('iu-order', w, 'end before start');
    if (e.precision === 'year' && e.start.y !== e.end.y) err('iu-precision', w, 'precision "year" but start/end differ');
    if (e.confidence !== 'stated' && !e.note.trim()) err('iu-note', w, `confidence "${e.confidence}" requires an explanatory note`);
  }
  // gazetteer: unique ids, parents that exist (no cycles), known grouping values; maps pointing at places
  for (const [uid, places] of Object.entries(ds.places ?? {})) {
    const byId = new Map(places.map((p) => [p.id, p]));
    if (byId.size !== places.length) err('place-id', `places:${uid}`, 'duplicate place id');
    const vals = new Set(universes.get(uid)?.grouping_schemes.flatMap((g) => g.values.map((v) => v.id)) ?? []);
    for (const p of places) {
      const w = `place:${uid}/${p.id}`;
      if (p.parent && !byId.has(p.parent)) err('place-parent', w, `parent "${p.parent}" missing`);
      const seen = new Set<string>();
      for (let q: Place | undefined = p; q?.parent; q = byId.get(q.parent)) { if (seen.has(q.id)) { err('place-cycle', w, 'parent chain loops'); break; } seen.add(q.id); }
      for (const g of p.groupings) if (!vals.has(g)) err('ref-grouping-value', w, `"${g}" is not a grouping value of ${uid}`);
    }
    for (const m of (ds.maps ?? []).filter((x) => x.universe === uid)) if (m.place && !byId.has(m.place)) err('map-place', `map:${uid}/${m.id}`, `place "${m.place}" not in places.json`);
  }
  for (const m of ds.maps ?? []) if (m.place && !ds.places?.[m.universe]) err('map-place', `map:${m.universe}/${m.id}`, 'map names a place but the universe has no places.json');
  checkMaps(ds, titles, conts, universes, err, warn);
  return issues;
}

type Report = (code: string, where: string, message: string) => void;
/** Maps: ids unique, references resolve, places match the map kind and sit inside the image. */
function checkMaps(ds: Dataset, titles: Map<string, Title>, conts: Map<string, Continuity>, universes: Map<string, Universe>, err: Report, warn: Report) {
  const maps = ds.maps ?? [];
  const seen = new Set<string>();
  for (const m of maps) {
    const w = `map:${m.universe}/${m.id}`;
    if (seen.has(`${m.universe}/${m.id}`)) err('dup-map', w, 'duplicate map id');
    seen.add(`${m.universe}/${m.id}`);
    if (!universes.has(m.universe)) err('ref-map-universe', w, `unknown universe "${m.universe}"`);
    if (m.continuity) {
      const c = conts.get(m.continuity);
      if (!c || c.universe !== m.universe) err('ref-map-continuity', w, `continuity "${m.continuity}" missing or not in universe`);
    }
    if (m.image && !m.image.path.startsWith(`maps/${m.universe}/`)) err('map-image-path', w, `image must live under public/maps/${m.universe}/`);
    const placeIds = new Set<string>();
    for (const p of m.places) {
      const pw = `${w}#${p.id}`;
      if (placeIds.has(p.id)) err('dup-place', pw, 'duplicate place id');
      placeIds.add(p.id);
      const pixel = p.x !== undefined && p.y !== undefined;
      if (m.kind === 'image' && !pixel) err('place-coords', pw, 'image map place needs x and y');
      if (m.kind === 'osm' && (pixel || p.lat === undefined)) err('place-coords', pw, 'osm map place needs lat and lng');
      if (m.kind === 'galaxy') {
        if (p.grid === undefined && p.region === undefined) err('place-coords', pw, 'galaxy map place needs a grid square or region');
        if (p.grid !== undefined) {
          const g = m.galaxy?.grid, [col, row] = p.grid.split('-');
          if (!g) err('place-grid', pw, 'map has no grid');
          else if (!g.cols.includes(col!) || Number(row) < 1 || Number(row) > g.rows) err('place-grid', pw, `grid square ${p.grid} is outside the map's grid`);
        }
        if (p.region !== undefined && !m.galaxy?.regions.some((r) => r.id === p.region)) err('place-region', pw, `unknown region "${p.region}"`);
      }
      if (pixel && m.image && (p.x! < 0 || p.y! < 0 || p.x! > m.image.width || p.y! > m.image.height)) err('place-outside', pw, 'place lies outside the image');
      for (const id of p.title_ids) {
        const t = titles.get(id);
        if (!t) err('ref-place-title', pw, `unknown title "${id}"`);
        else if (t.universe !== m.universe) err('ref-place-title', pw, `title "${id}" is in another universe`);
        else if (m.continuity && t.continuity !== m.continuity) err('ref-place-title', pw, `title "${id}" is outside the map's continuity`);
      }
      if (p.confidence !== 'stated' && !p.note.trim()) err('place-note', pw, 'non-stated place needs a note');
      if (!p.title_ids.length) warn('place-no-titles', pw, 'place is not linked to any title');
    }
  }
}
