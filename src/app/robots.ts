import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin/',
          '/private/',
          '/api/',
          '/peru-grand-travel',
          '/peru-grand-travel/',
          '/jisa-adventure',
          '/jisa-adventure/',
        ],
      },
    ],
    sitemap: 'https://jairosaul.com/sitemap.xml',
    host: 'https://jairosaul.com',
  };
}
