# IPTV Fire TV Stick

Site oficial **IPTV Fire TV Stick** (`https://iptvfiretvstick.site`) — desenvolvido com TanStack Start, React 19, Tailwind CSS v4 e Nitro para deploy em produção via Docker/Easypanel.

## Stack & Recursos
- **Framework:** TanStack Start + TanStack Router (SSR com Nitro `node-server`)
- **Estilização:** Tailwind CSS v4 — tema *Charcoal & Electric Flame-Orange + Violet Tech Dark Mode*
- **SEO Técnico & GEO:** Meta tags completas, canonical por página, JSON-LD (`Organization`, `WebSite`, `WebPage` com Speakable, `Product`/`AggregateOffer` + `AggregateRating`, `OfferCatalog`, `HowTo`, `FAQPage`, `BlogPosting`, `ItemList`, `ContactPage`, `BreadcrumbList`), `sitemap.xml`, `rss.xml`, `robots.txt`, `llms.txt` e `llms-full.txt`
- **Performance:** Imagens 100% WebP com dimensões explícitas, lazy-loading e conjunto completo de favicons

## Build de Produção
```powershell
$env:NITRO_PRESET='node-server'; npx vite build
```
