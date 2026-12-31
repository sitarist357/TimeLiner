// Short codes for watch-list links. A shared watch list puts every entry in the address; unit ids average ~22
// characters, so a 20-entry list made a very long link. Each unit id instead maps to a fixed 6-character code
// (FNV-1a hash, base 36), and the codes are written back to back with no separators: `l=k3x9q0a81zpe...`.
// Decoding needs no server: the app hashes the ids it has loaded and keeps the rows whose code is in the list.
// Ids are permanent, so codes never change. tests/listCode.test.ts checks the dataset has no two ids on one code.

export const CODE_LEN = 6;
const SPACE = 36 ** CODE_LEN;

export function unitCode(id: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return (h % SPACE).toString(36).padStart(CODE_LEN, '0');
}

export const isCode = (v: string): boolean => v.length === CODE_LEN && /^[0-9a-z]+$/.test(v);

/** Codes back to back, as written in the address. */
export const joinCodes = (codes: readonly string[]): string => codes.join('');

/** Splits an address value into codes; anything malformed is dropped. */
export function splitCodes(v: string): string[] {
  const out: string[] = [];
  for (let i = 0; i + CODE_LEN <= v.length; i += CODE_LEN) {
    const c = v.slice(i, i + CODE_LEN).toLowerCase();
    if (isCode(c)) out.push(c);
  }
  return [...new Set(out)];
}
