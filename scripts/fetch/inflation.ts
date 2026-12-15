// Usage: tsx scripts/fetch/inflation.ts
// Consumer price indexes for adjusting box office for inflation (Directors & producers / Actors views, R-118):
//   USD: US Bureau of Labor Statistics CPI-U, U.S. city average, all items (series CUUR0000SA0), annual averages from 1913.
//   INR: World Bank, Consumer price index (2010 = 100) for India (FP.CPI.TOTL), from 1960.
// Writes data/registry/inflation.json. Only full years with a published annual figure are kept.
import { writeFile } from 'node:fs/promises';
import { USER_AGENT, getJson, politePause } from './http.ts';

export interface CpiSeries { source: string; source_url: string; note: string; years: Record<string, number> }
export interface InflationFile { fetched: string; usd: CpiSeries; inr: CpiSeries }

/* eslint-disable @typescript-eslint/no-explicit-any */
async function bls(): Promise<Record<string, number>> {
  const years: Record<string, number> = {};
  const last = new Date().getUTCFullYear();
  for (let start = 1913; start <= last; start += 10) {
    const res = await fetch('https://api.bls.gov/publicAPI/v1/timeseries/data/', {
      method: 'POST',
      headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'application/json' },
      body: JSON.stringify({ seriesid: ['CUUR0000SA0'], startyear: String(start), endyear: String(Math.min(start + 9, last)) }),
    });
    const j: any = await res.json();
    if (j.status !== 'REQUEST_SUCCEEDED') throw new Error(`BLS ${start}: ${j.status} ${JSON.stringify(j.message)}`);
    // v1 returns monthly values only; the annual average is the mean of the 12 months (as BLS computes it)
    const months = new Map<string, number[]>();
    for (const d of j.Results.series[0].data) if (/^M(0[1-9]|1[0-2])$/.test(d.period)) months.set(d.year, [...(months.get(d.year) ?? []), Number(d.value)]);
    for (const [y, v] of months) if (v.length === 12 && v.every(Number.isFinite)) years[y] = Math.round((v.reduce((a, b) => a + b, 0) / 12) * 1000) / 1000;
    await politePause(1500);
  }
  // The plain GET returns the last three years with BLS's own annual averages (M13). Prefer those: some recent
  // years miss a month (October 2025 was never published), and BLS still published the annual figure.
  const recent: any = await getJson('https://api.bls.gov/publicAPI/v1/timeseries/data/CUUR0000SA0');
  for (const d of recent.Results?.series?.[0]?.data ?? []) if (d.period === 'M13' && Number.isFinite(Number(d.value))) years[d.year] = Number(d.value);
  return Object.fromEntries(Object.entries(years).sort(([a], [b]) => Number(a) - Number(b)));
}

async function worldBank(): Promise<Record<string, number>> {
  const j: any = await getJson('https://api.worldbank.org/v2/country/IND/indicator/FP.CPI.TOTL?format=json&per_page=200');
  const years: Record<string, number> = {};
  for (const x of j[1] ?? []) if (x.value !== null) years[x.date] = Math.round(x.value * 1000) / 1000;
  return years;
}

const usd = await bls();
const inr = await worldBank();
const out: InflationFile = {
  fetched: new Date().toISOString().slice(0, 10),
  usd: { source: 'US Bureau of Labor Statistics, CPI-U (CUUR0000SA0), annual average of the monthly values', source_url: 'https://data.bls.gov/timeseries/CUUR0000SA0', note: 'Index 1982-84 = 100.', years: usd },
  inr: { source: 'World Bank, Consumer price index (2010 = 100), India (FP.CPI.TOTL)', source_url: 'https://data.worldbank.org/indicator/FP.CPI.TOTL?locations=IN', note: 'Starts in 1960: earlier Indian grosses are not adjusted.', years: inr },
};
await writeFile('data/registry/inflation.json', JSON.stringify(out, null, 1) + '\n');
console.log(`USD ${Object.keys(usd).length} years (${Object.keys(usd)[0]}–${Object.keys(usd).at(-1)}); INR ${Object.keys(inr).length} years (${Object.keys(inr)[0]}–${Object.keys(inr).at(-1)})`);
