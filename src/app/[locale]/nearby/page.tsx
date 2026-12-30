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
