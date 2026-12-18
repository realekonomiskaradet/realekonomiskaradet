// Typer av texter i sektionen Publicerat. Ordningen styr filterknapparna.
export const TYPER: Record<string, { namn: string; plural: string }> = {
  inlagg: { namn: 'Inlägg', plural: 'Inlägg' },
  artikel: { namn: 'Artikel', plural: 'Artiklar' },
  extern: { namn: 'Publicerad i annat medium', plural: 'I andra medier' },
  rapport: { namn: 'Rapport', plural: 'Rapporter' },
  bok: { namn: 'Bok', plural: 'Böcker' },
};
export const typ = (t?: string) => TYPER[t ?? 'artikel'] ?? TYPER.artikel;
export const datum = (d: string) =>
  new Date(d).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' });
