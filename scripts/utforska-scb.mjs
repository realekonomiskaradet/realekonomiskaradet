// Tillfälligt: listar tabeller och variabler i SCB:s AKU.
const bas = 'https://api.scb.se/OV0104/v1/doris/sv/ssd/AM/AM0401/';
const vanta = (ms) => new Promise((r) => setTimeout(r, ms));
for (const mapp of ['', 'AM0401A/', 'AM0401B/', 'AM0401C/', 'AM0401D/', 'AM0401E/', 'AM0401N/', 'AM0401U/']) {
  await vanta(700);
  const r = await fetch(bas + mapp); if (!r.ok) { console.log(mapp, r.status); continue; }
  const lista = await r.json();
  console.log('== ' + mapp); for (const x of lista) console.log(x.id, '|', x.type, '|', x.text);
}
for (const t of (process.env.TABELLER || 'AM0401A/AKURLBefM').split(',')) {
  await vanta(700);
  const m = await (await fetch(bas + t)).json();
  console.log('### ' + t + ' ' + m.title);
  for (const v of m.variables) console.log(v.code, '|', v.text, '|', v.values.slice(0, 40).map((x, i) => `${x}=${v.valueTexts[i]}`).join('; '));
}
