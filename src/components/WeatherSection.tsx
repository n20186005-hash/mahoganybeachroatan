import { useTranslations } from 'next-intl';

export default function WeatherSection() {
  const t = useTranslations('weather');
  return (
    <section id="weather" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>{t('subtitle')}</p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <div className="rounded-2xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)' }}>
          <p>{t('guidance')}</p>
          <a href="https://cenaos.copeco.gob.hn/" className="mt-3 inline-flex items-center min-h-12 font-bold underline underline-offset-4">
            {t('official')}
          </a>
        </div>
      </div>
    </section>
  );
}
