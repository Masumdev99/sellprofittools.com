# Coordinator Summary — 5 Bots, Muse Centre (2026-12-13)
Owner instruction: divide work among all bots, Muse supervises quality, customer psychology, colour, UX, easy experience, comeback/retention. Google verification later. No login/purchase/posting/ad spend — none done.

## Bot scores/findings
1. UX/Colour/Psychology: 68/100 — navy+money-green strong; calculator buried on tool pages, empty ad placeholders, visible SEO dev box, weak hero CTA, no sticky mobile result / no memory.
2. QA Math/Mobile: core math 18/18 PASS (31/31 checks), NaN PASS; critical decimal-typing bug, price-psychology band, markup denominator, no validation, green verdicts at zero, broken live-product-check share.
3. SEO/Content: 42/100 pre-launch — all canonicals to homepage, duplicate tool bodies, zero crawlable internal links, og:image 404, visible SEO box. P0 fixes -> ~75-80 readiness.
4. Retention/Comeback: built to share, not return — zero localStorage; top features autosave/history, continue/recents/favourites, deep-link share, bookmark prompt, next-step cross-sell. Snippets validated.
5. Marketing: launch sequence + 10 ready posts + 5 video hooks + KPI template; hero tools Marketplace Comparison, Etsy Fee, Profit Score, Landed Cost.

## Applied safe improvements (all 19 pages, JS node --check OK)
- Self-canonical + og:url per tool page; twitter:image added; favicon added
- og-image.png created 1200x630 (was 404)
- Empty ad placeholders hidden until AdSense (.adslot{display:none})
- Visible "Search listing (SEO)/(planned)" dev box removed
- Related tools now crawlable <a href="/tools/..."> + footer nav with all 18 tool links + trust pages + bookmark hint
- Broken /tools/live-product-check/ share -> /#product-check
- Decimal typing fix (29. no longer becomes 299; clearing field no longer refills 0 instantly) + negative clamp
- Pricing markup denominator fixed (cost+shipping); Price Psychology anchored Math.ceil
- Retention starter: localStorage visit count + last tool, 3rd-visit bookmark toast, privacy page updated
- Privacy canonical fixed /privacy/; 404 noindex, canonical removed
- :focus-visible outline, related-link 44px targets
- Zip rebuilt: sellprofittools-live.zip (site only, audits excluded)

## NOT yet done (next, needs care/approval)
- Calculator-first layout on tool pages + unique static H1/intro/FAQ per tool (biggest SEO/UX win, structural)
- Full retention: autosave inputs/history/recents/favourites/deep-link (snippets in 04)
- Input validation clamps (%<=100 etc), zero-state verdicts, sticky mobile result bar, hero quick-start CTA
- Schema FAQPage/WebApplication/Breadcrumb, title/meta table in 03
- Deploy: Masum Cloudflare Pages free account + zip upload + custom domain, OR Hostinger hosting upload; then nameserver/DNS. Google verification after live per owner.
