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

// Samma märke som i sajtens sidhuvud (src/layouts/Bas.astro).
const LOGGA = `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="34" viewBox="0 0 34 34"><rect x="1" y="1" width="32" height="32" rx="3" fill="none" stroke="${ON}" stroke-width="2"/><rect x="7" y="18" width="4" height="9" fill="${ON}"/><rect x="15" y="12" width="4" height="15" fill="${ON}"/><rect x="23" y="7" width="4" height="20" fill="${ACC}"/></svg>`;
const logga = (storlek: number): Nod => ({
  type: 'img',
  props: { src: `data:image/svg+xml;base64,${Buffer.from(LOGGA).toString('base64')}`, width: storlek, height: storlek },
});

const ram = (...innehall: Nod[]) =>
  // Satori räknar padding utanför bredden, så marginalerna ligger i en inre ruta med fast mått.
  h('div', { width: 1200, height: 630, background: MAIN },
   h('div', { width: 1056, height: 518, margin: '56px 72px', color: ON, flexDirection: 'column', fontFamily: 'Public Sans' },
    ...innehall,
    h('div', { flexGrow: 1 }),
    // Loggan och namnet till vänster, adressen till höger. X lägger sidans titel nere till vänster, så adressen syns alltid.
    h('div', { justifyContent: 'space-between', alignItems: 'center', fontSize: 26 },
      h('div', { alignItems: 'center' },
        logga(44),
        h('div', { fontWeight: 700, marginLeft: 14 }, 'Realekonomiska rådet')),
      h('div', { marginLeft: 18, opacity: 0.85 }, 'realekonomiskaradet.se'))));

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

const halva = (rubrik: string, text: string, markera = false, storlek = 23) =>
  h('div', { width: 484, flexDirection: 'column', background: 'rgba(242,248,249,.08)', borderRadius: 12, padding: '16px 22px 20px', borderTop: `6px solid ${markera ? ACC : ON}` },
    h('div', { fontSize: 30, fontWeight: 700, lineHeight: 1.2, color: markera ? ACC : ON }, rubrik),
    h('div', { fontSize: storlek, lineHeight: 1.32, marginTop: 8 }, text));

export const kort: Record<string, () => Nod> = {
  standard: () =>
    ram(
      h('div', { fontSize: 64, fontWeight: 700, lineHeight: 1.1 }, 'Från siffror till verklighet'),
      h('div', { marginTop: 70 }, siffra(150)),
    ),
  produktivitetsparadoxen: () =>
    ram(
      h('div', { fontSize: 50, fontWeight: 700, lineHeight: 1.1, marginBottom: 24 }, 'Produktivitetsparadoxen'),
      h('div', { alignItems: 'stretch' },
        halva('Vi borde få det bättre', 'Med ny teknik och bättre arbetssätt ger varje arbetstimme mer. Det borde öka vårt gemensamma välstånd.'),
        h('div', { width: 88, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700 }, 'men'),
        halva('Fler blir arbetslösa', 'Produktivitet skapar ingen efterfrågan. Köps det inte mer behövs färre anställda. Hamnar vinsten hos dem som sparar mest köps det ännu mindre.', true)),
      h('div', { fontSize: 25, marginTop: 26, lineHeight: 1.3 }, 'Det som borde öka vårt gemensamma välstånd gör i stället fler arbetslösa.'),
      h('div', { alignItems: 'baseline', marginTop: 6 },
        h('div', { fontSize: 50, fontWeight: 700, color: ACC, marginRight: 16 }, glapp()),
        h('div', { fontSize: 25 }, 'arbetstimmar går förlorade varje arbetsdag')),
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
  'sparandets-paradox': () =>
    ram(
      h('div', { fontSize: 56, fontWeight: 700, lineHeight: 1.1, marginBottom: 26 }, 'Sparandets paradox'),
      h('div', { alignItems: 'stretch' },
        halva('När en sparar mer', 'får den personen en buffert och större trygghet.', false, 27),
        h('div', { width: 88, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700 }, 'men'),
        halva('När många sparar samtidigt', 'faller efterfrågan, produktionen bromsar in och kakan som alla ska spara ifrån krymper.', true, 27)),
      h('div', { fontSize: 27, marginTop: 24, lineHeight: 1.3 }, 'Den enes sparande är den andres förlorade inkomst.'),
      h('div', { fontSize: 36, fontWeight: 700, marginTop: 8, lineHeight: 1.2 }, 'Försöket att spara mer leder till lägre produktion, inte till mer totalt sparande.'),
    ),
  'vad-raknas-som-sparande': () =>
    ram(
      h('div', { fontSize: 56, fontWeight: 700, lineHeight: 1.1, marginBottom: 26 }, 'Vad räknas som sparande?'),
      h('div', { alignItems: 'stretch' },
        halva('En osåld stol är sparande', 'I statistiken är allt som har producerats men inte konsumerats sparande, även det som ingen ville köpa.', false, 27),
        h('div', { width: 88, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700 }, 'men'),
        halva('Ingen har fått mer pengar', 'Snickeriet har förlorat försäljning, och tillsammans har vi inte fått en krona mer på kontot.', true, 27)),
      h('div', { fontSize: 36, fontWeight: 700, marginTop: 30, lineHeight: 1.25 }, 'En osåld stol går inte att betala med.'),
    ),
  'ramverkets-paradox': () =>
    ram(
      h('div', { fontSize: 50, fontWeight: 700, lineHeight: 1.1, marginBottom: 24 }, 'Det finanspolitiska ramverkets paradox'),
      h('div', { alignItems: 'stretch' },
        halva('Staten uppmuntrar sparande', 'Staten tros behöva låna det vi sparar, investeringar tros kräva sparande och privat förmögenhet tros avlasta staten. Därför drivs sparandet på: pension, ISK, nedmonterade skyddsnät.'),
        h('div', { width: 88, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700 }, 'men'),
        halva('Staten vägrar tillgodose det', 'Staten ger ut valutan och kan tillgodose sparandet utan att någon skuldsätter sig och utan att vi skickar reala resurser utomlands. Men ramverket kräver budget i balans.', true)),
      h('div', { fontSize: 25, marginTop: 18, lineHeight: 1.3 }, 'När privata skulder och export inte räcker faller efterfrågan och jobben försvinner.'),
      h('div', { alignItems: 'baseline', marginTop: 2 },
        h('div', { fontSize: 50, fontWeight: 700, color: ACC, marginRight: 16 }, glapp()),
        h('div', { fontSize: 25 }, 'arbetstimmar går förlorade varje arbetsdag')),
    ),
  'rantevapnets-paradox': () =>
    ram(
      h('div', { fontSize: 56, fontWeight: 700, lineHeight: 1.1, marginBottom: 22 }, 'Räntevapnets paradox'),
      h('div', { alignItems: 'stretch' },
        halva('Räntan ska minska inflationen', 'Lån blir dyrare och sparande ger mer. I teorin stärks växelkursen medan inflationsförväntningar och tillgångspriser faller. Det ska dämpa efterfrågan, löner och priser.', false, 26),
        h('div', { width: 88, alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700 }, 'men'),
        halva('Räntan är inflationsdrivande', 'Förutom att flera av antagandena står på skakig grund betalar staten ut mer ränta, företagens kostnader och avkastningskrav ökar och terminspriserna stiger.', true, 26)),
      h('div', { fontSize: 31, fontWeight: 700, marginTop: 30, lineHeight: 1.25 }, 'Staten bekämpar inflationen med ett verktyg som självt driver på den.'),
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
