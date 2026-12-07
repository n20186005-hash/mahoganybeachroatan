import { routing, type Locale } from '@/i18n/routing';
import { places } from './nearby-data';

export { places };
export const nearbyLocales = routing.locales;
export type { Locale };

export const nearbyLabels = {
  en: { title: 'Places to visit in Roatán', link: 'Explore nearby attractions', home: 'Home', map: 'Open in Google Maps', reviews: 'Visitor ratings and reviews', info: 'Visitor information', getting: 'Getting there from the cruise port', visit: 'How to visit', source: 'Visitor information and bookings', related: 'Explore more of Roatán', operator: 'Operator', area: 'Area', hours: 'Hours and admission', faq: 'Frequently asked questions', port: 'Start at your ship’s terminal and agree on the return pickup before you leave. Use the ship’s all-aboard time to plan the return.' },
  es: { title: 'Lugares para visitar en Roatán', link: 'Explora los atractivos cercanos', home: 'Inicio', map: 'Abrir en Google Maps', reviews: 'Valoraciones y opiniones de visitantes', info: 'Información para la visita', getting: 'Cómo llegar desde el puerto de cruceros', visit: 'Cómo organizar la visita', source: 'Información y reservas', related: 'Explora más lugares de Roatán', operator: 'Entidad gestora', area: 'Zona', hours: 'Horarios y entradas', faq: 'Preguntas frecuentes', port: 'Sal desde la terminal donde atraca tu barco y acuerda la recogida para el regreso. Planifica la vuelta según la hora límite de embarque.' },
  zh: { title: '罗阿坦岛周边景点', link: '探索周边景点', home: '首页', map: '在 Google 地图中打开', reviews: '游客评分与评价', info: '游览基础信息', getting: '从邮轮码头出发', visit: '游览建议', source: '游览资料与预订', related: '继续探索罗阿坦岛', operator: '管理主体', area: '所在区域', hours: '开放时间与门票', faq: '常见问题', port: '从船只实际停靠的码头出发，上车前约好返程接送点，并按船方公布的最晚登船时间安排返程。' },
} as const;

export type LocalText = readonly [string, string, string];
export function localize(value: LocalText, locale: Locale) {
  return value[nearbyLocales.indexOf(locale)];
}

export function mapSearch(name: string, area: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${area}, Roatán, Honduras`)}`;
}

export const portOfRoatanMap = 'https://www.google.com/maps/search/?api=1&query=Port%20of%20Roatan%20Cruise%20Terminal%2C%20Coxen%20Hole%2C%20Honduras';

export function nearbyMap(slug: string, name: string, area: string) {
  if (slug === 'port-of-roatan') return portOfRoatanMap;
  if (slug === 'diamond-rock') return 'https://www.google.com/maps/search/?api=1&query=16.41857%2C-86.32628';
  return mapSearch(name, area);
}

export const eastEndSlugs = ['diamond-rock', 'marble-hill', 'camp-bay-beach', 'paya-bay', 'jonesville-point-marina', 'jonesville', 'oak-ridge', 'calabash-bight', 'port-royal', 'santa-elena', 'punta-gorda'];
