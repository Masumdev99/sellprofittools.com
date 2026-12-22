# Sell Profit Tools — UX / Colour / Customer Psychology Audit (Bot 1)

**Date:** 13 Dec 2026 · **Scope:** audit only, no site files edited
**Read:** `index.html` (1,247 lines), `tools/etsy-fee-calculator/index.html`, `tools/amazon-fba-fee-calculator/index.html`, `tools/profit-score-calculator/index.html` (diff-checked)
**Important structural fact:** every `tools/*/index.html` is a near-identical copy of the homepage (~92.4K each). Only `<title>`, meta description, `og:url` and `state.tool` (line 951, e.g. `"etsy"`) differ. So the correct calculator *is* pre-selected — but it renders in `#calc` (line 278) **below** the full hero, the header ad slot, and all 18 tool cards. That single fact drives Issues #1 and #3.

---

## Score: 68 / 100

| Dimension | /10 | Why |
|---|---|---|
| Colour & trust psychology | 8 | Navy + money-green is the right seller palette; semantic red/amber/green verdicts. Docked for green doing too many jobs and one failing contrast pair. |
| First-5-seconds comprehension | 7 | H1 is excellent; sub-paragraph and stats dilute it; no primary CTA. |
| Visual hierarchy | 6 | Clean, but 18 identical cards + equal-weight stats = no "start here". |
| CTA clarity | 5 | Search box looks like the main action; real action (open a calculator) is a scroll away; tool pages bury the calculator. |
| Calculator flow (inputs → result) | 8 | Live update, prefilled examples, hints, breakdown, verdict, formula, FAQ. Docked for mobile result distance and silent zeroing. |
| Mobile / tap targets | 6 | Responsive grids are solid; targets are 38–40px not 44–48px; no sticky result. |
| Typography / readability | 8 | Sora/Public Sans/IBM Plex Mono is a strong, credible trio. Too much 0.72–0.83rem small print. |
| Trust signals | 6 | Fee-check date + "estimates only" + formula shown = good. Empty ad boxes, visible internal SEO panel, no logo/favicon = trust leaks. |
| Comeback / retention hooks | 4 | Share/copy exist; nothing remembers the user (no recent tools, saved inputs, currency, favourites, bookmark prompt). |
| Accessibility | 6 | Most contrast passes AA; focus states mostly missing; `aria-live` on the whole calculator; colour-only verdicts. |

**Verdict:** a credible, well-built calculator suite wearing a prototype's clothes. The maths experience is better than the arrival experience. Fix arrival + remove prototype artefacts and this is an 80+ site without touching a formula.

---

## What is already working (keep)

1. **Palette psychology is right for sellers.** `--navy:#0c2233` (line 34) reads as bank/finance-grade trust; `--accent:#0e7c5b` green = money/profit/go. Hero gradient navy→navy2 with the green `.hl` highlight on "real profit" (lines 57–63) puts the emotional payoff word in the profit colour. Correct instinct.
2. **H1 (line 243):** "Know your real profit before you list." — outcome + timing + seller language in 7 words. Best line on the site.
3. **Live results, no Calculate button.** Inputs update on `oninput` (lines 1083–1090); prefilled realistic examples mean the result panel is never empty — zero blank-page anxiety, instant "aha" before typing.
4. **Verdict layer.** `.verdict.good/warn/bad` (lines 122–123) translates numbers into a decision ("Thin margin — under 15%…"). Sellers don't want arithmetic, they want a judgement. This is the product.
5. **Transparency as trust:** formula box, FAQ, "Fee presets checked 12 Dec 2026 · estimates only" (line 239), editable fee rates. Showing the maths is the differentiator vs black-box calculators.
6. **Typography:** Sora display / Public Sans body / IBM Plex Mono for numbers (line 22). Mono figures align in `table.break` — receipts/accounting feel, reinforces "real numbers".
7. **Dark mode** via `prefers-color-scheme` (lines 37–41) with a properly re-tuned palette, plus `prefers-reduced-motion` handling (lines 44, 233). Mature touches.
8. **Share/copy built into the result** (lines 1069–1071, WhatsApp/Facebook/X/Telegram + copy summary with the tool URL) — the result itself is the viral unit. Right model for seller groups.
9. **Honest checker note** (line 286): explaining *why* the product-link check is manual builds more trust than faking automation.

---

## Top 10 issues, ranked by impact

### #1 — Tool landing pages bury the calculator the visitor came for 🔴
A Google visitor to `/tools/etsy-fee-calculator/` wants one thing: the Etsy calculator. They get the generic homepage hero ("Know your real profit…"), a search box, 4 stats, an empty ad box, filter chips and 18 cards — and only then `#calc` (line 278) with Etsy pre-selected. On mobile that's ~4–6 screens of scrolling past things they didn't ask for. This is the highest-bounce-risk pattern on the site: **intent mismatch in the first screen.** It also makes every tool page *feel* identical, which reads as low-effort/duplicate to humans, not just search engines.

**Fix (structural, do first):** on tool pages, move `<section class="calc" id="calc">` directly after the hero (or replace the hero with a compact tool header), and move the grid below it as "More tools". Minimum viable version with zero restructuring — auto-scroll is *not* recommended (disorienting); instead shrink the hero on tool pages and add a jump CTA:

```html
<!-- tool pages only: compact hero + jump link -->
<header class="hero hero-tool"><div class="wrap">
  <h1>Etsy Fee Calculator</h1>
  <p class="sub">See exactly what Etsy takes per order — listing, transaction and processing fees, plus your profit.</p>
  <a class="btn primary hero-cta" href="#calc">Calculate my Etsy profit ↓</a>
  <span class="hero-micro">Free · No sign-up · Fees checked 12 Dec 2026</span>
</div></header>
```
```css
.hero-tool{padding:30px 0 28px}
.hero-cta{display:inline-flex;align-items:center;min-height:52px;padding:0 26px;
  font-size:1.02rem;border-radius:12px;text-decoration:none;
  background:#0e7c5b;color:#fff;box-shadow:0 8px 22px rgba(14,124,91,.35)}
.hero-cta:hover{background:#0b6a4d}
.hero-micro{display:block;margin-top:10px;color:#9db8cc;font-size:.88rem}
#calc{scroll-margin-top:16px}
```
And in the DOM order on tool pages: hero → `#calc` → checker → grid ("All 18 tools") → panel → footer. Homepage keeps grid-first. *(If the build is templated from one source, this is a per-page body-order flag, not 18 hand edits.)*

### #2 — Empty ad placeholders are the first thing under the hero 🔴
`.ad-header` (lines 265–269, CSS 169–178) renders a 110px dashed box labelled "Advertisement / responsive leaderboard · space reserved so the page never jumps" **before** the tools. Psychology: (a) it announces "this site exists to show you ads" before delivering any value — the exact trust calculation sellers make in 3 seconds; (b) the copy is developer-internal language ("space reserved so the page never jumps") — it tells the visitor they're looking at an unfinished prototype; (c) dashed-border empty boxes are the universal visual signature of a parked/placeholder site. Same problem in `.ad-footer` (lines 344–348) and the JS `adSlotHtml()` (lines 1034–1038, currently unused in render — good, keep it unused until ads are real).

**Fix:** until AdSense is live, delete/hide all three slots. Reserve space later via `min-height` on the real ad container only. If a slot must stay for layout testing, never ship the internal copy:
```css
/* pre-AdSense: no visible placeholders */
.adslot{display:none}
```
When ads go live: keep `.ad-label` (honest labelling is good practice) but drop `.ad-size` text entirely, cap at one slot above the fold *below* the calculator result, and never between hero and first tool on mobile.

### #3 — Internal SEO panel is visible to customers 🔴
`renderCalc()` lines 1077–1080 render a "Search listing for this page (SEO)" box showing the planned URL with **"(planned)"**, title/description character counts and "FAQ schema + internal links below". To a seller this reads as: unfinished site, built for Google not for me, possibly not even live yet. It directly contradicts the trust the formula/FAQ build. Same family: `.owner` badge CSS (line 156) and "planned public URL" comments are fine in code, but nothing internal should render.

**Fix:** remove the seo-box block from `renderCalc()` output; keep the data in the `TOOLS` objects for the build/meta. Replace that column space with user value — "Related tools" already exists there (line 1081); promote it and add a trust card:
```html
<div class="panel trust-card"><h3>Why sellers trust these numbers</h3>
<ul class="check">
<li><span class="box"></span><div><b>Fees checked 12 Dec 2026</b><span>Every preset is editable — match it to your dashboard.</span></div></li>
<li><span class="box"></span><div><b>Full formula shown</b><span>No black box. Check every line yourself.</span></div></li>
<li><span class="box"></span><div><b>No sign-up, nothing stored</b><span>Your numbers stay in your browser.</span></div></li>
</ul></div>
```
*(Only claim "nothing stored" if analytics/cookies truly don't store inputs — verify before shipping that line.)*

### #4 — No primary CTA; search box impersonates one 🟠
The hero's biggest interactive element is the search input (lines 245–255), styled like a Google box. But a first-time seller's job isn't to *search* 18 tools — it's to check profit on the marketplace they sell on. Search-first design adds a decision ("what do I type?") where a tap should be. The currency selector gets equal visual weight to search, though it's a set-once preference. Meanwhile `.hero-stats` (lines 256–261: 18 / 4 / 0 / 100%) are vanity metrics — sellers don't care that there are 18 tools; "0 sign-ups" is the only one that reduces friction, and it's third.

**Fix:** three marketplace quick-start buttons (the actual top jobs) + demote search/currency:
```html
<div class="quickstart">
  <button class="qs" data-tool="amazon">Amazon profit</button>
  <button class="qs" data-tool="etsy">Etsy fees</button>
  <button class="qs" data-tool="ebay">eBay fees</button>
  <a class="qs ghost" href="#all-tools">All 18 tools ↓</a>
</div>
<p class="hero-micro">Free · No sign-up · Results update as you type</p>
```
```css
.quickstart{display:flex;flex-wrap:wrap;gap:10px;margin-top:4px}
.qs{min-height:52px;padding:0 22px;border-radius:12px;border:0;cursor:pointer;
  background:#0e7c5b;color:#fff;font-weight:700;font-size:1rem}
.qs:hover{background:#0b6a4d}
.qs.ghost{background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.3);
  color:#fff;display:inline-flex;align-items:center;text-decoration:none}
```
Wire `.qs[data-tool]` to the existing `openTool(id,true)` (line 1109). Keep search below as secondary ("or search all tools…"). Replace the 4 stats with the one micro-line above — less to read, same reassurance.

### #5 — Hero sub-paragraph is a feature dump 🟠
Line 244: 45 words listing fees, landed cost, margins, Profit Score, Product Winner Checker, live checker, maths shown, no sign-up, live results, shareable. In 5 seconds a visitor reads the H1 + maybe 8 words of the sub. The list also front-loads two *named features* (Profit Score / Winner Checker) that mean nothing to a newcomer — insider vocabulary before value.

**Fix:** one sentence, benefit + friction-removal only:
```html
<p class="sub">Free calculators for Amazon, Etsy, eBay and Shopify sellers. Enter your price and cost — see your true profit after every fee, with the full maths shown.</p>
```
Move feature names to their cards, where context exists.

### #6 — 18 identical cards = choice paralysis, no guidance 🟠
`.grid`/`.card` (lines 84–91, rendered 977–981): every card same size, same green tag, same "Open calculator →". Nothing says "start here", "most used", or "new". Sellers scan for their marketplace name; category tags ("Marketplace fees" ×3) repeat without differentiating. Hick's Law: 18 equal options + 6 filter chips is a wall, especially on mobile (18 stacked cards ≈ 9 screens before the calculator).

**Fixes (cheap, compounding):**
- Add a "Most used" badge to Amazon/Etsy/eBay/Profit Margin cards and sort those first in `TOOLS` order / grid render.
- Differentiate tags by marketplace colour dot (Amazon orange, Etsy orange-red, eBay blue — as *dots*, not full brand takeover; check trademark comfort, dots + names in text is standard nominative use).
- On mobile, collapse grid to 2 columns of compact cards or a list row (name + arrow) so all 18 are scannable in ~2 screens:
```css
.card .pop{align-self:flex-start;font-size:.7rem;font-weight:800;letter-spacing:.05em;
  text-transform:uppercase;background:var(--amber-soft);color:#8a5a06;
  border-radius:999px;padding:3px 10px}
@media(max-width:640px){
  .grid{grid-template-columns:1fr 1fr;gap:10px}
  .card{padding:14px}.card p{display:none} /* name+tag+open only */
  .card h3{font-size:.98rem}
}
```
*(Hiding `p` on mobile is a trade-off — test; alternative is 2-line clamp. Either beats 9 screens.)*

### #7 — Mobile calculator: result is far from the typing 🟠
`.calc-body` stacks at ≤820px (line 100): inputs first, `.results` after. Amazon/Etsy have 8 inputs — on a phone the user edits field 1 and the profit number they care about is 1.5 screens below, invisible while typing. The core magic ("results update as you type", promised in the hero) is literally not visible on the device most sellers will use. Also `renderCalc()` rebuilds the whole calculator DOM on every keystroke and restores focus/caret manually (lines 1085–1088) — works, but any hiccup drops the keyboard mid-typing, a classic mobile rage-quit.

**Fix:** sticky mini-result bar on mobile that mirrors headline #1:
```css
.sticky-result{display:none}
@media(max-width:820px){
  .sticky-result{display:flex;justify-content:space-between;align-items:center;gap:12px;
    position:sticky;bottom:0;z-index:20;margin:0 -18px;padding:12px 18px;
    background:var(--navy);color:#fff;font-weight:700;
    padding-bottom:max(12px,env(safe-area-inset-bottom))}
  .sticky-result b{font-family:"IBM Plex Mono",monospace;font-size:1.25rem}
  .sticky-result .pos{color:#4fd6a8}.sticky-result .neg{color:#f08a82}
}
```
```html
<!-- inside .calc, after .calc-body; JS updates text from r.head[0] -->
<div class="sticky-result" aria-hidden="true"><span id="sr-label">Profit per unit</span><b id="sr-value" class="pos">$0.00</b></div>
```
Longer term: update only `.results` innerHTML on input instead of re-rendering inputs — removes the focus-restore hack entirely.

### #8 — Nothing remembers the user: no comeback mechanics 🟠
No `localStorage` anywhere (grep: zero hits). Currency resets to USD, inputs reset to examples, no recent/favourite tools, no saved scenario, no bookmark prompt. For a tool site, return visits are the business (and the ad revenue). Sellers re-check the same product weekly — if the site remembered their last inputs, reopening *is* the habit loop. Currently every visit is a cold start, and the only retention device is share buttons (acquisition, not retention).

**Fix (small JS, big habit value):**
```js
// persist currency + last tool + inputs per tool
try{
  var saved=JSON.parse(localStorage.getItem("spt")||"{}");
  if(saved.cur){CUR=saved.cur;$("currency").value=CUR;}
  if(saved.vals){Object.keys(saved.vals).forEach(function(k){
    if(state.vals[k])Object.assign(state.vals[k],saved.vals[k]);});}
}catch(e){}
function persist(){try{localStorage.setItem("spt",
  JSON.stringify({cur:CUR,vals:state.vals,tool:state.tool}));}catch(e){}}
// call persist() in input handler + currency onchange
```
Plus: a "★ Save this tool" / recent-tools row under the hero for returning users, and after first copy/share, a gentle one-time prompt: "Bookmark this calculator — your numbers will be here when you come back." Note: persisting inputs makes the Issue #3 claim "nothing stored" false — choose wording "stored only on your device" (which is itself a trust plus).

### #9 — Colour system: green does too many jobs; verdicts are colour-only 🟡
`--accent` green is simultaneously: links (`a{color:var(--accent)}` line 47), card tags, "Open calculator", primary buttons, positive numbers (`.pos`), focus rings, share hover, related-tool buttons, SEO URL. When everything is green, nothing is the action. Primary CTA (`.btn.primary`, line 126) doesn't outrank a card tag. Separately, `.verdict` good/warn/bad (lines 122–123) differ only by background tint — no icon, no left border, no bold lead word — so colour-blind users (~8% of men) and anyone glancing fast must read the full sentence to get the judgement. The product checker already does this right with ✓/△/✕ (lines 1164–1166); the main calculator verdicts don't.

**Fix:**
```css
/* reserve filled green for the ONE primary action per view;
   links/tags go navy or muted-green text only */
a{color:#0b6a4d;text-decoration:underline;text-underline-offset:2px}
.card .open{color:var(--navy);font-weight:700}
.card .open::after{content:" →";color:var(--accent)}
.btn.primary{background:var(--accent);color:#fff;
  box-shadow:0 6px 18px rgba(14,124,91,.30);min-height:48px;padding:10px 22px}
.verdict{border-left:5px solid transparent;font-weight:500}
.verdict.good{border-left-color:var(--accent)}
.verdict.warn{border-left-color:var(--amber)}
.verdict.bad{border-left-color:var(--bad)}
.verdict b.lead{display:block;font-size:1rem;margin-bottom:2px}
```
And in verdict strings, lead with a judgement word: `"<b class='lead'>✓ Healthy margin</b> Protect it: watch storage fees…"`, `"△ Thin margin"`, `"✕ Losing money"`. Scannable in under a second; colour becomes reinforcement, not the only signal.

### #10 — Accessibility & tap-target gaps 🟡
Measured contrast (WCAG relative luminance, computed from the actual hex values):

| Pair | Ratio | Verdict |
|---|---|---|
| `--ink #12212e` on `--bg #f4f6f8` | 15.11:1 | ✅ AAA |
| `--muted #5a6b78` on white / bg / surface2 | 5.51 / 5.09 / 4.90:1 | ✅ AA |
| `--accent #0e7c5b` on white (links, `.pos`, btn text inverse) | 5.18:1 | ✅ AA |
| `--accent` on `--accent-soft #e2f2ec` (`.card .tag`, `.badge`, line 88) | **4.48:1** | ⚠️ fails AA for small text (needs 4.5) — and tags are 0.72rem bold uppercase, the hardest to read |
| `--amber #b97a0c` on `--amber-soft #fdf0d8` (`.owner`, line 156) | **3.18:1** | ❌ fails AA |
| `--bad #b3372f` on white / bad-soft | 5.99 / 5.04:1 | ✅ AA |
| Hero `.hl #4fd6a8` on navy; sub `#c4d6e4` on navy | 8.91 / 10.90:1 | ✅ AAA |
| Dark mode muted/accent/ink on surface | 7.40 / 7.45 / 14.25:1 | ✅ AAA |
| `--line #dbe3ea` on white (input/card borders) | 1.30:1 | ⚠️ input boundaries nearly invisible in bright light — fields rely on bg tint alone |

Other gaps: global `min-height:40px` (line 46) is below the 44px (Apple) / 48px (Material) guideline; `.share-btn` is 38px (line 184), `footer button` 32px (line 165). Focus: `.searchbox input` and `.currency select` have `outline:0` with **no** `:focus-within` replacement (lines 68, 70) — keyboard users get no visible focus in the hero; buttons/cards/chips have no `:focus-visible` style at all. `#calc aria-live="polite"` (line 278) wraps the entire calculator — screen readers may announce huge DOM rebuilds on every keystroke; the live region should be the verdict/headline only. Small print: `.strip` 0.83rem, `.hint` 0.8rem, tags 0.72rem, `.ad-label` 0.68rem — hints carry real instructions ("Etsy fees apply to this too") at 12.8px muted.

**Fix pack:**
```css
:root{--accent:#0b6f52;--amber:#8a5a06;--line:#c3d0db} /* tag ≈5.0:1, amber ≈4.6:1, borders visible */
button,input,select,summary{min-height:44px}
.share-btn{min-height:44px;padding:9px 16px}
footer button{min-height:40px;padding:8px 0}
.chip{min-height:44px;padding:8px 18px}
.searchbox:focus-within,.currency:focus-within{
  box-shadow:0 0 0 3px rgba(79,214,168,.55)}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:6px}
.field .hint{font-size:.85rem}
.card .tag,.calc-head .tag{font-size:.75rem}
```
And move `aria-live="polite"` from `#calc` to a visually-hidden status element updated with headline+verdict text only (debounced ~600ms), or set `aria-live="off"` on inputs' container.

---

## Calculator-flow friction (detail)

- **Prefilled examples anchor + confuse.** Amazon defaults ($29.99 / $9.50 cost…) produce a confident-looking profit before the user types anything. Some users will screenshot/share the *example* thinking it's theirs, or anchor their pricing to it. Label it: small "Example values — type yours over them" caption above inputs, or tint untouched fields. The Reset button copy "Reset example values" (line 1070) already admits they're examples — surface that fact *before* the result, not only on the reset button.
- **Silent zeroing.** Clearing a field → `isNaN(val)?0:val` (line 1085). Deleting the price to retype flashes profit to a scary negative. Better: treat empty as "—" in results or keep last valid value until blur. At minimum, don't flip the verdict to red mid-edit.
- **No what-if slider.** Sellers think "what if I price at $34.99?" — a price slider/stepper under the headline ("Try price: −/+") turns one calculation into exploration, which is where time-on-site and return visits come from. Later-phase, high value.
- **8 equal inputs, no grouping.** Amazon's 8 fields mix "your numbers" (price, cost) with "preset rates" (referral %, FBA fee). Group: "Your product" vs "Amazon's cut (preset — edit if yours differs)". Reduces perceived effort; most users only touch 3–4 fields.
- **Copy is the primary button; share is secondary.** Psychologically right for seller groups (paste into WhatsApp/Telegram/Facebook group). Keep. But add the verdict word into copied text (currently headline + rows + URL, lines 1099–1101) — "✓ Healthy margin" travels better than raw rows.
- **Checker flow** (lines 280–340) is well-sequenced (steps 1-2-3 in results column) but the amber `.manual-note` warning box appears *before* the inputs — a caution before value. Move it below the link field as a hint, or shrink to one line; don't make the first thing in a tool a disclaimer.

## Trust signals audit

**Present:** fee-check date (twice), "estimates only", editable presets, formula + FAQ per tool, About/Contact/Privacy/Terms in footer (line 355), honest manual-check explanation, no fake testimonials/counts (good — invented social proof would backfire with sellers).
**Missing/leaking:** no logo — `.strip` brand is just the domain in bold (line 237) and favicon is empty `data:,` (line 7): no tab icon = looks unfinished and kills tab-recognition for return visits. No About/contact in header (footer only). "(planned)" SEO box + ad placeholders (Issues #2/#3). Hero stats claim "100% of the formula shown" — unverifiable puffery next to genuinely verifiable claims; cut. Currency selector offers €/£ but fee presets are US-centric (Etsy processing "US example", eBay US categories) — a € user may trust presets that don't apply; add microcopy "Presets are US rates — edit % for your country" near currency or in calc head. Date "12 Dec 2026" will silently age — plan a monthly re-check ritual and update the date; a stale date is worse than none.

**Quick trust pack:** real favicon (green "$" / chart glyph on navy, SVG), wordmark "Sell**Profit**Tools" with Profit in green, header links (All tools · About · Contact), and under-hero microline from Issue #4.

## Comeback psychology (what makes a seller return)

1. **Remembered inputs** (Issue #8) — the single strongest hook for calculators.
2. **Recent/favourite tools row** for returning visitors ("Pick up where you left off").
3. **Verdict identity:** Profit Score grade/badge is inherently shareable and re-checkable ("did my product improve to A?") — give it hero/card prominence as the flagship, not equal billing with Discount Calculator.
4. **Saved scenarios / compare:** "Save this check" list (localStorage) turns one-off maths into a product shortlist the user returns to. Later phase.
5. **Freshness signal:** "Fees re-checked [month]" updated monthly gives a reason to re-verify before each listing batch.
6. **Bookmark prompt after first successful copy** (peak satisfaction moment), once only, dismissible.

---

## Quick wins (≤1 day, mostly CSS/copy)

1. Hide `.adslot` until real ads exist; delete internal ad copy. *(Issue #2)*
2. Remove SEO box from `renderCalc()` output. *(Issue #3)*
3. Shorten hero sub; replace 4 stats with one micro-line. *(Issues #4/#5)*
4. Add marketplace quick-start buttons wired to `openTool()`. *(Issue #4)*
5. Contrast tokens: `--accent:#0b6f52`, `--amber:#8a5a06`, `--line:#c3d0db`; 44px targets; `:focus-visible` + hero focus rings. *(Issue #10)*
6. Verdict left-border + ✓/△/✕ lead words. *(Issue #9)*
7. "Example values" caption above inputs; verdict word in copied summary.
8. Favicon + wordmark; header About/Contact links.
9. Mobile compact grid (2-col, hide/clamp card descriptions). *(Issue #6)*
10. "Most used" badges on Amazon/Etsy/eBay/Margin cards. *(Issue #6)*

## Later (structural / JS)

1. Tool pages: calculator-first layout + compact tool hero with CTA. *(Issue #1 — highest impact, do first among "later")*
2. Mobile sticky result bar; results-only re-render on input. *(Issue #7)*
3. localStorage: currency, inputs, last tool, recents/favourites, saved checks. *(Issue #8)*
4. Price what-if slider/stepper; input grouping ("Your product" / "Marketplace's cut").
5. Empty-field handling (no silent zero / red-flash mid-edit).
6. `aria-live` scoped to verdict status only.
7. Monthly fee re-check + date update process; country preset selector (US/UK/EU) if €/£ traffic grows.

---

*Audit only — no site files were modified. Line numbers refer to `index.html` as read 13 Dec 2026; tool pages share the same CSS/JS, so fixes apply site-wide from the single source.*
