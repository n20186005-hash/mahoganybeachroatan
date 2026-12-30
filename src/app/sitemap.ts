import { MetadataRoute } from 'next';
import { places, nearbyLocales } from '@/lib/nearby';
import { BASE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BASE_URL;
  const routes = ['', '/privacy-policy', '/terms-of-service', '/cookie-settings'];
  const topicRoutes = ['/roatan-travel-map', '/roatan-cruise-ports', '/isla-tropicale-roatan', '/nearby', ...places.map(({ slug }) => `/nearby/${slug}`)];

  const sitemap: MetadataRoute.Sitemap = [];

  for (const locale of nearbyLocales) {
    for (const route of routes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : 0.5,
      });
    }
    for (const route of topicRoutes) {
      sitemap.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
  }

  return sitemap;
}
