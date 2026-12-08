// Tillfälligt: listar tabeller och variabler i SCB:s AKU.
const bas = 'https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0401/';
const vanta = (ms) => new Promise((r) => setTimeout(r, ms));
for (const mapp of ['AM0401J/']) {
  await vanta(700);
  const r = await fetch(bas + mapp); if (!r.ok) { console.log(mapp, r.status); continue; }
  const lista = await r.json();
  console.log('== ' + mapp); for (const x of lista) console.log(x.id, '|', x.type, '|', x.text);
}
for (const t of (process.env.TABELLER || 'AM0401O/NAKUAkrUtbudAr,AM0401O/NAKUAkrUtbudM').split(',')) {
  await vanta(700);
  const m = await (await fetch(bas + t)).json();
  console.log('### ' + t + ' ' + m.title);
  for (const v of m.variables) console.log(v.code, '|', v.text, '|', v.values.slice(-40).map((x, i) => `${x}=${v.valueTexts[i]}`).join('; '));
}
