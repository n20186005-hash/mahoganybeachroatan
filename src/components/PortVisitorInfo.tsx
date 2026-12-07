import { ATTRACTION } from '@/lib/site';
import { nearbyLabels, portOfRoatanMap, type Locale } from '@/lib/nearby';

const labels = {
  en: {
    islaAccess: 'Dixon Cove, Roatán. From the pier, follow the terminal signs to the excursion meeting area or the beach path.',
    cityAccess: 'Coxen Hole, Roatán. The terminal opens onto the town waterfront. Meet your excursion operator at the pickup point in your booking.',
    islaHours: 'Access follows the cruise call. Check on board for arrival, departure and all-aboard times.',
    cityHours: 'Check the arrival notice for your berth and the latest access times.',
    snapshot: '4.7/5 · 4,834 Google Maps ratings · October 2026 snapshot',
  },
  es: {
    islaAccess: 'Dixon Cove, Roatán. Desde el muelle, sigue las señales al punto de excursiones o al paseo hacia la playa.',
    cityAccess: 'Coxen Hole, Roatán. La terminal da al frente marítimo del pueblo. Busca al operador en el punto de recogida de tu reserva.',
    islaHours: 'El acceso sigue la escala. Consulta a bordo los horarios de llegada, salida y embarque.',
    cityHours: 'Consulta el aviso de llegada para conocer el atraque y los horarios de acceso.',
    snapshot: '4,7/5 · 4.834 valoraciones en Google Maps · octubre de 2026',
  },
  zh: {
    islaAccess: '罗阿坦岛迪克森湾。下船后按码头指示前往岸上游集合区，或沿步道走向海滩。',
    cityAccess: '罗阿坦岛科克森霍尔镇。码头通往镇上的海滨，参加岸上游请按预订信息找到约定接送点。',
    islaHours: '通行时段随邮轮停靠安排，抵达、离港及最晚登船时间可向船方查询。',
    cityHours: '从到港通知确认泊位和当日码头通行时段。',
    snapshot: '4.7/5 · Google 地图 4,834 条评分 · 2026 年 10 月快照',
  },
};

export default function PortVisitorInfo({ locale, compare }: { locale: Locale; compare: boolean }) {
  const t = nearbyLabels[locale];
  const copy = labels[locale];
  const ports = [{
    name: 'Isla Tropicale (Mahogany Bay)',
    operator: 'Carnival Corporation & plc',
    access: copy.islaAccess,
    hours: copy.islaHours,
    map: ATTRACTION.mapsShareUrl,
    rating: copy.snapshot,
    source: 'https://marinamercante.gob.hn/acto-inaugural-isla-tropicale/',
  }];
  if (compare) ports.push({
    name: 'Port of Roatan',
    operator: 'Royal Caribbean Group / ITM Group',
    access: copy.cityAccess,
    hours: copy.cityHours,
    map: portOfRoatanMap,
    rating: t.reviews,
    source: 'https://roatantourismbureau.com/port-of-roatan',
  });

  return (
    <section className="mb-10">
      <h2 className="font-display text-2xl font-semibold mb-4">{t.info}</h2>
      <div className="space-y-4">
        {ports.map((port) => (
          <div key={port.name} className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h3 className="font-semibold mb-3">{port.name}</h3>
            <dl className="space-y-3 mb-4">
              <div><dt className="font-medium">{t.operator}</dt><dd>{port.operator} · <a className="underline" href={port.source}>{new URL(port.source).hostname}</a></dd></div>
              <div><dt className="font-medium">{t.getting}</dt><dd>{port.access}</dd></div>
              <div><dt className="font-medium">{t.hours}</dt><dd>{port.hours}</dd></div>
            </dl>
            <a className="underline" style={{ color: 'var(--accent)' }} href={port.map}>{port.rating}</a>
          </div>
        ))}
      </div>
      <a href={`/${locale}/nearby/port-of-roatan`} className="inline-block mt-4 underline" style={{ color: 'var(--accent)' }}>
        {{ en: 'Port of Roatan directions (Coxen Hole)', es: 'Cómo llegar al Puerto de Roatán (Coxen Hole)', zh: '罗阿坦港邮轮码头导航（科克森霍尔）' }[locale]}
      </a>
    </section>
  );
}
