// Delningsbilder (1200×630) för länkkort på X, LinkedIn och Facebook.
// Bilderna ritas när sajten byggs, så siffrorna följer med när SCB-datan uppdateras.
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { glappPerDag } from './behov';

const require = createRequire(import.meta.url);
const font = (vikt: number) =>
  readFileSync(require.resolve(`@fontsource/public-sans/files/public-sans-latin-${vikt}-normal.woff`));

const MAIN = '#0c4a57';
const ON = '#f2f8f9';
const ACC = '#ff7a5c';

type Nod = { type: string; props: Record<string, any> };
const h = (type: string, style: Record<string, any>, ...children: any[]): Nod => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.length === 1 ? children[0] : children },
});

const nf = (n: number) => Math.round(n).toLocaleString('sv-SE').replace(/\u00a0/g, ' ');
const glapp = () => nf(glappPerDag);

const ram = (...innehall: Nod[]) =>
  // Satori räknar padding utanför bredden, så marginalerna ligger i en inre ruta med fast mått.
  h('div', { width: 1200, height: 630, background: MAIN },
   h('div', { width: 1056, height: 518, margin: '56px 72px', color: ON, flexDirection: 'column', fontFamily: 'Public Sans' },
    ...innehall,
    h('div', { flexGrow: 1 }),
    // X lägger sidans titel nere till vänster i bilden, så avsändaren står till höger.
    h('div', { justifyContent: 'flex-end', fontSize: 26, opacity: 0.85 }, 'Realekonomiska rådet · realekonomiskaradet.se')));

const siffra = (storlek: number) =>
  h('div', { flexDirection: 'column' },
    h('div', { fontSize: storlek, fontWeight: 700, color: ACC, lineHeight: 1 }, glapp()),
    h('div', { fontSize: 34, marginTop: 12 }, 'arbetstimmar går förlorade varje arbetsdag'));

const rad = (vem: string, mal: string, markera = false) =>
  h('div', { alignItems: 'baseline', borderTop: '2px solid rgba(242,248,249,.25)', padding: '14px 0' },
    h('div', { width: 330, fontSize: 30, opacity: 0.85 }, vem),
    h('div', { fontSize: 34, fontWeight: 700, color: markera ? ACC : ON }, mal));

const steg = (nr: string, rubrik: string, text: string, markera = false) =>
  h('div', { alignItems: 'center', borderTop: '2px solid rgba(242,248,249,.25)', padding: '14px 0' },
    h('div', { width: 56, height: 56, borderRadius: 28, background: markera ? ACC : ON, color: MAIN, fontSize: 30, fontWeight: 700, alignItems: 'center', justifyContent: 'center', marginRight: 28 }, nr),
    h('div', { flexDirection: 'column' },
      h('div', { fontSize: 36, fontWeight: 700, color: markera ? ACC : ON }, rubrik),
      h('div', { fontSize: 26, opacity: 0.85, marginTop: 4 }, text)));

const kolumn = (nr: string, rubrik: string, rader: [string, boolean][], sist = false) =>
  h('div', { width: 316, flexDirection: 'column', background: 'rgba(242,248,249,.08)', borderRadius: 12, padding: '16px 20px', borderTop: `6px solid ${sist ? ACC : ON}` },
    h('div', { fontSize: 22, fontWeight: 700, opacity: 0.7, marginBottom: 6 }, nr),
    h('div', { fontSize: 27, fontWeight: 700, lineHeight: 1.2, marginBottom: 14, color: sist ? ACC : ON }, rubrik),
    ...rader.map(([t, markera]) =>
      h('div', { fontSize: 21, lineHeight: 1.3, marginTop: 10, color: markera ? ACC : ON, fontWeight: markera ? 700 : 400 }, t)));

// Typsnittet saknar pilen, så den ritas som en triangel.
const pil = () => h('div', { width: 54, alignItems: 'center', justifyContent: 'center' },
  h('div', { width: 0, height: 0, borderTop: '18px solid transparent', borderBottom: '18px solid transparent', borderLeft: `24px solid ${ON}`, opacity: 0.85 }));

export const kort: Record<string, () => Nod> = {
  standard: () =>
    ram(
      h('div', { fontSize: 64, fontWeight: 700, lineHeight: 1.1 }, 'Från siffror till verklighet'),
      h('div', { marginTop: 70 }, siffra(150)),
    ),
  'vem-ansvarar': () =>
    ram(
      h('div', { fontSize: 52, fontWeight: 700, lineHeight: 1.1, marginBottom: 28 }, 'Vem ansvarar för sysselsättningen?'),
      h('div', { flexDirection: 'column' },
        rad('Riksbanken', 'Låg och stabil inflation'),
        rad('Finanspolitiken', 'Balans över en konjunkturcykel'),
        rad('Sysselsättningen', 'Inget mål', true)),
      h('div', { marginTop: 28, alignItems: 'baseline' },
        h('div', { fontSize: 72, fontWeight: 700, color: ACC, marginRight: 20 }, glapp()),
        h('div', { fontSize: 30 }, 'arbetstimmar går förlorade varje arbetsdag')),
    ),
  'ramverkets-paradox': () =>
    ram(
      h('div', { fontSize: 42, fontWeight: 700, lineHeight: 1.1 }, 'Det finanspolitiska ramverkets paradox'),
      h('div', { fontSize: 25, marginTop: 8, marginBottom: 20, opacity: 0.9 }, 'Staten uppmuntrar oss att spara, men förbjuder sig själv att tillgodose sparandet.'),
      h('div', { alignItems: 'stretch' },
        kolumn('1', 'Vi vill spara pengar', [
          ['Buffertar, pension och nya maskiner', false],
          ['Politiken uppmuntrar mer: pension, amorteringskrav, ISK', false],
        ]),
        pil(),
        kolumn('2', 'Tre källor kan tillgodose sparandet', [
          ['Exportöverskott: beror på utlandet', false],
          ['Krediter: beror på att någon vill låna', false],
          ['Offentligt underskott: den enda som går att justera', true],
        ]),
        pil(),
        kolumn('3', 'Ramverket låser den justerbara källan', [
          ['Budget i balans över en konjunkturcykel', true],
          ['Räcker inte export och krediter faller produktionen', false],
          [`${glapp()} arbetstimmar går förlorade varje arbetsdag`, true],
        ], true)),
    ),
};

export async function rita(namn: string): Promise<Uint8Array> {
  const svg = await satori(kort[namn]() as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Public Sans', data: font(400), weight: 400, style: 'normal' },
      { name: 'Public Sans', data: font(700), weight: 700, style: 'normal' },
    ],
  });
  return new Resvg(svg).render().asPng();
}
