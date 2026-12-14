import type { APIRoute } from 'astro';
import { pathByLocale } from '../content';

export const GET: APIRoute = ({ site }) => {
    const urls = Object.values(pathByLocale).map((path) => new URL(path, site).href);
    const alternates = Object.entries(pathByLocale)
        .map(
            ([language, path]) =>
                `<xhtml:link rel="alternate" hreflang="${language}" href="${new URL(path, site).href}" />`,
        )
        .join('');
    const entries = urls.map((url) => `<url><loc>${url}</loc>${alternates}</url>`).join('');

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`,
        { headers: { 'Content-Type': 'application/xml' } },
    );
};
