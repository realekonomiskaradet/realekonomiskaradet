// Hämtar antal anställda per sektor (AKU, årsvärden) och sparar i src/data/sektor.json.
import { hamta, idag, spara } from './pxweb.mjs';

const URL_SEKTOR = 'https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0401/AM0401J/AKURLAnstSektorAr';
const UT = new URL('../src/data/sektor.json', import.meta.url);

const meta = await (await fetch(URL_SEKTOR)).json();
for (const v of meta.variables) console.log(v.code, '|', v.values.map((x, i) => `${x}=${v.valueTexts[i]}`).join('; ').slice(0, 600));
const vald = (kod, re) => { const v = meta.variables.find((x) => x.code.startsWith(kod)); const i = v.valueTexts.findIndex((t) => re.test(t)); return v.values[i >= 0 ? i : 0]; };
const sektorVar = meta.variables.find((v) => /^Sektor/i.test(v.code));
const urval = {
  [sektorVar.code]: sektorVar.values,
  Anknytningsgrad: [vald('Anknytningsgrad', /totalt|samtliga/i)],
  TypData: [vald('TypData', /icke säsongrensad$/i)],
  Kon: ['1+2'],
  Alder: [vald('Alder', /totalt 15.74/i)],
  ContentsCode: [meta.variables.find((v) => v.code === 'ContentsCode').values[0]],
};
console.log(urval);
const rader = await hamta(URL_SEKTOR, urval);
const sektorer = Object.fromEntries(sektorVar.values.map((k, i) => [k, sektorVar.valueTexts[i]]));
const ar = {};
for (const r of rader) if (r.varde != null) (ar[r.Tid] ??= {})[r[sektorVar.code]] = r.varde;
const data = { kalla: 'SCB, arbetskraftsundersökningarna (AKU), tabell AKURLAnstSektorAr. Anställda 15–74 år per sektor, 1000-tal, årsvärden.', hamtad: idag(), sektorer, ar };
console.log(JSON.stringify(data).slice(0, 1500));
await spara(UT, data);
