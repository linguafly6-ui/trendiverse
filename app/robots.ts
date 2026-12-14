import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/constants'

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/articles/", "/astrologia/", "/segunda-mano/", "/conciertos/", "/tools/"] }, sitemap: (SITE_URL.endsWith("/") ? SITE_URL.slice(0, -1) : SITE_URL) + "/sitemap.xml" }
}
