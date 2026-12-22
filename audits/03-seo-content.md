# Bot 3 — SEO / Content Audit: Sell Profit Tools (sellprofittools.com)

- **Date:** 13 Dec 2026 · **Scope:** audit only, no site files edited · **Pages audited:** 24 HTML files (home, 18 tools, about/contact/privacy/terms, 404) + sitemap.xml, robots.txt, og-image.svg
- **Method:** systematic parse of every page (title/meta/canonical/OG/Twitter/H1–H3/JSON-LD/internal links/word count) + diff of tool pages vs home + inspection of the JS `TOOLS` data (seoT/seoD/FAQs) and render functions. Site is not live; Google verification is deferred per owner and was **not** done. No search-volume data was available — keyword priorities below are by intent/commercial proximity, **not** invented volumes.

## Score: 42 / 100 (as-is, pre-launch)

| Area | Score | Why |
|---|---|---|
| Indexability / canonicals | 5/20 | All 18 tool pages canonicalise to the homepage — they will be consolidated away, not indexed as tools |
| Titles & meta descriptions | 15/20 | Unique on every page, mostly good length; a few keyword/intent misses, home too long |
| Headings & content uniqueness | 5/20 | Identical H1 and identical static body (465 words) on home + all 18 tools; unique content is JS-only and thin |
| Internal linking | 1/10 | **Zero** crawlable `<a href="/tools/…">` links anywhere; grid/related/footer are JS `<button>`s |
| Structured data | 2/10 | Only a bare `WebSite` block; no WebApplication, FAQPage or BreadcrumbList anywhere |
| OG / Twitter | 5/10 | Present on home+tools but generic/identical, `og:image` points to a file that does not exist, no `twitter:image`, absent on trust pages |
| Sitemap & robots | 9/10 | Sitemap exactly matches the 23 real URLs; robots correct. No `lastmod` |
| **Total** | **42/100** | Fixing the P0 items below (no new content needed) should take this to ~75–80; adding the content blocks in §6 to the P1 tools, ~85. This is an on-page/technical readiness score, not a ranking prediction — a new domain still needs links and time. |

**Verdict in one line:** the meta layer and the underlying FAQ/formula content are genuinely good, but as built the 18 tool pages are 18 copies of the homepage that all tell Google "index the homepage instead" — launch like this and you have a 1-page site for SEO purposes.

---

## 1. Issues ranked

### P0 — fix before launch (indexation blockers)

1. **Every tool page canonicalises to home.** All 18 `tools/*/index.html` contain `<link rel="canonical" href="https://sellprofittools.com/" />` (copied from home; only title, meta description, `og:url` and the JS `state.tool` default differ per page — verified by diff). Google will treat the sitemap's 18 tool URLs as duplicates of `/` and index ~1 page. **Fix:** self-referencing canonical per tool (snippet §5.1).
2. **Tool bodies are byte-identical duplicates.** Static visible text is the same 465 words, same H1 ("Know your real profit before you list."), same H2s on home + all 18 tools. The only per-tool content (name as JS-rendered H2, inputs, formula, 3 FAQs) appears after JS runs, for the one pre-selected tool. Google does render JS, but combined with (1) there is no unique, indexable tool page. **Fix:** per-tool static H1 + intro + formula + FAQ in the HTML itself (server-side/template at build time), JS only enhances the calculator. Minimum viable: static H1, 2–3 sentence intro, formula block and the existing 3 FAQs rendered into each tool's HTML.
3. **No crawlable internal links to any tool.** `grep` finds 0 `<a href="/tools/…">` in the whole site. Tool grid cards, "Related tools" and footer tool lists are `<button onclick>`; the only static internal links are about/contact/privacy/terms. Tool pages are orphans except for the sitemap — no PageRank flow, no anchor-text signals, weak discovery. **Fix:** real `<a>` elements (snippet §5.4); keep JS enhancement on click if desired, but href must be the tool URL.
4. **`og:image` is a 404.** 19 pages reference `https://sellprofittools.com/og-image.png`; the folder contains only `og-image.svg`. Facebook/X/WhatsApp previews will show no image (and SVG og:images are not reliably rendered by those platforms anyway). **Fix:** export the SVG design to a real 1200×630 PNG at `/og-image.png`; add `twitter:image` (currently missing on all pages).
5. **Visible dev/SEO placeholder box on every tool.** The rendered calculator shows users "Search listing for this page (SEO) … (planned) … FAQ schema + internal links below" — neither the FAQ schema nor the internal links exist. Remove before launch (thin/duplicate-content and trust issue; it also exposes the seoT/seoD strings, which differ from the actual `<title>`/meta in the head — see §2).

### P1 — fix at launch

6. **Privacy canonical points to a non-existent URL:** `/privacy/` declares canonical `https://sellprofittools.com/privacy-policy/` (no such folder; footer links `/privacy/`). Self-canonicalise to `/privacy/`.
7. **404 page has a canonical** to `/page-not-found/` and no `noindex`. Remove the canonical, add `<meta name="robots" content="noindex">`, and link the top 4–6 tools (currently only home).
8. **No structured data beyond `WebSite`** (which itself lacks `url`/`publisher`). No `WebApplication`/`SoftwareApplication`, no `FAQPage` despite 54 real FAQs, no `BreadcrumbList`, no `Organization`. Snippets §5.2–5.3. Do **not** add `aggregateRating` — there are no reviews; fake ratings risk a manual action.
9. **OG/Twitter identical and generic on all 19 pages** (same og:title/description; only og:url varies). Shares of the Etsy calculator will preview as the generic homepage. Per-tool OG from the same strings as title/meta (snippet §5.1). About/contact/privacy/terms have no OG/Twitter at all.
10. **Share link to a non-existent page:** the live product check shares `https://sellprofittools.com/tools/live-product-check/` — no such folder, not in sitemap. Either create that page (it's a genuinely linkable feature — recommended, see §7) or point the share URL at `/`.
11. **Empty favicon** (`<link rel="icon" href="data:," />`) — no brand icon in SERPs/tabs. Add `favicon.svg` + `favicon.ico` + apple-touch-icon.
12. **Thin trust pages / E-E-A-T:** about 55 words, contact 32, privacy 63, terms 43; no named owner/author, no outbound citations to the official Amazon/Etsy/eBay fee pages the presets come from, contact page admits the mailbox "works once email is set up". For YMYL-adjacent money maths, add: who runs it, how fees are checked + date, links to official fee schedules, a fee-changelog. Set up `hello@sellprofittools.com` before launch or remove the note.

### P2 — improve in first month

13. **Sitemap:** complete and accurate (23/23 URLs match folders exactly — good), but no `<lastmod>` and `changefreq weekly` on everything including privacy/terms. Google ignores changefreq/priority; add honest `lastmod` per URL and drop changefreq. Keep 404 out (it correctly is).
14. **Robots.txt is correct** (`Allow: /` is redundant but harmless; sitemap line correct). Pre-launch server checks still needed (cannot verify offline): www→non-www 301, http→https 301, `/tools/x` → `/tools/x/` trailing-slash consistency matching canonicals/sitemap.
15. **Homepage H1 has no keyword** ("Know your real profit before you list.") — fine as brand line if the title/H2 carry "e-commerce profit calculators"; currently H2s are "All tools" / "Check a product link…". Add one keyword-bearing H2 + 150–250 words of static copy listing what each category does, with real links.
16. **Every page ships all 18 tools' JS (~92 KB HTML × 19)** — acceptable now, but it's why bodies duplicate; the build-time templating in P0-2 should also trim per-page payload later. No `hreflang` needed (single language; currency selector ≠ locales). `lang="en"`, charset, viewport all correct. Zero `<img>` = no alt-text issues, but also no visual content to rank/share.

---

## 2. Titles & meta descriptions — per page

**What is already good:** every one of the 24 pages has a unique title and a unique meta description (no duplicates). Tool titles are 42–59 chars except two; tool metas 102–127 chars.

**Problems:**
- Home title 81 chars and meta 177 chars — both will truncate. Marketplace comparison title 89 chars, dimensional-weight 67 — truncate.
- 16 of 18 tool metas are <120 chars: not a penalty, but wasted SERP space — and ironically the **better, keyword-rich metas already exist** as `seoD` in the JS data (127–143 chars) but are only shown in the dev box, not used in `<head>`. Same for titles: head titles drop primary keywords that `seoT` has (Amazon head title omits "FBA"; "Ad Break-Even ROAS **Visual**" and "Daily Profit Goal **Tracker**" and "Profit Score **Badge Generator**" target words nobody searches — people search "calculator").
- Trust-page metas are boilerplate ("About — Sell Profit Tools, free profit calculators…", 70–79 chars).

**Ready-to-apply replacements** (lengths in brackets; metas = your existing `seoD` strings, titles = tightened `seoT`):

| Page | Title | Meta description |
|---|---|---|
| `/` | Free E-commerce Profit Calculators for Sellers | Sell Profit Tools (66) | Free profit calculators for Amazon, Etsy, eBay and Shopify sellers: marketplace fees, profit margin, landed cost, break-even and ROAS — full maths shown. (153) |
| `/tools/amazon-fba-fee-calculator/` | Amazon FBA Fee Calculator & Profit | Sell Profit Tools (54) | Calculate Amazon referral fees, FBA fulfilment costs and your real profit per unit. Free calculator with full fee breakdown for sellers. (136) |
| `/tools/etsy-fee-calculator/` | Etsy Fee Calculator — Fees Per Sale | Sell Profit Tools (55) | Work out Etsy listing, 6.5% transaction and payment processing fees, plus your profit per order. Free calculator for Etsy sellers. (130) |
| `/tools/ebay-fee-calculator/` | eBay Fee Calculator — Final Value Fee | Sell Profit Tools (57) | Calculate eBay final value fees (13.6% in most categories), per-order fees and your profit per sale. Free calculator for eBay sellers. (134) |
| `/tools/profit-margin-calculator/` | Profit Margin Calculator — Gross & Net | Sell Profit Tools (58) | Calculate gross margin, net margin, markup and profit from revenue and costs. Free profit margin calculator for online sellers. (127) |
| `/tools/import-landed-cost-calculator/` | Import Landed Cost Calculator | Sell Profit Tools (49) | Calculate the true landed cost per unit including freight, import duty, tax and brokerage. Free calculator for importers and Amazon sellers. (140) |
| `/tools/break-even-calculator/` | Break-Even Calculator for Sellers | Sell Profit Tools (53) | Calculate how many units you need to sell to break even, from fixed costs, price and variable cost. Free break-even calculator for sellers. (139) |
| `/tools/roas-calculator/` | ROAS Calculator — Return on Ad Spend | Sell Profit Tools (56) | Calculate ROAS, cost per order and break-even ROAS from ad spend, revenue and margin. Free ROAS calculator for e-commerce advertisers. (134) |
| `/tools/pricing-markup-calculator/` | Pricing Calculator — Cost + Margin | Sell Profit Tools (54) | Calculate the selling price you need from product cost, marketplace fees and target margin. Free pricing and markup calculator for sellers. (139) |
| `/tools/discount-calculator/` | Discount Calculator — Margin After Sale | Sell Profit Tools (59) | Calculate sale price, savings and profit margin after a discount, plus the extra volume needed to break even. Free discount calculator. (135) |
| `/tools/dimensional-weight-calculator/` | Dimensional Weight Calculator | Sell Profit Tools (49) | Calculate dimensional (volumetric) weight and billable shipping weight from package dimensions. Free calculator for e-commerce sellers. (135) |
| `/tools/marketplace-fee-comparison/` | Amazon vs eBay vs Etsy vs Shopify Fees | Sell Profit Tools (58) | Compare the same product's profit on Amazon, eBay, Etsy and Shopify side by side. Free marketplace fee comparison calculator for sellers. (137) |
| `/tools/profit-score-calculator/` | Profit Score Calculator — Score 0–100 | Sell Profit Tools (57) | Get a 0–100 Profit Score and grade for your product from margin, ROI, sales, returns and ad share. Free score badge generator for sellers. (138) |
| `/tools/product-winner-checker/` | Product Winner Checker — Worth Selling? | Sell Profit Tools (59) | Score a product idea on demand, margin, competition and trend to get a winner / test / skip verdict. Free product research checker for sellers. (143) |
| `/tools/price-psychology-tester/` | Charm Pricing Calculator — .99 vs Round | Sell Profit Tools (59) | Test charm pricing (.99, .95, .49) against round prices and see profit per sale at each. Free price psychology tester for online sellers. (137) |
| `/tools/bundle-profit-calculator/` | Bundle Profit Calculator — Multi-Pack | Sell Profit Tools (57) | Calculate bundle pricing profit versus selling items singly, including shipping savings and fees. Free bundle calculator for online sellers. (140) |
| `/tools/return-rate-calculator/` | Return Rate Calculator — Cost of Returns | Sell Profit Tools (60) | Calculate the true profit per order after returns and the break-even return rate for your product. Free returns impact calculator for sellers. (142) |
| `/tools/ad-break-even-roas-calculator/` | Break-Even ROAS Calculator — Max CPA | Sell Profit Tools (56) | Calculate break-even ROAS, maximum cost per acquisition and maximum CPC from margin and conversion rate. Free ad break-even calculator. (135) |
| `/tools/daily-profit-goal-calculator/` | Daily Sales Goal Calculator | Sell Profit Tools (47) | Calculate how many sales per day you need to hit a monthly profit goal, from profit per sale. Free daily profit goal tracker for sellers. (137) |
| `/about/` | About Sell Profit Tools — How We Check Fees (43) | Sell Profit Tools builds free, transparent profit calculators for Amazon, Etsy, eBay and Shopify sellers, with every fee and formula shown. (139) |
| `/contact/` | Contact Sell Profit Tools (25) | Questions, fee corrections or a calculator you want added? Contact Sell Profit Tools — we reply to seller feedback and fee-update reports. (138) |
| `/privacy/` | Privacy Policy | Sell Profit Tools (34) | How Sell Profit Tools handles your data: calculations run in your browser, we do not collect the numbers you enter or sell personal data. (137) |
| `/terms/` | Terms of Use | Sell Profit Tools (32) | Terms for using Sell Profit Tools' free profit calculators: estimates for planning only — always confirm current marketplace fees before pricing. (145) |

## 3. Headings, content depth & FAQ quality

- **H1:** exactly one per page (good) but the **same** H1 on 19 pages; tool name only appears as a JS-rendered H2. Target structure per tool page: `H1 = [Tool Name] Calculator` → static intro → calculator → `H2 How the maths works` → `H2 Worked example` → `H2 Frequently asked questions` (H3 per question or `<details>`) → `H2 Related calculators` with real links.
- **Thin/duplicate risk: high as-is.** Unique indexable content per tool ≈ formula + 3 FAQs (~90–122 FAQ words) and only via JS. Competitor calculator pages that rank typically carry 400–1,000+ words of explanation + worked examples. §6 gives the per-tool content block to add; prioritise P1 tools, don't pad all 18 equally.
- **FAQ quality: genuinely good raw material.** 54 questions (3/tool), specific and seller-real ("Why are fees charged on shipping?", "Is import VAT a real cost?"), answers ~30 words with rates and caveats. Gaps: no FAQPage schema, JS-only rendering, answers a touch short for featured-snippet capture (expand P1 tools to 5–6 Qs, 50–80-word answers, first sentence = direct answer), and rate claims ("checked Dec 2026") need a source link + update cadence to stay trustworthy.

## 4. Keyword map (18 tools)

Intent for nearly all = transactional tool intent ("[x] calculator") — the page must *be* the calculator above the fold, with explanation below. Priorities are judgement by commercial proximity/differentiation, not measured volume; validate in Search Console query data after launch (verification deferred per owner).

| Page | Primary keyword | Secondary | Intent / priority |
|---|---|---|
| `/tools/amazon-fba-fee-calculator/` | amazon fba fee calculator | amazon referral fee calculator, fba profit calculator | Transactional tool · P1 |
| `/tools/etsy-fee-calculator/` | etsy fee calculator | etsy fees calculator, how much does etsy take | Transactional tool · P1 |
| `/tools/ebay-fee-calculator/` | ebay fee calculator | ebay final value fee calculator, ebay profit calculator | Transactional tool · P1 |
| `/tools/profit-margin-calculator/` | profit margin calculator | gross margin calculator, net margin calculator, markup calculator | Transactional, very competitive · P1 |
| `/tools/import-landed-cost-calculator/` | landed cost calculator | import cost calculator, landed cost per unit | Transactional, high value · P1 |
| `/tools/break-even-calculator/` | break even calculator | break even point calculator, break even units | Transactional, generic · P2 |
| `/tools/roas-calculator/` | roas calculator | return on ad spend calculator, break even roas | Transactional · P2 — guard vs ad-break-even page |
| `/tools/pricing-markup-calculator/` | pricing calculator | markup calculator, price from cost and margin | Transactional · P2 — guard vs profit-margin page |
| `/tools/discount-calculator/` | discount calculator | sale price calculator, margin after discount | Transactional, generic · P3, seller angle is the differentiator |
| `/tools/dimensional-weight-calculator/` | dimensional weight calculator | volumetric weight calculator, billable weight calculator | Transactional · P2 |
| `/tools/marketplace-fee-comparison/` | amazon vs ebay vs etsy fees | marketplace fee comparison, where to sell online fees | Comparison / commercial investigation · P1, link hub |
| `/tools/profit-score-calculator/` | product profit score | profit score calculator (branded/coined term — low existing demand expected) | Shareable asset, not a search pillar · P3 for SEO, P1 for social |
| `/tools/product-winner-checker/` | is this product worth selling | product research checker, winning product checker | Informational-tool hybrid · P2 |
| `/tools/price-psychology-tester/` | charm pricing calculator | price psychology, .99 pricing calculator | Informational-tool hybrid · P3 |
| `/tools/bundle-profit-calculator/` | bundle pricing calculator | multi-pack pricing calculator, bundle profit | Transactional niche · P3 |
| `/tools/return-rate-calculator/` | return rate calculator | cost of returns calculator, break-even return rate | Transactional niche · P2 |
| `/tools/ad-break-even-roas-calculator/` | break even roas calculator | max cpa calculator, max cpc calculator | Transactional · P2 — owns 'break-even ROAS', ROAS page must not target it head-on |
| `/tools/daily-profit-goal-calculator/` | sales per day calculator | daily sales goal calculator, profit goal calculator | Transactional niche · P3 |

**Cannibalisation guards (pairs that will fight if titles/H1s drift):**
- `roas-calculator` (owns "roas calculator") vs `ad-break-even-roas-calculator` (owns "break-even roas / max CPA") — current head titles blur this; the §2 titles separate them.
- `profit-margin-calculator` (margin/markup definitions) vs `pricing-markup-calculator` (price-from-cost) — keep "markup" primary only on pricing page content, definitional on margin page.
- `marketplace-fee-comparison` vs the three fee calculators — comparison page targets "vs" queries and should link *down* to each fee tool; fee tools link *up* to it once.
- `profit-score` vs `product-winner-checker` — both coined concepts with little existing search demand; treat as share/social assets that earn links, not SEO pillars. Don't build content silos around them yet.
- Generic-head-term tools (`discount`, `break-even`) compete with calculator.net-scale sites; the seller-specific angle (margin after discount, units to cover fixed costs) is the only realistic wedge — lead H1/intro with it.

## 5. Exact ready-to-apply snippets

### 5.1 Per-tool `<head>` (example: Etsy — swap slug/title/meta per §2 table)
```html
<title>Etsy Fee Calculator — Fees Per Sale | Sell Profit Tools</title>
<meta name="description" content="Work out Etsy listing, 6.5% transaction and payment processing fees, plus your profit per order. Free calculator for Etsy sellers." />
<link rel="canonical" href="https://sellprofittools.com/tools/etsy-fee-calculator/" />
<meta property="og:title" content="Etsy Fee Calculator — Fees Per Sale | Sell Profit Tools" />
<meta property="og:description" content="Work out Etsy listing, 6.5% transaction and payment processing fees, plus your profit per order. Free calculator for Etsy sellers." />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Sell Profit Tools" />
<meta property="og:url" content="https://sellprofittools.com/tools/etsy-fee-calculator/" />
<meta property="og:image" content="https://sellprofittools.com/og-image.png" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Etsy Fee Calculator — Fees Per Sale | Sell Profit Tools" />
<meta name="twitter:description" content="Work out Etsy listing, 6.5% transaction and payment processing fees, plus your profit per order. Free calculator for Etsy sellers." />
<meta name="twitter:image" content="https://sellprofittools.com/og-image.png" />
```

### 5.2 WebApplication + BreadcrumbList (per tool; Etsy shown)
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"WebApplication","name":"Etsy Fee Calculator","url":"https://sellprofittools.com/tools/etsy-fee-calculator/","applicationCategory":"FinanceApplication","operatingSystem":"Web","inLanguage":"en","description":"Work out Etsy listing, 6.5% transaction and payment processing fees, plus your profit per order.","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"publisher":{"@type":"Organization","name":"Sell Profit Tools","url":"https://sellprofittools.com/"}}
</script>
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","itemListElement":"https://sellprofittools.com/"},{"@type":"ListItem","position":2,"name":"Etsy Fee Calculator","itemListElement":"https://sellprofittools.com/tools/etsy-fee-calculator/"}]}
</script>
```

### 5.3 FAQPage (generate from each tool's existing `faqs` array verbatim — schema must match visible text; Etsy structure shown, fill answers from the page's own FAQs)
```html
<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
{"@type":"Question","name":"Why are fees charged on shipping?","acceptedAnswer":{"@type":"Answer","text":"<exact visible answer from the page>"}},
{"@type":"Question","name":"What is the $0.20 listing fee?","acceptedAnswer":{"@type":"Answer","text":"<exact visible answer from the page>"}},
{"@type":"Question","name":"Do fees differ outside the US?","acceptedAnswer":{"@type":"Answer","text":"<exact visible answer from the page>"}}
]}
</script>
```
Note: since 2023 Google shows FAQ rich results mainly for gov/health sites — add it anyway for entity clarity/AI-answer extraction, but don't expect SERP stars. Same honesty rule: no `aggregateRating`, no review schema until real reviews exist.

### 5.4 Crawlable internal links (replace button-only navigation)
```html
<!-- tool grid card -->
<a class="card" href="/tools/etsy-fee-calculator/"><span class="tag">Marketplace fees</span><h3>Etsy Fee Calculator</h3><p>Listing, transaction and payment-processing fees stacked on one order.</p><span class="open">Open calculator →</span></a>
<!-- related tools: 4 same-category-first links, descriptive anchors -->
<nav aria-label="Related calculators"><h2>Related calculators</h2><ul>
<li><a href="/tools/ebay-fee-calculator/">eBay fee calculator</a></li>
<li><a href="/tools/amazon-fba-fee-calculator/">Amazon FBA fee calculator</a></li>
<li><a href="/tools/marketplace-fee-comparison/">Marketplace fee comparison</a></li>
<li><a href="/tools/profit-margin-calculator/">Profit margin calculator</a></li></ul></nav>
```
Linking rules: home → all 18 tools (grid) + comparison page featured; each tool → 4 related + 1 contextual link in its intro/example text; footer → top 8 tools as `<a>`, not buttons. Anchor text = target's primary keyword, varied naturally.

### 5.5 Sitemap entry pattern (add honest lastmod, drop changefreq)
```xml
<url><loc>https://sellprofittools.com/tools/etsy-fee-calculator/</loc><lastmod>2026-12-13</lastmod></url>
```
### 5.6 404 head fix
```html
<meta name="robots" content="noindex" />
<!-- remove the canonical line entirely -->
```

## 6. Content block to add per P1 tool (anti-thin)

Static HTML, below the calculator, ~350–600 unique words: (1) 2–3 sentence intro naming who it's for + primary keyword; (2) "How [fees] work" with the actual rates table + link to the official marketplace fee page + "checked [date]"; (3) one worked example with real numbers end-to-end; (4) "Common mistakes" (3 bullets); (5) FAQs expanded to 5–6. P1 order: amazon-fba, etsy, ebay, marketplace-fee-comparison, profit-margin, import-landed-cost. P2 tools get intro+example+existing FAQs static (≈200 words). Do not generate near-identical boilerplate across tools — that's the current failure mode.

## 7. First-30-days content plan (after P0 fixes; ~2 pieces/week, quality over volume)

| When | Publish | Target intent | Links to |
|---|---|---|---|
| Days 1–3 | **No content.** P0 fixes: canonicals, static H1/intro/FAQ per tool, real internal links, og-image.png, remove SEO dev box, privacy/404 fixes | — | — |
| Days 4–7 | Expand P1 tool pages per §6 (amazon, etsy, ebay first) + `/tools/live-product-check/` as a real page (fixes dead share URL; it's your most linkable feature) | transactional | fee tools ↔ comparison |
| Week 2 | Guide: `/guides/etsy-fees-explained/` — every Etsy fee with a $30-order worked example | "etsy fees" informational | etsy calculator (×3 contextual) |
| Week 2 | Guide: `/guides/amazon-fba-fees-explained/` — referral vs FBA vs storage, size-tier trap | "amazon fba fees" | amazon calculator, landed cost |
| Week 3 | Guide: `/guides/ebay-fees-explained/` + `/guides/landed-cost-guide/` (duty/VAT/freight per unit, with example shipment) | informational | ebay / landed calculators |
| Week 3 | `/fee-changelog/` page — dated log of preset checks/changes (freshness + trust + a reason to return/link) | branded/trust | all fee tools |
| Week 4 | Guide: `/guides/amazon-vs-etsy-vs-ebay-where-to-sell/` (fees + audience, honest pros/cons) | comparison | comparison tool + 3 fee tools |
| Week 4 | Guide: `/guides/profit-margin-vs-markup/` (the classic seller confusion; snippet-bait definitions + table) | "margin vs markup" | margin + pricing calculators |
| Ongoing | Each guide: 800–1,200 words, one worked example, official-source links, FAQ block (3–4 Qs), author/date line. Share each in seller communities as help-first answers (no spam drops). | | |

Deliberately **not** in month 1: programmatic "[product] profit calculator" pages, city/category fee pages, or blog volume for its own sake — thin-page risk on a new domain. Reassess after Search Console shows real queries (owner to verify property when ready; not done in this audit).

## 8. What is already right (keep)

Unique titles/metas everywhere · clean keyword slugs with trailing-slash consistency · sitemap exactly matches reality · robots correct · `lang`/charset/viewport correct · 54 specific, honest FAQs with dated fee presets and "estimates only" disclaimers · shareable result URLs per tool (once canonicals/links are fixed, these become an asset) · no fake ratings/reviews anywhere.
