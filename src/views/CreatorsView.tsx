import { useApp } from '@/app/context';
import { useCreatorScope, useMajorFilms, usePeople } from '@/app/CreatorPickers';
import { ROLE_LABEL, boxOfficeText, creatorSummary, type CreatorSection } from '@/domain/creators';
import type { Row } from '@/domain/model';
import type { CreatorWork, MajorFilm } from '@/domain/schema';
import type { MajorFilms } from '@/state/data';
import { UnitItem } from '@/components/UnitItem';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const KIND: Record<CreatorWork['kind'], string> = {
  film: 'film', series: 'series', episodes: 'episodes', special: 'special', game: 'video game', 'music-video': 'music video', other: '',
};

/** Box office (with the inflation-adjusted figure) and record badges of a major film. */
function FilmStats({ f, films }: { f: MajorFilm | undefined; films: MajorFilms | null }) {
  if (!f || !films) return null;
  const money = boxOfficeText(f, films.baseYear);
  return (
    <span className="block text-xs text-muted-foreground" data-testid="box-office">
      {money.length > 0 && <span>Box office {money.join(' · ')}</span>}
      {f.records.map((r) => <span key={r} className="ml-1 inline-block border border-border bg-muted px-1 text-[11px] text-foreground" data-testid="record">{r}</span>)}
    </span>
  );
}

/** A work that is not a TimeLiner title (from Wikidata): no Done box, links out to Wikipedia (or Wikidata). */
function WorkItem({ w, films }: { w: CreatorWork; films: MajorFilms | null }) {
  const { rows, update } = useApp();
  const inApp = w.title_id ? rows.find((r) => r.title.id === w.title_id) : undefined;
  const href = w.enwiki ? `https://en.wikipedia.org/wiki/${encodeURIComponent(w.enwiki.replace(/ /g, '_'))}` : `https://www.wikidata.org/wiki/${w.qid}`;
  const what = w.kind === 'episodes' ? `${w.episodes} ${w.episodes === 1 ? 'episode' : 'episodes'}` : KIND[w.kind];
  return (
    <li className="flex items-start gap-2 px-1 py-0.5 text-sm leading-snug" data-work={w.qid}>
      <span aria-hidden className="mt-[7px] size-2 shrink-0 rounded-full border border-muted-foreground" />
      <span className="min-w-0 flex-1">
        {inApp
          ? <button type="button" className="text-left hover:underline" onClick={() => update({ unit: inApp.key })}>{w.title}</button>
          : <a href={href} target="_blank" rel="noreferrer" className="hover:underline">{w.title}<ExternalLink aria-hidden className="ml-1 inline size-3 text-muted-foreground" /><span className="sr-only"> (opens {w.enwiki ? 'Wikipedia' : 'Wikidata'})</span></a>}
        <span className="ml-1 text-muted-foreground">({w.roles.map((r) => ROLE_LABEL[r]).join(', ')})</span>
        <span className="ml-2 text-xs text-muted-foreground">{[w.year ?? 'year unknown', what].filter(Boolean).join(' · ')}</span>
        <FilmStats f={films?.byQid.get(w.qid)} films={films} />
      </span>
    </li>
  );
}

/** Directors & producers: everything one person directed or produced, one card per series (two or more titles in one
 *  TimeLiner continuity or one Wikidata series) plus their other titles. TimeLiner titles behave as everywhere else;
 *  other works come from Wikidata (D-109) and appear only here, never on a timeline. */
export function CreatorsView() {
  const { rows, state, update } = useApp();
  const people = usePeople();
  const { mode, entry, person, loading, groups, rest } = useCreatorScope();
  const films = useMajorFilms();
  const actors = mode === 'actors';
  if (!entry) {
    return (
      <div className="space-y-4" data-testid="creators-view">
        <p className="text-muted-foreground">{actors ? 'Pick an actor in the header to see every film and series they appeared in, grouped by series.' : 'Pick a director or producer in the header to see everything they directed or produced, grouped by series.'} These have the most titles:</p>
        <div className="flex flex-wrap gap-2">
          {people.slice(0, 30).map((p) => <Button key={p.qid} variant="outline" size="sm" onClick={() => update({ who: p.qid, set: null }, true)}>{p.name} <span className="text-muted-foreground">({p.count})</span></Button>)}
        </div>
      </div>
    );
  }
  const roles = (r: Row) => (person?.titles.get(r.title.id) ?? []).map((x) => ROLE_LABEL[x]).join(', ');
  const sections: CreatorSection[] = [...groups, ...(rest && (rest.titleIds.length || rest.works.length) ? [{ ...rest, label: groups.length ? 'Other titles' : 'Titles' }] : [])]
    .filter((s) => !state.set || s.id === state.set);
  return (
    <div className="space-y-4" data-testid="creators-view">
      <div>
        <h2 className="font-heading text-xl font-bold" style={{ color: 'var(--u-primary)' }}>{entry.name}</h2>
        <p className="text-sm text-muted-foreground">{creatorSummary(entry.roles, entry.count)}. TimeLiner titles open their details; other works link to Wikipedia. {actors ? 'Cast' : 'Directing and producing'} credits are from Wikidata; box office is from Wikidata and Wikipedia's highest-grossing lists, adjusted for inflation to {films?.baseYear.usd ?? 'today'} with consumer price indexes (US for dollars, India for rupees).</p>
        {loading && <p className="text-sm text-muted-foreground" role="status">Loading their other works…</p>}
      </div>
      {!loading && sections.length === 0 && <p className="text-muted-foreground">Nothing in that series for {entry.name}. Pick another in the header.</p>}
      <div className="grid items-start gap-4 xl:grid-cols-2">
        {sections.map((s) => {
          const items = [
            ...rows.filter((r) => s.titleIds.includes(r.title.id)).map((r) => ({ y: r.unit.release.year, d: r.unit.release.date ?? '', row: r as Row | null, work: null as CreatorWork | null })),
            ...s.works.map((w) => ({ y: w.year, d: '', row: null, work: w })),
          ].sort((a, b) => (a.y ?? 9999) - (b.y ?? 9999) || a.d.localeCompare(b.d));
          const n = s.titleIds.length + s.works.length;
          const cont = rows.find((r) => r.continuity.id === s.id)?.continuity;
          return (
            <section key={s.id} className="min-w-0 border border-border bg-card p-3" aria-label={s.label} data-testid="creator-section">
              <header className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3">
                <h3 className="font-heading text-base font-bold" style={{ color: 'var(--u-primary)' }}>{s.label} <span className="text-sm font-normal text-muted-foreground">({n} {n === 1 ? 'title' : 'titles'})</span></h3>
                {cont && <button type="button" className="text-sm underline" onClick={() => update({ u: cont.universe, c: cont.id, view: 'spine', sort: 'in-universe', who: null, set: null, unit: null }, true)}>Open its timeline →</button>}
              </header>
              {s.heading && <p className="mb-1 text-xs text-muted-foreground">{s.heading}</p>}
              {s.id === 'rest' && groups.length > 0 && <p className="mb-1 text-xs text-muted-foreground">Not part of a series they worked on more than once</p>}
              <ul className="space-y-0.5">
                {items.map((it) => it.row
                  ? <li key={it.row.key} className="list-none">
                      <ul><UnitItem row={it.row} part={s.id === 'rest' ? `${roles(it.row)} · ${it.row.universe.short_name}` : roles(it.row)} /></ul>
                      {it.row.title.external_ids.wikidata && <span className="block pl-6"><FilmStats f={films?.byQid.get(it.row.title.external_ids.wikidata)} films={films} /></span>}
                    </li>
                  : <WorkItem key={it.work!.qid} w={it.work!} films={films} />)}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
