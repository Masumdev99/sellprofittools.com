# QA Audit 02 — Calculator Math + Mobile
**Site:** Sell Profit Tools (`sellprofittools.com`, not yet live) · **Date:** 13 Dec 2026 · **Scope:** audit only, no site files edited
**Files:** `index.html` (1,247 lines, 18 calculators in one `TOOLS` array) + `tools/*/index.html`
**Method:** extracted the calculator JS and ran it in Node (defaults, all-zero, all-negative, targeted edge cases); recomputed expected values independently in Python (31/31 checks); static CSS/mobile audit. No live-browser/device rendering was available to this bot, so mobile findings are from CSS inspection, not screenshots.

**Key structural fact:** all 18 `tools/*/index.html` pages are byte-identical to the homepage except `<title>`, meta description, `og:url`, and the default-open tool (verified by normalised hash). Every math/mobile finding below therefore applies to all 19 pages, and every fix must be applied to all 19 (or, better, generated from one template).

---

## Summary

| Area | Result |
|---|---|
| Core math at default/example values | **PASS 18/18 tools** (31/31 independent Python recomputations match to the cent) |
| Math at non-default / edge values | **FAIL** — 2 wrong-result bugs (Price Psychology band, Pricing markup denominator), plus misleading verdicts at zero/negative in 10 tools |
| NaN / Infinity display | **PASS** — `m()`/`pc()`/`num()` (lines 359–361) convert non-finite to `—`; no `NaN`/`Infinity`/`undefined` string appeared in any of 18 defaults + 18 all-zero + 18 all-negative + 31 targeted runs |
| Typing decimals / clearing a field | **CRITICAL FAIL** — full re-render on every keystroke destroys `29.` and empty fields (Bug #1) |
| Negative / >100% inputs | **FAIL** — `min="0"` is not enforced; no clamping anywhere |
| Mobile layout (static CSS) | **Mostly PASS** — viewport, breakpoints, 16px inputs are right; small overflow/touch-target/iOS-zoom issues |

**Critical bugs (fix before launch):**
1. **Decimal entry is broken in all 18 calculators** — typing `29.99` becomes `2999` (see Bug 1).
2. **Price Psychology** suggests a charm price a whole dollar-band too low for any non-integer price (e.g. $29.99 → tests $28.99).
3. **Pricing & Markup** "Markup on total cost" divides by product cost only: shows 129.2%, correct is 66.7%.
4. **No input validation** — negatives and >100% produce confident, wrong verdicts (e.g. Daily Goal with profit/sale −$5 says "Goal pace ✓ … reaches $3,000").
5. **Marketplace Comparison verdict is always green "good"**, even when every channel loses money.

---

## Per-tool results (defaults independently recomputed)

| # | Tool | Test (defaults) | Expected = Actual | Math | Edge cases |
|---|---|---|---|---|---|
| 1 | Amazon Fee | $29.99, 15% referral, FBA $4.25, cost $9.50 | Profit **$8.14**, margin 27.1%, break-even $20.41 | ✅ PASS | ⚠️ Break-even ignores $0.30 minimum referral (all-zero costs → BE $0.00, true BE $0.30). Referral ≥100% → BE `—` (ok) but no warning |
| 2 | Etsy Fee | $34 + $4.95 ship, 6.5% + 3% + $0.25 + $0.20 | Fees **$4.15** (10.7%), profit **$18.40** | ✅ PASS | ⚠️ Zero revenue → "Etsy takes $0.20 (0.0%)" (false 0%); listing fee hard-coded $0.20 even in €/£ mode |
| 3 | eBay Fee | $49.99 + $6.99, 13.6% + $0.40 | Fees **$8.15**, profit **$19.33**; $8,000 item → tiered fee $1,032.15 ✓; $10.00 order → $0.30/order, $10.01 → $0.40 ✓ | ✅ PASS | ⚠️ 2.35% above-$7,500 tier hard-coded even if user edits FVF rate |
| 4 | Profit Margin | Rev $1,000, COGS $520, other $210 | Gross $480 (48%), markup 92.3%, net **$270** (27%) | ✅ PASS | ❌ All-zero → net margin "0.0%" + verdict **"Healthy net margin"** |
| 5 | Landed Cost | 1,000 × $4.20, freight $850, duty 6%, tax 20% | Total **$6,719.92**, **$6.72/unit**, margin 66.4% | ✅ PASS | ❌ Qty 0 → landed $0.00/unit, gross = full $19.99, verdict **"Workable landed cost"**. Duty base includes freight+insurance (CIF-style; US duty is usually FOB-based) — disclosed in formula, but no country toggle |
| 6 | Break-Even | Fixed $1,200, price $24.99, var $11.50, fee 15% | Contribution $9.74, **124 units/mo**, 4.1/day | ✅ PASS | ✅ Best edge handling: contribution ≤ 0 → "Never" + correct bad verdict. ⚠️ All-zero also says "Each sale loses money" (it breaks even, contribution $0) |
| 7 | ROAS | Spend $500, revenue $2,100, margin 45% | ROAS **4.20×**, BE ROAS 2.22×, profit **$445** | ✅ PASS | ❌ Spend $0 → ROAS "0.00×" + verdict **"ROAS 0.00× beats the 2.22× break-even"**. Margin 0% → "below the —× break-even" |
| 8 | Pricing & Markup | Cost $12 + ship $4.50, fee 15%, margin 25% | List price **$27.50** ✓, profit $6.88 ✓ | ❌ **FAIL (row)** | "Markup on total cost **129.2%**" = (27.50−12)/12 — shipping excluded. Correct: (27.50−16.50)/16.50 = **66.7%**. Fee+margin ≥100% → "Impossible" ✓ but profit shows $0.00 |
| 9 | Discount | $59.99 −25%, cost $24, 100 units | Sale **$44.99**, profit/unit $20.99, needs **71%** more volume | ✅ PASS | ❌ Discount −10% → "needs about **-14%** more units". All-zero → "needs about — more units" while row correctly says "Impossible" |
| 10 | Dimensional Weight | 40×30×20 cm, 2.4 kg, divisor 5000 | Dim **4.80 kg** = billable, cost **$15.36** | ✅ PASS | ❌ Divisor 0 → billable `—` but verdict claims "paying for size" (or "actual weight wins" if box also 0: 0/0=NaN). cm/kg only — FAQ mentions inch/139 divisor but no unit toggle; US users entering inches get silently wrong results |
| 11 | Marketplace Comparison | $39.99 + $4.99, cost $14 | Amazon $19.98, eBay $18.96, Etsy $20.76, Shopify **$23.88** ✓ all recomputed | ✅ PASS | ❌ Verdict **hard-coded `good`** — at price $10/cost $20: "keeps −$15.50 per sale… Share this comparison" in green. eBay row always $0.40/order (own eBay tool: $0.30 ≤ $10). Amazon row excludes inbound/storage/ads while others include shipping cost — comparison quietly favours Amazon. Bar = margin×2, full at 50% margin, scale undisclosed |
| 12 | Profit Score | Margin 28, ROI 85, sales 140, returns 6, ads 11 | **69/100 Grade B** (24.5+21.3+9.3+8.0+6.3) | ✅ PASS | ✅ Best clamping (`cap()`): negatives/>100% bounded 0–100. ⚠️ All-zero still scores 20 (free points for 0% returns/ads) |
| 13 | Product Winner | 4,200 searches, margin 32, 180 rivals, trend +12 | **56/100 TEST SMALL** | ✅ PASS | ✅ Bounded via `cap()`. ⚠️ All-zero scores 30 (0 competitors = full 25 pts). Headline verdict coloured red for TEST SMALL though verdict box is amber. Negative competitors → full competition points |
| 14 | Price Psychology | Price $30, cost $13.50, fee 15% | Charm $29.99, profit **$11.99** ✓ at exactly $30 | ❌ **FAIL** | Any non-integer price drops a band: $29.99 → charm **$28.99** (should test $29.99 vs $30); $30.50 → $29.99 vs "round $31" (7.2% lift claim is an artefact). Price <$1 → all candidates collapse to the same price. All-zero → "Test $0.00 against $0.00" (good verdict) |
| 15 | Bundle | 3 × $14.99 vs bundle $34.99 | Bundle **$8.34** vs singles $9.12, buyer saves $9.98 ✓ | ✅ PASS | ❌ Items 0 → bundle profit $23.94, "buyer saves −$34.99", verdict "Bundling wins". Fractional items (2.5) accepted. Note: default example itself loses vs singles (amber verdict on first load — same for Ad Break-Even and Daily Goal; consider positive defaults) |
| 16 | Return Rate | $44.99, cost $16, fee 15%, returns 12% | True profit **$18.22/order**, BE return rate 66.3%, monthly cost of returns $1,207.49 ✓ | ✅ PASS | ❌ Resellable 150% → BE rate "107.2%"; kept-profit negative → BE rate "−197.4%". Assumes marketplace fees fully refunded on returns (not stated to user) |
| 17 | Ad Break-Even ROAS | Margin 45%, AOV $52, CPC $0.85, conv 3.2% | BE ROAS **2.22×**, CPA $26.56 vs ceiling $23.40, max CPC $0.75 | ✅ PASS | ❌ Conv 0% → "Ads lose **—** per order. Cap bids near $0.00". Margin 0% similar |
| 18 | Daily Profit Goal | Goal $3,000, $11.50/sale, 30 days, now 4/day | **8.7 sales/day**, gap +4.7, 261/mo | ✅ PASS | ❌ Profit/sale $0 or days 0 → "+— / day", "You need — more sales". Profit/sale −$5 → **"Goal pace ✓"**. Revenue row uses unrounded 260.87 sales, not the displayed 261 (off by $4.55) |

**Bonus — Live Product Check** (homepage section, not one of the 18): math itself is correct and its inputs are static HTML (not re-rendered, so decimals type fine — proof Bug 1 is fixable the same way). But its share/copy links point to `https://sellprofittools.com/tools/live-product-check/` — **no such page exists** in `tools/` (will 404). Fee ≥100% → "price would need to be at least —".

---

## Bugs ranked, with exact fixes

### 🔴 Bug 1 — CRITICAL: typing a decimal or clearing a field is destroyed (all 18 tools)
`renderCalc()` rebuilds the entire calculator via `innerHTML` on every `input` event (lines 1044, 1084–1090), writing `value="<parsed number>"` back. So:
- Type `29.` → `parseFloat` = 29 → field re-rendered as `29` → next keystroke `9` gives **`299`**, then `2999`. Entering $29.99 by typing is effectively impossible; only paste or spinner arrows work reliably.
- Clear a field → empty parses to 0 → field instantly shows `0`; the next digit appends (`05`).
- Same for a leading `-` or `.5`.

This will corrupt real user inputs on desktop and mobile alike — the single most damaging bug on the site.

**Fix:** render inputs once per tool; on input, update only the results pane (exactly how the Live Product Check already works). Minimal restructure:
```js
// In renderCalc(), give the results column an id and split rendering:
function renderResults(){ /* headline + bar + rows + verdict + share, from t.calc(v) */ }
inp.oninput = function(){
  var val = parseFloat(inp.value);
  state.vals[t.id][inp.getAttribute("data-key")] = isNaN(val) ? 0 : val;
  renderResults();            // do NOT touch the inputs DOM
};
```
If a full re-render must stay short-term, at minimum preserve the raw text: store `state.raw[t.id][key] = inp.value` and render `value="'+esc(raw)+'"`, and skip re-render while the raw value ends in `.` or is empty/`-`. The split-render fix is strongly preferred (it also fixes the `aria-live` flood, Bug 8).

### 🔴 Bug 2 — No validation: negatives and >100% accepted everywhere
Inputs have `min="0"` but there is no `<form>`, so nothing enforces it; `parseFloat` happily returns −5 (line 1085) and no calc clamps. Verified consequences: Daily Goal −$5/sale → "Goal pace ✓"; Pricing all-negative → "List at −$11.79"; ROAS all-negative → "beats the −2.22× break-even"; Returns 150% / resellable 150%; Discount 120% → sale price −$12.00. Only Profit Score and Winner clamp (via `cap()`).

**Fix:** sanitise centrally, with per-field ranges (trend/margin/ROI may legitimately be negative — clamp those wider, or show an inline hint instead of silently clamping):
```js
var RANGES = { "%":[0,100], "cur":[0,1e7], "#":[0,1e7], "cm":[0,1000], "kg":[0,10000] };
// allow negatives only where meaningful:
var ALLOW_NEG = { trend:[-100,500], margin:[-100,100], roi:[-100,10000] };
function clean(key, unit, val){
  var r = ALLOW_NEG[key] || RANGES[unit] || [0,1e7];
  return Math.max(r[0], Math.min(r[1], val));
}
```
Plus integer enforcement for count fields (`qty`, `items`, `orders`, `sales`, `days`, `competitors`): `val = Math.round(val)`.

### 🔴 Bug 3 — Price Psychology drops a whole dollar band
Candidates are built from `Math.floor(price)` minus a cent (line ~788), so the "charm" price is always below the floor: $29.99 → $28.99, $30.50 → $29.99 vs round $31. The tool's headline advice and "extra sales needed" are wrong for every non-integer input — i.e. most real prices.

**Fix:** anchor on the ceiling (the threshold being tested):
```js
var top = Math.max(1, Math.ceil(v.price));
var cands = [["Round price", top],
  ["Just-under .99", top - 0.01],
  [".95 ending",    top - 0.05],
  [".49 ending",    top - 0.51],
  ["Your price",    v.price]];
var charm = top - 0.01;
```
($29.99 → charm $29.99 vs round $30 ✓; $30 → $29.99 vs $30 ✓; $30.50 → $29.99 vs $31 — now a deliberate, labelled band test.)

### 🔴 Bug 4 — Pricing "Markup on total cost" uses the wrong denominator
Line ~600: `pc((price-v.cost)/v.cost*100)` — excludes shipping, despite the label. Default shows **129.2%**; true markup on total cost ($16.50) is **66.7%**.
```js
["Markup on total cost", isFinite(price) && (v.cost+v.ship) ? pc((price-(v.cost+v.ship))/(v.cost+v.ship)*100) : "—"]
```

### 🟠 Bug 5 — Zero-division is masked as "0.0%" and verdicts turn green
The pattern `rev ? profit/rev*100 : 0` (and equivalents in ~10 tools) turns "undefined" into a confident 0.0%, and several verdicts then read positive: Margin all-zero → "Healthy net margin"; Landed qty 0 → "Workable"; ROAS spend 0 → "0.00× beats break-even"; Fee Comparison always `good`; Bundle items 0 → "Bundling wins". Empty fields hit this too, since empty → 0 (Bug 1 makes clearing a field land here).

**Fix:** return `NaN` from ratios so `pc()` prints `—`, and add a neutral guard verdict per tool:
```js
function ratio(a,b){ return b ? a/b*100 : NaN; }   // pc(NaN) === "—"
// e.g. in landed calc, before computing:
if(!(v.qty>0)) return neutral("Enter a quantity above zero to see landed cost per unit.");
// feecompare verdict:
verdict: best.profit < 0
  ? ["bad", "Every channel loses money at this price — "+best.name+" loses least ("+m(best.profit)+"). Raise the price or cut cost first."]
  : ["good", /* existing text */]
```
Apply the same guard pattern to: margin (revenue 0), roas (spend 0 / margin ≤0), dailygoal (perSale ≤0 or days ≤0), dimweight (divisor ≤0), adbreakeven (conv ≤0 or margin ≤0), discount (pAfter ≤0 already handled in row — reuse in verdict), returns (clamp rate/resell to 0–100 via Bug 2), bundle (items ≥1).

### 🟠 Bug 6 — Currency switch only swaps the symbol
Choosing €/£ relabels hard-coded USD flat fees ($0.30 Amazon minimum, $0.20 Etsy listing, $0.40 eBay, $0.45/$0.30 in comparison) as €/£ with no conversion or note. Either add "flat fees shown in selected currency; US presets" microcopy, or store per-currency presets. Also number formatting stays `en-US` (1,000.00) in € mode.

### 🟡 Bug 7 — Smaller correctness/consistency items
- **Amazon break-even** ignores the $0.30 minimum referral: `be = Math.max(fixed/(1-r/100), 0.30/(r/100)) - shipCharged` approx., or solve piecewise.
- **Fee Comparison** eBay per-order fee should be `rev<=10?0.30:0.40` to match the eBay tool; disclose that Amazon row excludes inbound/storage/ads.
- **Daily Goal** revenue row: use `Math.ceil(monthly)*v.price` to match displayed 261 sales.
- **Winner/Profit Score** award full points for 0 competitors / 0% returns at all-zero input (scores 30 and 20 for an empty product). Consider requiring demand/margin > 0 before those points count.
- **"−$0.00" rows** everywhere a zero cost is subtracted (`"−"+m(0)`); suppress the minus when the value is 0. Negative percents use hyphen `-57.9%` while money uses `−$`; unify in `pc()`.
- **Score bars** use undisclosed scales (margin×2, margin×2.5) and saturate at 50%/40% margin — label the scale or use margin directly.
- **Prototype leakage visible to users:** SEO box shows "(planned)" next to the URL; empty dashed "Advertisement" placeholders render on the page; Live Product Check share URL 404s (no `tools/live-product-check/` page).
- **Defaults that open on a warning:** Bundle, Ad Break-Even and Daily Goal examples all show amber/red on first load. Fine pedagogically, but a first-time visitor may read it as "the tool says this loses money" — consider profitable defaults.

### 🟡 Bug 8 — Accessibility side-effect of re-rendering
`<section id="calc" aria-live="polite">` (line 278) + full `innerHTML` replacement per keystroke = screen readers announce the entire calculator (inputs, FAQs, SEO box) on every digit. Fix with Bug 1's split render, plus move `aria-live` to a small results-summary element only. Also: headings inside `<button class="card">` is invalid nesting; focus is restored after re-render but `selectionStart` is `null` for `type=number` in Chrome, so cursor position is not reliably restored (another symptom of Bug 1).

---

## Mobile audit (static CSS — no device rendering available)

**Passing:**
- Viewport meta correct: `width=device-width, initial-scale=1, viewport-fit=cover` (line 5); no `maximum-scale` zoom-blocking.
- Breakpoints: calc body stacks ≤820px, inputs 2-col → 1-col ≤520px, checker ≤860/520px, footer ≤760px, ad slots ≤640px. At 360px and 390px the layout is single-column with no fixed-width elements.
- Calculator inputs are `type="number" inputmode="decimal" step="any"` (line 1044 template → all 18 tools; also the 6 product-check fields) — correct numeric keypad with decimal point on iOS/Android.
- Input font-size `1rem` (16px) in calculators and search — no iOS focus auto-zoom there.
- `box-sizing:border-box` global; hero `overflow:hidden`; formula/SEO URLs use `overflow-wrap:anywhere`; chips/search/hero-stats wrap; dark mode + `prefers-reduced-motion` handled; bottom safe-area padding present.

**Issues:**
1. **Grid overflow on very narrow screens:** `.grid{grid-template-columns:repeat(auto-fill,minmax(255px,1fr))}` with `.wrap` padding 18px → below ~291px viewport (foldables, small Android) cards overflow horizontally. Fix: `minmax(min(255px,100%),1fr)`.
2. **Results table can clip:** `table.break td:last-child{white-space:nowrap}` inside `.calc{overflow:hidden}` — long values (Fee Comparison "$19.98 · 44.4%", six-figure amounts, "Impossible — sells at a loss") squeeze the label column and can clip rather than wrap/scroll on ~320px. Fix: allow wrap under 520px:
   ```css
   @media(max-width:520px){
     table.break td:last-child{white-space:normal;overflow-wrap:anywhere}
     .inputs,.results,.calc-head,.calc-foot{padding-left:18px;padding-right:18px} /* reclaim 16px */
     .headline .big b{font-size:1.25rem;overflow-wrap:anywhere}
   }
   ```
   (Calc padding stays 26px on mobile, wasting ~14% of a 360px screen.)
3. **iOS zoom on product-check text fields:** `.field .textin{font-size:.95rem}` = 15.2px < 16px → Safari auto-zooms on focus (link + title fields). Fix: `font-size:16px`.
4. **Touch targets below 44px:** global `min-height:40px` for buttons/inputs; `.share-btn` 38px; footer buttons 32px; chips/related ~40px. WCAG AA minimum (24px) is met, Apple HIG 44px is not. Fix: raise to 44px for `.btn,.chip,.share-btn,footer button,details summary`.
5. **Landscape notch:** `viewport-fit=cover` is set but `.wrap` has no `env(safe-area-inset-left/right)` padding — content can sit under the notch in landscape. Fix: `padding-left:max(18px,env(safe-area-inset-left));padding-right:max(18px,env(safe-area-inset-right))`.
6. **No `overflow-x` guard on body** — any single overflowing element (items 1–2) creates horizontal scroll for the whole page. Add `overflow-x:hidden` on `body` as a safety net after fixing root causes.
7. **Decimal keypad + Bug 1:** mobile users are hit hardest by Bug 1 — the decimal key on the numeric keypad produces exactly the `29.` → `299` corruption, with no visible explanation.

---

## Recommended fix order
1. Bug 1 (split render) — unblocks all real usage; also fixes Bug 8.
2. Bug 2 + Bug 5 (validation + zero guards) — stops confident wrong answers.
3. Bugs 3 + 4 (wrong-result math).
4. Create `tools/live-product-check/` page or repoint its share URL; remove "(planned)" text.
5. Mobile items 1–5 (one small CSS block).
6. Apply every fix to all 19 HTML files — or generate tool pages from the homepage template so they can't drift.

*Audit only — no site files were modified. Test harness and raw outputs were kept in `/tmp/qa02/` (ephemeral).*
