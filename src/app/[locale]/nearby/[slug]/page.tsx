import { setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildTopicBreadcrumbSchema, buildTopicFaqSchema, buildTopicMetadata } from '@/lib/topic-seo';
import { BASE_URL } from '@/lib/site';
import { perspective, practicalQuestions, stewardship, visitHeadings } from '@/lib/nearby-editorial';
import { localContext } from '@/lib/nearby-context';
import { visitorArea, visitorHeadings, visitorProfile } from '@/lib/nearby-visit';
import { nearbyRating } from '@/lib/nearby-ratings';
import { nearbyLabels, places, localize, nearbyMap, eastEndSlugs, type Locale } from '@/lib/nearby';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();
  const metadata = buildTopicMetadata(locale, `nearby/${slug}`, {
    metaTitle: `${localize(place.name, locale)} | Roatán`,
    metaDescription: localize(place.intro, locale),
  });
  if (metadata.openGraph && place.photo) metadata.openGraph.images = [place.photo.src];
  return metadata;
}

export default async function NearbyPlace({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = places.find((entry) => entry.slug === slug);
  if (!place) notFound();

  const labels = nearbyLabels[locale];
  const name = localize(place.name, locale);
  const intro = localize(place.intro, locale);
  const guide = visitHeadings[locale];
  const headings = visitorHeadings[locale];
  const profile = visitorProfile(slug);
  const area = visitorArea(place.area, locale);
  const hours = localize(place.hours ?? profile.hours, locale);
  const ticket = localize(profile.ticket, locale);
  const context = localize(profile.history ?? localContext[slug], locale);
  const address = locale === 'zh' ? `洪都拉斯 · 湾群岛 · ${area}` : `${area}, Roatán, ${locale === 'es' ? 'Islas de la Bahía' : 'Bay Islands'}, Honduras`;
  const management = stewardship(slug, place.operator);
  const observation = localize(perspective[slug], locale);
  const map = nearbyMap(slug, place.name[0], place.area);
  const rating = nearbyRating(slug, locale);
  const questions = {
    en: ['What’s the best way to get there?', 'What should I do first?', 'When should I head back to the ship?'],
    es: ['¿Cuál es la mejor forma de llegar?', '¿Por dónde empiezo la visita?', '¿Cuándo debería volver al barco?'],
    zh: ['怎么前往景点？', '到达后先游览哪里？', '什么时候该返回邮轮？'],
  }[locale];
  const answers = [localize(place.transport, locale), localize(place.advice, locale), labels.port];
  const faq = [
    ...questions.map((q, index) => ({ q, a: answers[index] })),
    ...[...practicalQuestions(slug, place.operator), ...profile.faq].map(({ q, a }) => ({ q: localize(q, locale), a: localize(a, locale) })),
  ];
  const eastIndex = eastEndSlugs.indexOf(slug);
  const related = eastIndex === -1
    ? places.filter((entry) => entry.area === place.area && entry.slug !== slug).slice(0, 4)
    : eastEndSlugs.slice(Math.max(0, eastIndex - 2), eastIndex + 3)
      .flatMap((id) => places.filter((entry) => entry.slug === id && id !== slug));
  const url = `${BASE_URL}/${locale}/nearby/${slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name,
    url,
    description: intro,
    hasMap: map,
    image: place.photo ? `${BASE_URL}${place.photo.src}` : undefined,
    address: {
      '@type': 'PostalAddress',
      addressLocality: place.area,
      addressRegion: 'Islas de la Bahía',
      addressCountry: 'HN',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildTopicBreadcrumbSchema(locale, `nearby/${slug}`, name)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildTopicFaqSchema({ faq })) }} />
      <Header />
      <main className="pt-24 pb-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 space-y-8" style={{ color: 'var(--text-secondary)' }}>
          <nav className="text-sm" style={{ color: 'var(--accent)' }} aria-label={labels.title}>
            <a href={`/${locale}`}>{labels.home}</a>
            <span aria-hidden="true"> / </span>
            <a href={`/${locale}/nearby`}>{labels.title}</a>
          </nav>
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>{name}</h1>
            <p className="text-lg leading-relaxed mb-3">{localize(profile.kind, locale)} · {area}</p>
            {rating && <p className="mb-2"><a className="underline" href={rating.source}>{rating.label}</a></p>}
            <p className="text-sm mb-4">{hours}</p>
            <a href={map} className="underline mr-5" style={{ color: 'var(--accent)' }}>{labels.map}</a>
            {slug === 'port-of-roatan' && (
              <a href={`/${locale}/isla-tropicale-roatan`} className="underline" style={{ color: 'var(--accent)' }}>Isla Tropicale (Mahogany Bay)</a>
            )}

          </div>
          {place.photo && (
            <figure>
              <img src={place.photo.src} alt={place.photo.caption ? localize(place.photo.caption, locale) : name} width={place.photo.width} height={place.photo.height} className="rounded-xl w-full h-auto" />
              <figcaption className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
                {place.photo.caption && <span className="block">{localize(place.photo.caption, locale)}</span>}
                <a className="underline" href={place.photo.source}>{{ en: 'Photo source', es: 'Fuente de la foto', zh: '照片来源' }[locale]}</a>
              </figcaption>
            </figure>
          )}
          <section className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
            <h2 className="font-display text-2xl font-semibold mb-3">{locale === 'zh' ? `${guide.about}${name}` : `${guide.about} ${name}`}</h2>
            <p>{localize(management.text, locale)}</p>
            <p className="mt-2 text-sm"><a className="underline" href={management.source ?? place.source}>{guide.localSource}</a></p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.explore}</h2>
            <p>{intro}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.visit}</h2>
            <p>{localize(place.advice, locale)}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.info}</h2>
            <dl className="rounded-xl p-5 grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-x-6 gap-y-3" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
              <dt className="font-semibold">{headings.name}</dt><dd>{name}</dd>
              <dt className="font-semibold">{headings.type}</dt><dd>{localize(profile.kind, locale)}</dd>
              <dt className="font-semibold">{headings.location}</dt><dd>{address}</dd>
              {place.operator && <><dt className="font-semibold">{labels.operator}</dt><dd>{place.operator}</dd></>}
              <dt className="font-semibold">{headings.hours}</dt><dd><a className="underline" href="#opening-hours">{hours}</a></dd>
              <dt className="font-semibold">{headings.tickets}</dt><dd><a className="underline" href="#admission">{headings.tickets}</a></dd>
            </dl>
          </section>
          <section id="opening-hours" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.hours}</h2>
            <p>{hours}</p>
          </section>
          <section id="admission" className="scroll-mt-24">
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.tickets}</h2>
            <p>{ticket}</p>
            <p className="mt-2"><a className="underline" href={profile.booking ?? place.source}>{labels.source}</a></p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.transport}</h2>
            <p>{localize(place.transport, locale)}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.highlights}</h2>
            <h3 className="font-semibold mb-2">{headings.history}</h3>
            <p>{context}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{guide.route}</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>{localize(profile.arrival, locale)}</li>
              <li>{localize(place.advice, locale)}</li>
              <li>{labels.port}</li>
            </ol>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.rules}</h2>
            <p>{localize(profile.rules, locale)}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.photos}</h2>
            <p>{observation}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.stay}</h2>
            <p>{localize(profile.stay, locale)}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.reviews}</h2>
            {rating && <p className="mb-2"><a className="underline" href={rating.source}>{rating.label}</a></p>}
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{headings.liveReviews}</a>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{headings.directions}</h2>
            <p className="mb-2">{address}</p>
            <a href={map} className="underline" style={{ color: 'var(--accent)' }}>{labels.map}</a>
            <p className="mt-2"><a href={place.source} className="underline" style={{ color: 'var(--accent)' }}>{labels.source}</a></p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.faq}</h2>
            <div className="space-y-3">
              {faq.map(({ q, a }) => (
                <details key={q} className="rounded-xl p-4" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
                  <summary className="cursor-pointer font-semibold">{q}</summary>
                  <p className="mt-2">{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section>
            <h2 className="font-display text-2xl font-semibold mb-3">{labels.related}</h2>
            <ul className="space-y-2" style={{ color: 'var(--accent)' }}>
              {related.map((entry) => <li key={entry.slug}><a className="hover:underline" href={`/${locale}/nearby/${entry.slug}`}>{localize(entry.name, locale)}</a></li>)}
              <li><a className="hover:underline" href={`/${locale}/nearby`}>{labels.title}</a></li>
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
