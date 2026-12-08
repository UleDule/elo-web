import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/app/site/config'

// /robots.txt: alt er åpent for alle, også for AI-søk (GPTBot, ClaudeBot,
// PerplexityBot og lignende). Ingen roboter er stengt ute.
// Invitasjonssidene holdes ute av søk med noindex i selve siden, ikke her: en
// robot må få lese siden for å se noindex.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
