# Third-party SEO source snapshot

This orphan branch contains a sanitized source snapshot for SEO review and optimization.
It has no parent commit history.

Included:

- Vue pages, components, styles and public assets
- Localized website copy and the existing static news snapshot
- SSR/prerendering, metadata, canonical/hreflang, structured data, robots and sitemap generation
- SEO verification and local static preview scripts

Excluded or disabled:

- Environment-specific API addresses and private infrastructure details
- Runtime business APIs, authentication and cross-application SSO
- Gateway request/response encryption and key-management implementation
- News synchronization, internal publishing service, cloud credentials and deployment automation
- Database/i18n SQL generation and repository-local agent tooling

The disabled integrations return empty data or no-op results. They are outside the SEO review scope.
Use `.env.example` only for public site metadata values. Never add credentials or private endpoints.

The generated `robots.txt` explicitly allows PerplexityBot, GPTBot and ClaudeBot, followed by a wildcard rule that allows other public crawlers. The SEO checker verifies the complete generated file. CDN bot controls or response transformations can still block a crawler or alter the online file, so verify the production response separately.

Useful commands:

```bash
npm install
npm run build
npm run check:seo
npm run preview
```
