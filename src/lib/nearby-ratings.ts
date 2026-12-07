const ratings: Record<string, { score: number; count: number; path: string }> = {
  'west-bay-beach': { score: 4.6, count: 3463, path: 'g944573-d530197-Reviews-West_Bay_Beach-West_Bay_Roatan_Bay_Islands.html' },
  'gumbalimba-park': { score: 4.4, count: 1536, path: 'g944573-d649528-Reviews-Gumbalimba_Park-West_Bay_Roatan_Bay_Islands.html' },
  'roatan-island-brewing': { score: 4.9, count: 276, path: 'g12600546-d15581622-Reviews-Roatan_Island_Brewing_Co-Palmetto_Bay_Roatan_Bay_Islands.html' },
};

export function nearbyRating(slug: string, locale: 'zh' | 'en' | 'es') {
  const rating = ratings[slug];
  if (!rating) return;

  const score = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(rating.score);
  const count = new Intl.NumberFormat(locale === 'es' ? 'es-HN' : locale).format(rating.count);
  const date = { en: 'snapshot December 7, 2026', es: 'consulta del 7 de diciembre de 2026', zh: '2026 年 12 月 7 日快照' }[locale];
  return {
    source: `https://www.tripadvisor.com/Attraction_Review-${rating.path}`,
    label: `${score}/5 (${count}) · Tripadvisor · ${date}`,
  };
}
