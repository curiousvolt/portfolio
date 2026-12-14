import type { APIRoute } from 'astro'
import { SITE } from '@/consts'

const getRobotsTxt = (sitemapURL: URL) => `
User-agent: *
Allow: /

# Block access to private directories (if any exist)
Disallow: /temp/

# Sitemap location (single canonical sitemap)
Sitemap: ${sitemapURL.href}

# Additional information
# Host: ${SITE.href}
`

export const GET: APIRoute = ({ site }) => {
  const sitemapURL = new URL('sitemap.xml', site ?? SITE.href)
  return new Response(getRobotsTxt(sitemapURL).trimStart(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
