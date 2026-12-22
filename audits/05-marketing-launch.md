# Sell Profit Tools — Marketing Launch Plan (Bot 5)

**Site:** sellprofittools.com (domain bought on Hostinger, files ready in `~/workspace/sell-profit-tools-live/`, **NOT live yet**)
**Date prepared:** 13 December 2026
**Status:** PLAN ONLY — no posting, no login, no purchase, no ad launch has been done or is authorised by this document.
**Audience:** English-speaking / global online sellers (Amazon, Etsy, eBay, Shopify). This is separate from the portfolio's Facebook-first audience-building work; here Facebook is one free channel among several.
**Honesty rule:** No traffic, ranking, or revenue figure in this plan is guaranteed. All numbers below are targets to measure against, not promises. Fee presets on the site were checked 12 Dec 2026 and are editable — marketing copy must never present them as exact/current for every seller.

## Verified tool list (from `index.html` + `tools/` folders, 18 calculators)

| # | Tool | URL path |
|---|---|---|
| 1 | Amazon Fee & Profit Calculator | `/tools/amazon-fba-fee-calculator/` |
| 2 | Etsy Fee Calculator | `/tools/etsy-fee-calculator/` |
| 3 | eBay Fee Calculator | `/tools/ebay-fee-calculator/` |
| 4 | Profit Margin Calculator | `/tools/profit-margin-calculator/` |
| 5 | Import Landed Cost Calculator | `/tools/import-landed-cost-calculator/` |
| 6 | Break-Even Calculator | `/tools/break-even-calculator/` |
| 7 | ROAS Calculator | `/tools/roas-calculator/` |
| 8 | Pricing & Markup Calculator | `/tools/pricing-markup-calculator/` |
| 9 | Discount Calculator | `/tools/discount-calculator/` |
| 10 | Shipping & Dimensional Weight Calculator | `/tools/dimensional-weight-calculator/` |
| 11 | Marketplace Fee Comparison — Amazon vs eBay vs Etsy vs Shopify | `/tools/marketplace-fee-comparison/` |
| 12 | Profit Score Badge Generator | `/tools/profit-score-calculator/` |
| 13 | Product Winner Checker | `/tools/product-winner-checker/` |
| 14 | Price Psychology Tester | `/tools/price-psychology-tester/` |
| 15 | Bundle Profit Calculator | `/tools/bundle-profit-calculator/` |
| 16 | Return Rate Impact Calculator | `/tools/return-rate-calculator/` |
| 17 | Ad Break-Even ROAS Visual | `/tools/ad-break-even-roas-calculator/` |
| 18 | Seller Daily Profit Goal Tracker | `/tools/daily-profit-goal-calculator/` |

Plus on homepage: live product-link profit check (manual entry by design — no scraping), share buttons, copy-result summaries. Legal pages exist: about / contact / privacy / terms. `sitemap.xml` (23 URLs), `robots.txt`, `404.html`, `og-image.svg` present; `og-image.png` (1200×630) still to finalise per DEPLOYMENT.md.

**Hero tools for launch (lead with 4, not 18):** Marketplace Fee Comparison (most shareable argument-starter), Etsy Fee Calculator (large beginner seller base, fee confusion is constant), Profit Score Badge Generator (built-in share loop), Import Landed Cost Calculator (underserved, high intent). Everything else is supporting/internal-link depth.

---

## 1. Pre-launch checklist (before any public post)

### A. Go-live prerequisites (owner actions — see §9)
- [ ] Deploy per DEPLOYMENT.md Option A (Cloudflare Pages, recommended) or B (Hostinger hosting); custom domains `sellprofittools.com` + `www`, SSL/Force HTTPS working.
- [ ] Smoke test on real phone + desktop: homepage, all 18 tool pages load, calculators update as you type, share/copy buttons produce correct `https://sellprofittools.com/tools/<slug>/` URLs (remove any "(planned)" label in share UI once live).
- [ ] `og-image.png` 1200×630 finalised and referenced (social previews are the launch creative — do not launch with a broken/blank preview). Test preview in Facebook Sharing Debugger / X card validator *after* live (read-only checks).
- [ ] 404 page, privacy, terms, contact reachable from footer; contact method actually monitored.
- [ ] Fee-preset disclaimer visible (already in homepage footer text) — confirm it also reads sensibly on per-tool pages.

### B. Measurement before traffic (so launch week is measurable)
- [ ] Google Search Console verification + sitemap submit — **later, with Masum approval** (per DEPLOYMENT.md). Until then, no SEO claims.
- [ ] Analytics (GA4 or privacy-friendly alternative) — **Masum approval** for account/property creation. If not approved by launch, launch anyway and record platform-native metrics manually (reach, clicks where shown) + a simple UTM log (below).
- [ ] UTM convention fixed now, used in every draft link: `?utm_source=<channel>&utm_medium=social&utm_campaign=launch-week&utm_content=<tool-slug>` — prepare a link sheet in advance so no post goes out with a bare or mistyped URL.
- [ ] Baseline sheet created (weekly template in §7) with launch-week rows empty — fill daily, 5 minutes.

### C. Channel assets to prepare (Muse drafts, Masum approves accounts)
- [ ] Facebook Page for Sell Profit Tools (name/handle check, profile/cover from og-image, About text with site link, pinned post = Draft 1 below). **Account/page creation needs Masum approval; Muse prepares all text/graphics briefs.**
- [ ] TikTok + Instagram (Reels cross-post) handles reserved under same name if available; bio = one line + link. Approval-gated.
- [ ] Reddit account aged/warmed honestly: read rules, contribute non-promotional answers first. **Do not** create throwaway/spam accounts; one real account, disclose affiliation when linking.
- [ ] Product Hunt maker profile + draft listing (tagline, gallery screenshots, first comment) prepared but **not submitted** until launch day decision (§3, Day 5) and Masum approval.
- [ ] Screenshot/GIF pack: 1 clean screenshot per hero tool with a realistic worked example filled in (numbers labelled as example), 1 comparison-table screenshot, Profit Score badge example. Muse can brief/crop; capture happens after live.
- [ ] Short-video pack: 5 scripts (§4) filmed/screen-recorded only after live so URLs on screen are real.

### D. Community groundwork (value-first, no links yet)
- [ ] Shortlist 10–15 communities and record each one's self-promo rules in a table before posting anything: Facebook seller groups (Amazon FBA, Etsy sellers, eBay resellers, Shopify/dropshipping, importing), Reddit (r/Etsy, r/AmazonSeller, r/eBaySellerAdvice, r/shopify, r/EntrepreneurRideAlong, r/SideProject — verify current rules at posting time), Indie Hackers, seller Discords/forums where public. Rules change; re-check on the day.
- [ ] For each: note (i) are links allowed, (ii) promo days/threads, (iii) mod approval needed, (iv) flair/disclosure required. If unclear → ask mods or don't post the link; answer questions without it.
- [ ] Prepare 5 genuinely useful non-link answers (e.g. "how Etsy fees stack", "landed cost components") that help even if the link is removed. The link is a footnote, never the payload.

### E. Risk / compliance pre-checks
- [ ] No income claims, no "guaranteed profit", no fake testimonials, no bought followers/engagement, no mass DM, no comment spam, no posting same text across many groups in one burst (classic ban trigger).
- [ ] Every post discloses it's our tool when linking ("I built / we made") — required by Reddit/Product Hunt norms and most group rules.
- [ ] Fee figures in posts always framed as "typical/preset, editable, check your dashboard" matching site disclaimer.
- [ ] AdSense: **not** applied for at launch (criteria in §8). No ad spend of any kind without explicit Masum approval.

---

## 2. Positioning & message house

- **One-liner:** "Know your real profit before you list — 18 free calculators for Amazon, Etsy, eBay and Shopify sellers, with every line of the maths shown."
- **Differentiators to repeat:** no sign-up; results update as you type; full fee breakdown shown (not a black-box number); every rate editable; results made to share (copy summary / Profit Score badge); manual product-link check that respects marketplace rules (no scraping).
- **Tone:** seller-to-seller, maths-first, anti-hype. Show a worked example in every post; let the numbers be the hook.
- **Never say:** "best calculator" (unverifiable), earnings promises, "secret fees they hide" clickbait that the tool can't substantiate.

---

## 3. Launch week, day by day (free channels only)

Assumes Day 0 = site live + smoke-tested. One primary action per day; everything else is replies/engagement. Stagger group posts (max 1–2 communities/day, varied text) to avoid spam flags. All posting needs Masum approval of final text + account use (§9).

**Day 0 — Soft live (no public announcement)**
- Deploy, smoke test, og-preview check, UTM link sheet finalised.
- Share privately with 3–5 friendly sellers/contacts for bug reports (only people Masum approves contacting). Fix anything broken before Day 1.
- Publish pinned Facebook Page post (Draft 1) and profile bios so early clickers land on something complete.

**Day 1 — Marketplace comparison hook (Facebook + own channels)**
- Facebook Page: Draft 2 (same product, 4 marketplaces, different profit). Pin comment with comparison-tool UTM link.
- 1–2 relevant Facebook seller groups *where rules allow*: value post with worked example, disclose it's ours, link in post or first comment per group rules. Answer every comment same day.
- TikTok/Reel #1: "Same $29.99 product. 4 marketplaces. 4 different profits." (script §4).

**Day 2 — Etsy fee confusion (highest beginner pain)**
- Draft 3 on Page; one Etsy-focused group (rules permitting) with fee-stack breakdown graphic.
- Reddit: helpful answer-first post/comment in an Etsy/seller subreddit only if rules allow self-promo or in designated promo thread; otherwise pure answer, link only if asked/allowed, with disclosure.
- Reel #2: "Etsy doesn't take 6.5%. It takes this stack."

**Day 3 — Profit Score share loop**
- Draft 5: invite sellers to score a product and post their badge/score in comments. Reply to each with one concrete lever to improve the score (margin, shipping, returns).
- Reel #3: score a deliberately bad product (low score) then fix price/cost live to raise it.
- Cross-post best Day 1–2 content to Instagram; Stories poll: "Do you know your profit per unit? Yes / Guessing".

**Day 4 — Import / landed cost (higher-intent, smaller audience)**
- Draft 6 in importing/Amazon FBA community (rules permitting); emphasise duty+freight+brokerage per unit, VAT-reclaimable note.
- Indie Hackers / maker community post: build story, 18 tools, no sign-up, ask for feedback (not upvotes). Disclose maker status.
- Reel #4: "$4 product from factory ≠ $4 landed. Watch it become $X."

**Day 5 — Product Hunt (decision point, not automatic)**
- Only if: site stable, og/screenshots ready, Masum approves, and someone can reply to comments through the day. Launch 00:01 PT for full day; first comment = maker story + hero tools; share PH link on own Page (allowed) — **never** ask for upvotes anywhere (PH rules), ask for feedback/trying a calculator.
- If PH not ready, swap with Day 6 and use PH in week 2–3 when there's social proof. A weak PH launch is worse than a delayed one.
- Draft 9 (launch announcement) on Page.

**Day 6 — Ads maths (ROAS / break-even)**
- Draft 7: "ROAS 3.0 can still lose money" with break-even ROAS example; target Shopify/dropshipping + Amazon ads communities (rules permitting).
- Reel #5: max CPA/CPC from margin + conversion rate.
- Round-up post: "Most-used tool this week was X" only if real data supports it; otherwise "5 calculators sellers asked about" based on actual comments. No invented stats.

**Day 7 — Recap, feedback harvest, week-2 plan**
- Draft 10: thank-you + "what calculator is missing?" question post (feedback is the asset; log every request).
- Compile week-1 metrics (§7), top 3 comments/questions → turn into week-2 posts and FAQ/SEO content ideas.
- Decide with Masum: continue organic cadence (3 posts + 2 videos/week), PH timing if deferred, Search Console/Analytics approvals, AdSense readiness check (§8).

**Ongoing cadence after launch week (sustainable, assistant-prepared):** 3 Page posts/week (1 worked example, 1 myth-buster, 1 community question), 2 short videos/week, daily 15-min reply block, 1 community value-post/week max per community, monthly tool-update post when fee presets are re-checked (state check date).

---

## 4. Short-video scripts (TikTok / Reels / Shorts) — hooks

Format: screen-record calculator, face optional, captions burned in, URL spoken + on screen at end, 25–40s. Film after live. No income claims; examples labelled "example numbers".

1. **Comparison:** Hook (0–2s): "Same product. Same price. Four marketplaces — watch the profit change." → enter $29.99 product in Marketplace Fee Comparison → pause on spread → CTA: "Run your product free — link in bio, Marketplace Fee Comparison."
2. **Etsy stack:** Hook: "Etsy does NOT take 6.5%." → listing + 6.5% transaction + payment processing stacking in Etsy calculator → "That's the real take per sale. Check yours before you price."
3. **Profit Score fix:** Hook: "This product scores 38/100. Watch me fix it in 20 seconds." → raise price / cut shipping in Profit Score → score climbs → "Score yours and post it — link in bio."
4. **Landed cost:** Hook: "Your $4 factory price is lying to you." → add freight, duty, brokerage in Landed Cost → per-unit truth → "Importers: run this before you wire a deposit."
5. **Break-even ROAS:** Hook: "ROAS 3.0 and still losing money? Here's why." → margin → break-even ROAS + max CPC in Ad Break-Even ROAS Visual → "Know your ceiling before you scale ads."

Repurpose: each video → Page post caption (Drafts below), Story, and a text post for groups/Reddit (rewritten, not copy-pasted).

---

## 5. Ten ready social post drafts (English, hook + CTA to a specific tool)

> Replace bracketed example numbers only with numbers actually run through the live calculator. Keep UTM links from the link sheet. Disclose ownership where the channel requires it.

**Draft 1 — Pinned / launch intro (Facebook Page)**
> Know your real profit before you list. 📊
> Sell Profit Tools is live: 18 free calculators for Amazon, Etsy, eBay and Shopify sellers — marketplace fees, landed cost, margins, ROAS, break-even and more. No sign-up, results update as you type, and every line of the maths is shown.
> Start with the one sellers argue about most — the same product priced on all four marketplaces: https://sellprofittools.com/tools/marketplace-fee-comparison/
> Which marketplace do you sell on?

**Draft 2 — Marketplace comparison (Day 1)**
> Same product. Same $29.99 price. Four marketplaces. Four very different profits. 👀
> Fees, fulfilment and per-order charges quietly decide what you actually keep. I ran one product through Amazon, eBay, Etsy and Shopify side by side — the spread surprised me.
> Run your own product (free, no sign-up): https://sellprofittools.com/tools/marketplace-fee-comparison/
> Which channel keeps the most for your product?

**Draft 3 — Etsy fee stack (Day 2)**
> "Etsy takes 6.5%" — not quite. It's a stack: listing fee + 6.5% transaction + payment processing, and it applies to shipping too.
> On a small order that stack can eat your margin before you've paid for the product. Work out exactly what Etsy takes per sale, and what you keep:
> https://sellprofittools.com/tools/etsy-fee-calculator/
> Every rate is editable — set it to your country's processing fee. (Presets checked Dec 2026; always confirm in your dashboard.)

**Draft 4 — eBay final value fee**
> eBay's final value fee isn't just on the item price — it's on price + shipping you charge (+ tax eBay collects).
> Price a "free shipping" listing without that maths and the fee quietly grows. See your real profit per sale:
> https://sellprofittools.com/tools/ebay-fee-calculator/
> Do you offer free shipping, or charge it separately?

**Draft 5 — Profit Score share loop (Day 3)**
> Score your product 0–100. Be honest. 😅
> Margin, fees, shipping, returns — the Profit Score Badge Generator turns them into one number you can share.
> Run yours, then post your score in the comments. I'll reply to each with the one lever that would raise it most.
> https://sellprofittools.com/tools/profit-score-calculator/

**Draft 6 — Import landed cost (Day 4)**
> A $4.00 factory price is not a $4.00 product.
> Freight, import duty, tax and brokerage decide your real cost per unit — and whether the margin survives. Importers and Amazon sellers, run the full landed cost before you commit:
> https://sellprofittools.com/tools/import-landed-cost-calculator/
> (VAT-registered? Set import VAT to 0 to see the reclaimable view.)

**Draft 7 — Break-even ROAS (Day 6)**
> ROAS 3.0 can still lose you money.
> If your margin is thin, your break-even ROAS might be 4.0+ — meaning "good" ad results are quietly unprofitable. Find your break-even ROAS, max CPA and max CPC before you scale:
> https://sellprofittools.com/tools/ad-break-even-roas-calculator/
> Do you know your break-even ROAS, or are you guessing?

**Draft 8 — Product Winner Checker**
> Before you order 500 units, score the idea.
> Demand, margin, competition, shipping weight, return risk — the Product Winner Checker shows which factor is holding your product back, so you fix it or walk away early.
> https://sellprofittools.com/tools/product-winner-checker/
> What's the product you're currently unsure about?

**Draft 9 — Product Hunt / launch announcement (Day 5, only if PH proceeds)**
> We're live on Product Hunt today 🚀
> Sell Profit Tools: 18 free profit calculators for online sellers — no sign-up, full maths shown, results made to share.
> Try one calculator with your real numbers and tell us what's missing. Feedback > upvotes.
> [Product Hunt link] · https://sellprofittools.com/

**Draft 10 — Feedback harvest (Day 7)**
> One week live — thank you to every seller who ran the numbers. 🙏
> Question: what calculator do you wish existed? A fee we don't cover? A marketplace we missed? A pricing problem you solve on a spreadsheet every week?
> Tell us below — the most-requested tool gets built next. Meanwhile, all 18 are free here: https://sellprofittools.com/

*Extra angles banked for week 2+:* discount-margin trap (`/tools/discount-calculator/`), dimensional weight surprise (`/tools/dimensional-weight-calculator/`), bundle vs single profit (`/tools/bundle-profit-calculator/`), return-rate true cost (`/tools/return-rate-calculator/`), daily profit goal (`/tools/daily-profit-goal-calculator/`), .99 vs round pricing (`/tools/price-psychology-tester/`).

---

## 6. SEO + social synergy, and share-loop mechanics

### SEO ↔ social (each feeds the other; neither is instant)
- Per-tool pages already carry own title/description/canonical — social posts link to the **specific tool page**, never just the homepage, so shared links reinforce the page that should rank for that query ("etsy fee calculator" etc.).
- Social comments = keyword/FAQ research: real seller phrasing ("does Etsy charge fee on shipping?") becomes FAQ content on tool pages and future post hooks. Log verbatim questions weekly.
- Search Console (once Masum approves verification + sitemap): check impressions/queries per tool page monthly; tools with impressions but low clicks → improve title/description; queries with no matching tool → new-tool backlog. No ranking timelines promised — new domains typically take weeks–months to gain traction.
- Internal linking: every post/video description links 1 hero tool; tool pages' "Related tools" keeps visitors moving (already in build). Recap posts link the week's hero tools together.
- Freshness signal: when fee presets are re-checked, update the "checked" date on site and post the change — useful content and a trust signal. Never silently change rates.
- Backlinks, honestly earned only: Product Hunt listing, Indie Hackers, seller-resource roundups (pitch with a worked example, accept "no"), community answers that stay up because they're useful. No link buying, no PBNs, no comment spam — all risk the domain.

### Share-loop mechanics (already partly built — use them)
1. **Copy-result summary:** every calculator result can be copied with badge line + tool link → sellers paste into groups/chats when asking "is this profitable?" Each paste is a free, trusted referral. Prompt it in posts: "Paste your result summary here."
2. **Profit Score badge:** score + share buttons → comment-thread game (Draft 5); low scores get advice, high scores get bragging — both spread the tool.
3. **Comparison argument:** Amazon vs eBay vs Etsy vs Shopify spread is inherently debatable → comments + shares. Ask a question in every post; reply to every comment to keep threads alive.
4. **Worked-example screenshots:** one clear screenshot per post (numbers labelled example) travels further than text and shows the maths — the brand promise.
5. **"Check this product" loop:** homepage live product-link checker (manual entry, no scraping) → sellers share their check summary; copy states the manual/rule-respecting design as a trust point.
6. **Feedback loop:** "most-requested tool gets built next" (Draft 10) → commenters return to see it ship; ship it, tag the thread, repeat. Only promise what will actually be built.
- Guardrail: loops must stay voluntary and useful. No forced shares, no share-to-unlock, no fake scarcity — they poison seller communities fast.

---

## 7. Metrics, KPIs & weekly report template

### KPI set (measure, don't promise)
- **Reach/engagement (per channel):** posts published, reach/views, comments, shares, profile clicks. Source: platform insights.
- **Traffic:** sessions, % from social vs search vs direct, top landing tool pages, UTM campaign performance. Source: analytics *if/when approved*; until then, platform click data + manual log.
- **Tool usage (core KPI):** calculator interactions per tool if event tracking is approved/added; otherwise proxy = landing-page sessions per tool + copy/share clicks if measurable. Hero-tool share of usage.
- **Share loop:** copy-summary uses, badge shares, result pastes spotted in comments, referral sessions from social.
- **Community health:** comments answered %, questions logged, tool requests logged, any mod warnings/removals (target: zero — a removal means rules were misread; stop and review).
- **SEO (post-verification):** indexed pages, impressions, clicks, average position per hero tool (Search Console). Trend only; no position guarantees.
- **Revenue:** AdSense status only (§8); $0 expected at launch. Report actuals only, never projections as facts.

Realistic launch-week expectation-setting: a brand-new domain with no audience should expect modest numbers — tens to low hundreds of visits from organic posts is a normal start, and a single community post can outperform everything else or be removed. Judge week 1 on *learning* (which hook/tool/community responded) and zero rule violations, not revenue.

### Weekly report template (copy each week; Muse prepares, Masum reviews)

```markdown
# Sell Profit Tools — Weekly Report, Week of YYYY-MM-DD
## Headline (3 lines max)
- What shipped/posted:
- Best-performing post/tool (with numbers):
- One thing learned / one thing to stop:

## Numbers
| Metric | This week | Last week | Note |
|---|---|---|---|
| Posts / videos published | | | |
| Total reach/views (all channels) | | | |
| Comments (answered %) | | | |
| Shares | | | |
| Sessions (total / social / search) | | | n/a until analytics approved |
| Top 3 landing tools | | | |
| Copy-summary / badge shares | | | if measurable |
| Search Console impressions/clicks | | | n/a until verified |
| Mod warnings/removals | | | target 0 |
| Revenue (actual) | | | |

## Community intel
- Top 3 seller questions (verbatim):
- Tool requests logged:
- Fee/rule changes spotted in communities:

## Next week
- 3 posts + 2 videos planned (hooks):
- 1 community value-post (where, rules checked):
- Decisions needed from Masum:
```

---

## 8. AdSense readiness criteria (apply later, owner approval required)

Do **not** apply at launch. Apply only when **all** are true and Masum explicitly approves:
- [ ] Site live on custom domain with HTTPS, stable for several weeks; all 18 tools + about/contact/privacy/terms complete, no placeholder/broken pages, og-image final.
- [ ] Original, useful content depth beyond calculators: each tool page has explanatory text/FAQs (verify per page), so the site isn't "thin/tool-only" in review.
- [ ] Real, mostly organic traffic pattern (search/social/referral) — no bought, incentivised, or bot traffic; no traffic spikes from spam posting. (Google doesn't publish a minimum traffic threshold; readiness is about quality + policy compliance, not a magic number.)
- [ ] Privacy policy covers cookies/ads disclosure as required for AdSense + consent handling for EEA/UK visitors if applicable; terms + contact genuine and monitored.
- [ ] No policy risks: no misleading fee/income claims, no copyrighted text/images, no prohibited content, ad placeholders not mimicking content or encouraging accidental clicks.
- [ ] Search Console verified, sitemap submitted, no manual actions; analytics in place to monitor post-approval performance.
- [ ] Owner details/payment/tax setup decided by Masum (identity, payout, tax forms are his to complete — Muse never handles credentials or payment info).
- Expectation: calculator sites monetise modestly per visitor; AdSense is a slow compounding layer on SEO traffic, not launch revenue. Approval is Google's decision and can require fixes/reapplication — plan for that without drama.

---

## 9. Approval matrix — Masum vs Muse

### Needs Masum's explicit approval before doing
- Deploying live (Cloudflare/Hostinger account actions, nameserver change) — his accounts, his passwords (never in chat).
- Creating/using any social account or Page (Facebook, TikTok, Instagram, Reddit, Product Hunt, Indie Hackers) and **every post** (final text + channel) during launch phase.
- Contacting any person/community mods, pitching roundups, or DMing anyone.
- Google Search Console verification, Analytics property, AdSense application (accounts + identity/tax/payment).
- **Any ad spend, boosted post, or paid promotion — zero spend without explicit approval naming budget/channel.**
- Any claim change on site (fee presets, disclaimers), new tool build priorities from feedback, domain/email purchases.

### Muse can prepare without approval (drafts only, nothing sent/posted)
- Post/video drafts, hooks, scripts, captions, screenshot briefs, UTM link sheet, community rule research table, FAQ mining from comments, weekly report compilation, SEO title/description suggestions, new-tool specs from logged requests, AdSense readiness audits against §8.
- Rule: Muse prepares → Masum approves → only then publish/contact/apply/spend. Approval for one post does not blanket-approve the next during launch week.

---

## 10. Launch sequence summary

1. **Deploy + smoke test** (Masum account step, Muse checklist) → og-image.png final.
2. **Measurement + assets ready** (UTM sheet, screenshots, Page/bios drafted, community rules table) → approvals for accounts.
3. **Soft live Day 0** → private bug check → pinned intro.
4. **Days 1–4:** comparison → Etsy stack → Profit Score loop → landed cost, one community at a time, value-first, disclose ownership.
5. **Day 5:** Product Hunt only if ready + approved, else defer.
6. **Days 6–7:** ROAS maths → feedback harvest → weekly report → Masum decides cadence, Search Console/Analytics, PH timing.
7. **Weeks 2+:** 3 posts + 2 videos/week, SEO compounding, AdSense only when §8 fully met + approved. No ad spend without explicit approval at any stage.
