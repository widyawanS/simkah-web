/**
 * src/pages/sitemap-kua.xml.ts
 * FASE 1 AdSense (2026-12-14): sitemap pSEO dimatikan.
 * Sebelumnya endpoint ini mendaftarkan 7.285 URL kecamatan template ke
 * Google dengan lastmod selalu hari ini. Sekarang 410 Gone supaya Google
 * membuang sitemap dan URL-URL di dalamnya dari indeks.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = () => {
  return new Response('Gone', {
    status: 410,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex',
    },
  });
};
