// Hämtar outnyttjat arbetskraftsutbud (arbetslösa, undersysselsatta och latent arbetssökande)
// från SCB:s AKU och sparar i src/data/utbud.json. Månadsvärdena är inte säsongrensade,
// så vi använder genomsnittet för de senaste tolv månaderna. Både personer och timmar
// (de timmar per vecka som de outnyttjade själva vill arbeta) hämtas.
import { hamta, idag, spara } from './pxweb.mjs';

const URL_UTBUD = 'https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0401/AM0401O/NAKUAkrUtbudM';
const UT = new URL('../src/data/utbud.json', import.meta.url);

const namn = { 1: 'arbetslosa', 3: 'undersysselsatta', 5: 'latenta' };
// ContentsCode: AM0401UL = 1000-tal personer, AM0401UN = miljoner timmar per vecka.
async function serier(innehall) {
  const rader = await hamta(URL_UTBUD, {
    Arbetskraftsutbud: ['1', '3', '5'], Kon: ['1+2'], Alder: ['tot15-74'], ContentsCode: [innehall], Tid: { top: 36 },
  });
  const serie = {};
  for (const r of rader) if (r.varde != null) (serie[namn[r.Arbetskraftsutbud]] ??= []).push([r.Tid, r.varde]);
  for (const s of Object.values(serie)) s.sort((a, b) => a[0].localeCompare(b[0]));
  return serie;
}
const serie = await serier('AM0401UL');
const tim = await serier('AM0401UN');
const medel = (s) => s.slice(-12).reduce((a, [, v]) => a + v, 0) / 12;
const snitt = (s) => Math.round(medel(s) * 1000);
const snittTim = (s) => Math.round(medel(s) * 100) / 100;
if (tim.arbetslosa.at(-1)[0] !== serie.arbetslosa.at(-1)[0]) throw new Error('Personer och timmar gäller olika månader');
const sista = serie.arbetslosa.at(-1)[0];
const data0 = {
  kalla: 'SCB, arbetskraftsundersökningarna (AKU), tabell NAKUAkrUtbudM. Outnyttjat arbetskraftsutbud, 15–74 år. Genomsnitt för de senaste tolv månaderna, eftersom månadsvärdena inte är säsongrensade.',
  hamtad: idag(),
  period: `${serie.arbetslosa.at(-12)[0]}–${sista}`,
  arbetslosa: snitt(serie.arbetslosa),
  undersysselsatta: snitt(serie.undersysselsatta),
  latenta: snitt(serie.latenta),
};
const timmar = {
  enhet: 'Miljoner timmar per vecka som de outnyttjade vill arbeta, genomsnitt för samma tolv månader.',
  arbetslosa: snittTim(tim.arbetslosa),
  undersysselsatta: snittTim(tim.undersysselsatta),
  latenta: snittTim(tim.latenta),
};
const data = {
  ...data0,
  totalt: data0.arbetslosa + data0.undersysselsatta + data0.latenta,
  timmar: { ...timmar, totalt: Math.round((timmar.arbetslosa + timmar.undersysselsatta + timmar.latenta) * 100) / 100 },
};
console.log(data);
await spara(UT, data);
