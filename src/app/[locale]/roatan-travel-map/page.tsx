import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildTopicMetadata } from '@/lib/topic-seo';
import { nearbyLabels, places, localize, type LocalText, type Locale } from '@/lib/nearby';
import { guide } from './guide';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return buildTopicMetadata(locale, 'roatan-travel-map', {
    metaTitle: localize(guide.metaTitle, locale),
    metaDescription: localize(guide.metaDescription, locale),
  });
}

function placeFor(slug: string) {
  const place = places.find(p => p.slug === slug);
  if (!place) throw new Error('Missing Roatán stop ' + slug);
  return place;
}

export default async function TravelMap({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = (value: LocalText) => localize(value, locale);
  const labels = nearbyLabels[locale];
  const link = 'inline-flex items-center min-h-12 underline underline-offset-4 font-semibold';
  return (
    <>
      <Header />
      <main className="pb-16 leading-relaxed [overflow-wrap:anywhere]">
        <div className="bg-[#123e49] text-white pt-28 pb-10 px-4">
          <div className="max-w-5xl mx-auto">
            <a className={link} href={`/${locale}/nearby`}>← {labels.title}</a>
            <h1 className="font-display text-4xl sm:text-5xl my-5 font-bold" style={{ color: 'white' }}>{t(guide.title)}</h1>
            <p className="max-w-3xl text-lg">{t(guide.intro)}</p>
          </div>
        </div>
        <div className="max-w-5xl mx-auto px-4">
          <figure id="routes" className="my-8 scroll-mt-24">
            <figcaption className="mb-5">{t(guide.caption)} {t(guide.timing)}</figcaption>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {guide.routes.map(({ title, stops, points, shore, color, hours }, i) => (
                <a key={i} href={`#route-${i}`} className="rounded-2xl overflow-hidden bg-[#fff9ed] text-[#163e44] hover:underline focus-visible:outline-4">
                  <svg role="img" aria-label={stops.map(s => t(placeFor(s.slug).name)).join(' → ')}
                    width="280" height="148" viewBox="0 0 280 148" className="w-full h-auto">
                    <rect width="280" height="148" fill="#d7f0f1" />
                    <path d={shore} fill="#fff9ed" stroke="#639692" strokeWidth="2" />
                    <path d="M14 29l5-14 5 14-5-3z" fill="#163e44" />
                    <text x="19" y="43" fontSize="12" textAnchor="middle">N</text>
                    <polyline fill="none" points={points.map(p => p.join(',')).join(' ')} stroke={color} strokeDasharray="6 4" strokeWidth="3" />
                    {points.map(([x,y], j) => (
                      <g key={j}>
                        <circle cx={x} cy={y} r="15" fill={color} stroke="white" strokeWidth="2" />
                        <text x={x} y={y+5} textAnchor="middle" fill="white" fontWeight="bold">{j+1}</text>
                      </g>
                    ))}
                  </svg>
                  <div className="px-4 pb-5">
                    <strong style={{ color }}>{t(title)} · {hours} {locale === 'zh' ? '小时' : 'h'} ↓</strong>
                    {stops.map(({ slug }, j) => <div key={slug}>{j+1}. {t(placeFor(slug).name)}</div>)}
                  </div>
                </a>
              ))}
            </div>
          </figure>
          {guide.routes.map(({ title, lead, stops, color }, i) => (
            <section key={i} id={`route-${i}`} className="scroll-mt-24 border-t-4 py-7" style={{ borderColor: color }}>
              <h2 className="font-display text-2xl font-bold mb-3">{t(title)}</h2>
              <p>{t(lead)}</p>
              <ol className="grid md:grid-cols-3 gap-4 mt-5">
                {stops.map(({ slug, minutes, note }, j) => (
                  <li key={slug} className="rounded-xl p-4" style={{ background: 'var(--card-bg)' }}>
                    <a className={link} href={`/${locale}/nearby/${slug}`}>{j+1}. {t(placeFor(slug).name)}</a>
                    <div className="font-bold mb-2">{minutes} {locale === 'zh' ? '分钟' : 'min'}</div>
                    <p>{t(note)}</p>
                  </li>
                ))}
              </ol>
              <a className={link} href="#routes">↑ {t(guide.back)}</a>
            </section>
          ))}
          <h2 className="text-2xl font-bold">{t(guide.tipsTitle)}</h2>
          {guide.tips.map((tip, i) => <p key={i} className="mt-3">{t(tip)}</p>)}
          <h2 className="mt-8 text-2xl font-bold">{labels.faq}</h2>
          {guide.faq.map(({ q, a }, i) => (
            <div key={i} className="mt-5">
              <h3 className="font-bold">{t(q)}</h3>
              <p>{t(a)}</p>
            </div>
          ))}
          <a className={link} href={`/${locale}/roatan-cruise-ports`}>{t(guide.ports)}</a>
          <h2 className="mt-8 text-2xl font-bold">{t(guide.sourcesTitle)}</h2>
          <div className="flex flex-wrap gap-x-5">
            {guide.sources.map(({ url, label }) => <a key={url} className={link} href={url}>{t(label)}</a>)}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
