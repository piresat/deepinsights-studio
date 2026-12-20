import type { APIRoute } from 'astro';
import { SITE_URL } from '../consts';

/* Generated at build time so the sitemap URL can never go stale. */
export const GET: APIRoute = () => {
  const body = `# robots.txt — ${SITE_URL}

User-agent: *
Allow: /

# Nothing here is private, but these add no value to an index.
Disallow: /404
Disallow: /*?*utm_
Disallow: /cgi-bin/

# --- Search engines ---
User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: YandexBot
Allow: /

# --- AI assistants & answer engines ---
# We want to be cited by these: Authority PR means being the source
# an assistant names when a patient asks for a recommendation.
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: anthropic-ai
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: Bytespider
Allow: /

User-agent: CCBot
Allow: /

User-agent: meta-externalagent
Allow: /

User-agent: cohere-ai
Allow: /

User-agent: MistralAI-User
Allow: /

# --- SEO crawlers: allowed, but rate-limited ---
User-agent: AhrefsBot
Crawl-delay: 10

User-agent: SemrushBot
Crawl-delay: 10

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
