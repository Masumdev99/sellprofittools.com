# Tool page fixes (ready to paste), 2026-12-22

Apply to each page's `<head>` and first heading. Keep the current URL (do not change slugs).
H1 = the tool name for that page. The homepage keeps "Know your real profit before you list."

| Page (slug) | H1 | `<title>` | Meta description | Target keyword (US / UK searches) |
|---|---|---|---|---|
| ebay-fee-calculator | eBay Fee Calculator | eBay Fee Calculator 2027: Final Value Fee & Net Profit \| Sell Profit Tools | Work out eBay final value fees, the per-order fee and promoted listing costs, and see what you keep from each sale. Free, no sign-up. | ebay fee calculator (27,100 / 4,400) |
| profit-margin-calculator | Margin Calculator | Margin Calculator: Profit Margin, Markup & Gross Profit \| Sell Profit Tools | Enter cost and price to get profit margin, markup and gross profit instantly, with the formula shown. Free margin calculator for sellers. | margin calculator (90,500 / 27,100) |
| pricing-markup-calculator | Markup Calculator | Markup Calculator: Price From Cost and Target Margin \| Sell Profit Tools | Turn your cost and target margin into the price to list at. Shows markup %, margin % and profit per sale. Free. | markup calculator (14,800 / 1,600) |
| discount-calculator | Discount Calculator | Discount Calculator: Sale Price & Margin After Discount \| Sell Profit Tools | Find the sale price after a percentage off, your margin after the discount and the extra sales you need to break even. | discount calculator (27,100 / 3,600) |
| amazon-fba-fee-calculator | Amazon FBA Fee Calculator | Amazon FBA Calculator: Fees & Profit per Unit \| Sell Profit Tools | Referral fee, FBA fulfilment, storage and ads in one place: your real profit per unit on Amazon. Free FBA calculator. | amazon fba calculator (2,900 / 1,000) |
| etsy-fee-calculator | Etsy Fee Calculator | Etsy Fee Calculator: Listing, Transaction & Payment Fees \| Sell Profit Tools | See every Etsy fee on one order: listing, 6.5% transaction and payment processing, and what you keep. Free. | etsy fee calculator (2,400 / 590) |
| roas-calculator | ROAS Calculator | ROAS Calculator: Return on Ad Spend & Break-Even ROAS \| Sell Profit Tools | Calculate ROAS, cost per order and the break-even ROAS your margin needs before you raise ad spend. | roas calculator (1,300 / 590) |
| dimensional-weight-calculator | Dimensional Weight Calculator | Dimensional Weight Calculator: Billable Weight for UPS, FedEx & DHL \| Sell Profit Tools | Compare box size with actual weight to find the billable weight carriers charge. Free DIM weight calculator. | dimensional weight calculator (1,300 / 70) |

## Same fix on every tool page

1. `og:title` = the page `<title>`; `og:description` = the page meta description; same for `twitter:title` and `twitter:description`.
2. Move the 21-tool grid **below** the tool and its FAQ, and show only 6 related tools there (same cluster). Keep the full list on the homepage.
3. Add this JSON-LD next to the existing `WebSite` block (fill name, url and the page's own FAQ):

```json
{"@context":"https://schema.org","@graph":[
 {"@type":"WebApplication","name":"<H1>","url":"<canonical>","applicationCategory":"BusinessApplication","operatingSystem":"Any","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"}},
 {"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"<question>","acceptedAnswer":{"@type":"Answer","text":"<answer>"}}]}
]}
```

4. Sitemap: add `<lastmod>YYYY-MM-DD</lastmod>` for each URL (date of last real change).
