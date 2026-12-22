# Sell Profit Tools (sellprofittools.com): audit 2026-12-22

Brand name: **Sell Profit Tools** (never "Norvia Tools"). Owner: GBG. Executor: Muse.
Niche: **online sellers' fee and profit tools only.** No VAT, tax, zakat or other niches on this domain.
Source code: on Muse's machine; to be pushed to `main` of this repo (task M1).

## Live status (checked 2026-12-22 by Claude, via live fetch)

| Item | Finding | Label |
|---|---|---|
| Homepage tools | 21 calculators listed | ACTUAL |
| Sitemap | 30 URLs: 25 tools + home + about/contact/privacy/terms; no `lastmod` | ACTUAL |
| Not linked from homepage | eu-, usa-, uk-landed-cost-calculator, product-link-profit-calculator (in sitemap only) | ACTUAL |
| Google index | 6 pages appear in a `site:` search (home, privacy, terms, about, break-even, import landed cost). Earlier note said 0 | ACTUAL |
| AdSense | `ca-pub-3205674694887038` meta present; review status UNKNOWN | ACTUAL / UNKNOWN |
| Visitors | ~1-2 a day (GA4, note of 2026-12-15) | ACTUAL (old) |

## SEO problems found on tool pages (checked on /tools/ebay-fee-calculator/)

| # | Problem | Why it matters |
|---|---|---|
| P1 | **H1 is the homepage H1** ("Know your real profit before you list.") on every tool page; the tool name is only an H2 | Google sees every tool page as the same page; it already shows the homepage text as the snippet for tool pages |
| P2 | Every tool page carries the full 21-tool grid and the product-link checker above/around the tool | Near-duplicate pages (~4,400 words of shared template) |
| P3 | `og:title`, `og:description`, `twitter:*` are the homepage values on every tool page (and say "Twenty-one") | Wrong previews when shared on WhatsApp, Facebook, X, Pinterest |
| P4 | JSON-LD on tool pages is only `WebSite` | No `WebApplication` or `FAQPage` schema, although FAQs exist on the page |
| P5 | Sitemap has no `lastmod` | Google re-crawls less reliably |
| P6 | 4 tools missing from homepage | Fewer internal links, slower indexing |

Good already: unique `<title>`, unique meta description, canonical URL per page, FAQ content, maths shown.

## Demand data (Semrush, 2026-12-22, monthly searches)

Full file: `keywords_2026-12-22.csv`. Biggest gaps and wins:

| Keyword | Market | Searches/mo | Difficulty | Site has it? |
|---|---|---|---|---|
| invoice generator | UK | 60,500 | **7** | No -> built: `new_tools/invoice-generator/` |
| invoice generator | US | 450,000 | 65 | No -> same tool |
| vat calculator | UK | 135,000 | 53 | Off-niche: goes to its own VAT domain, not here |
| sales tax calculator | US | 90,500 | 48 | Off-niche: tax tools get their own domain |
| margin calculator | US / UK | 90,500 / 27,100 | 67 / 68 | Yes as profit-margin; retarget title |
| ebay fee calculator | US | 27,100 | **16** | Yes; easiest big win, fix P1-P4 first here |
| discount calculator | US | 27,100 | 44 | Yes |
| markup calculator | US / UK | 14,800 / 1,600 | 29 / **11** | Yes as pricing-markup; retarget title |
| paypal fee calculator | US / UK | 12,100 / 3,600 | 47 / 25 | No (next batch) |
| roas calculator | US | 1,300 | 20 | Yes; CPC $20.80 (valuable ad clicks) |

## Files in this folder

| File | What | Who |
|---|---|---|
| `keywords_2026-12-22.csv` | Demand data | Claude |
| `new_tools/invoice-generator/index.html` | New tool, tested in Chromium (7 checks) | Claude built, Muse deploys |
| `seo/tool_page_fixes.md` | Exact H1, title, meta, OG text for 8 tools | Claude wrote, Muse applies |
| `MUSE_TASKS.md` | Ordered task list with done-checks | Muse |
