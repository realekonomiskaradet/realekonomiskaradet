// Hämtar outnyttjat arbetskraftsutbud (arbetslösa, undersysselsatta och latent arbetssökande)
// från SCB:s AKU och sparar i src/data/utbud.json. Månadsvärdena är inte säsongrensade,
// så vi använder genomsnittet för de senaste tolv månaderna.
import { hamta, idag, spara } from './pxweb.mjs';

const URL_UTBUD = 'https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0401/AM0401O/NAKUAkrUtbudM';
const UT = new URL('../src/data/utbud.json', import.meta.url);

const rader = await hamta(URL_UTBUD, {
  Arbetskraftsutbud: ['1', '3', '5'], Kon: ['1+2'], Alder: ['tot15-74'], ContentsCode: ['AM0401UL'], Tid: { top: 36 },
});
const namn = { 1: 'arbetslosa', 3: 'undersysselsatta', 5: 'latenta' };
const serie = {};
for (const r of rader) if (r.varde != null) (serie[namn[r.Arbetskraftsutbud]] ??= []).push([r.Tid, r.varde]);
for (const s of Object.values(serie)) s.sort((a, b) => a[0].localeCompare(b[0]));
const snitt = (s) => Math.round((s.slice(-12).reduce((a, [, v]) => a + v, 0) / 12) * 1000);
const sista = serie.arbetslosa.at(-1)[0];
const data0 = {
  kalla: 'SCB, arbetskraftsundersökningarna (AKU), tabell NAKUAkrUtbudM. Outnyttjat arbetskraftsutbud, 15–74 år. Genomsnitt för de senaste tolv månaderna, eftersom månadsvärdena inte är säsongrensade.',
  hamtad: idag(),
  period: `${serie.arbetslosa.at(-12)[0]}–${sista}`,
  arbetslosa: snitt(serie.arbetslosa),
  undersysselsatta: snitt(serie.undersysselsatta),
  latenta: snitt(serie.latenta),
};
const data = { ...data0, totalt: data0.arbetslosa + data0.undersysselsatta + data0.latenta };
console.log(data);
await spara(UT, data);
