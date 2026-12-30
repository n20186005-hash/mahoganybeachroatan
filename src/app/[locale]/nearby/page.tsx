import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildTopicMetadata } from '@/lib/topic-seo';
import { nearbyLabels, places, localize, type Locale } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale }> };

const description = [
  'Plan a Roatán cruise stop with independent guides to western beaches, wildlife parks and eastern coastal villages.',
  'Organiza tu escala en Roatán con guías de playas del oeste, parques naturales y pueblos de la costa oriental.',
  '按西部海滩、自然园区和东部海岸村落挑选罗阿坦岛邮轮停靠日的游览地点。',
] as const;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return buildTopicMetadata(locale, 'nearby', { metaTitle: nearbyLabels[locale].title, metaDescription: localize(description, locale) });
}

export default async function NearbyIndex({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 max-w-5xl mx-auto px-4 sm:px-6">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4">{nearbyLabels[locale].title}</h1>
        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>{localize(description, locale)}</p>
        <a className="inline-flex min-h-12 items-center mb-6 font-bold underline" href={`/${locale}/roatan-travel-map`}>
          {localize(['Roatán travel map · 5 routes', 'Mapa de Roatán · 5 rutas', '罗阿坦岛旅行地图 · 五条路线'], locale)}
        </a>
        <aside aria-labelledby="island-tour" className="mb-8 rounded-2xl border p-4 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
          <h2 id="island-tour" className="font-display text-2xl font-bold">
            {localize(['Optional private culture tour of Roatán', 'Tour cultural privado opcional por Roatán', '可选体验 · 罗阿坦岛私人文化游'], locale)}
          </h2>
          <p className="mt-3">{localize([
            'Have about four hours for a guided island outing? Stops may include French Harbour, Coxen Hole, West End, a chocolate factory and West Bay Beach. This paid tour does not grant entry to Mahogany Beach or the private port area.',
            '¿Dispones de unas cuatro horas para una visita guiada? Las paradas pueden incluir French Harbour, Coxen Hole, West End, una fábrica de chocolate y la playa de West Bay. Esta excursión de pago no da acceso a Mahogany Beach ni al recinto privado del puerto.',
            '想用约四小时跟着向导看海港与可可文化？行程可能包括弗伦奇港、科克森霍尔镇、西区、巧克力工厂和西湾海滩。这是付费岛游，不提供Mahogany Beach或私人港区的入场资格。',
          ], locale)}</p>
          <p className="mt-3">{localize([
            'Before booking, confirm the pickup point for your terminal, the stops included and the return time. Leave a buffer before your ship’s all-aboard deadline. For an independent visit, use the free map above and the guides below.',
            'Antes de reservar, confirma el punto de encuentro de tu terminal, las paradas incluidas y la hora de regreso. Deja margen antes de la hora límite de embarque. Para ir por libre, usa el mapa gratuito de arriba y las guías de abajo.',
            '预订前请核对所在码头的集合点、实际包含的站点和返程时间，给最晚登船时间留出余量。自行游览可免费使用上方地图和下方景点指南。',
          ], locale)}</p>
          <p className="mt-5 mb-2 text-sm">{localize([
            'Affiliate link. We may earn a commission if you book through Trip.com.',
            'Enlace de afiliado. Podemos recibir una comisión si reservas a través de Trip.com.',
            '以下为联盟链接。通过 Trip.com 预订，我们可能获得佣金。',
          ], locale)}</p>
          <a
            href={'https://hk.trip.com/things-to-do/detail/107135767/?Allianceid=7974128&SID=339471077&trip_sub1=&trip_sub3=D22931918'}
            rel="sponsored noopener noreferrer"
            target="_blank"
            className="inline-flex w-full sm:w-80 min-h-[64px] items-center justify-center rounded-xl bg-[#074b47] hover:bg-[#053834] px-4 py-3 text-center text-lg font-bold text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#db7910]"
          >
            {localize(['Check tour prices on Trip.com', 'Ver precios del tour en Trip.com', '前往 Trip.com 查看岛游价格'], locale)}
          </a>
        </aside>
        <ul className="grid sm:grid-cols-2 gap-4">
          {places.map((place) => (
            <li key={place.slug}>
              <a href={`/${locale}/nearby/${place.slug}`} className="block h-full rounded-xl p-5 hover:shadow-md" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
                <h2 className="font-display text-xl font-semibold mb-2" style={{ color: 'var(--accent)' }}>{localize(place.name, locale)}</h2>
                <p style={{ color: 'var(--text-secondary)' }}>{localize(place.intro, locale)}</p>
              </a>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
