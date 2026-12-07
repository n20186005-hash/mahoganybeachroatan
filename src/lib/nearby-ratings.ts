const ratings: Record<string, { score: number; count: number; path: string }> = {
  'maya-key': { score: 4.6, count: 592, path: 'g292019-d1441401-Reviews-Maya_Key-Roatan_Bay_Islands.html' },
  'roatan-chocolate-factory': { score: 4.5, count: 287, path: 'g303875-d10050167-Reviews-The_Roatan_Chocolate_Factory-West_End_Roatan_Bay_Islands.html' },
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
