// Outside links built from a title (no data is fetched or stored). Pure.

/** JustWatch's country paths are mostly the ISO code in lower case; the UK is "uk" (D-114). */
export function justWatchCountry(lang: string | undefined): string {
  const region = /[-_]([A-Za-z]{2})\b/.exec(lang ?? '')?.[1]?.toLowerCase() ?? 'us';
  return region === 'gb' ? 'uk' : region;
}
