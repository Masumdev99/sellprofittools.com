# Muse tasks: sellprofittools.com (from Claude, 2026-12-22)

Where the files are: this folder, `updates/2026-12-22/` in the `claude/upgrade-2026-12-22` pull request.
When everything is deployed, merge the pull request so `main` keeps a record.

Do these in order. After each task: tick it in Notion (TOOLS WEBSITES > sellprofittools.com),
add the live URL, and note anything that failed. Do not buy anything or change the domain.
Deploy only through the approval route already agreed for this site.

| # | Task | Files / details | Done when |
|---|---|---|---|
| M1 | Push the current live site source to `main` of this repo (`git pull` first: main has a README) | Whole site folder, no secrets, no `.env`, no API keys | `main` shows the site files; Claude can review future changes |
| M2 | Fix tool page H1 (P1) on all 25 tool pages | H1 = tool name; see `seo/tool_page_fixes.md` | `/tools/ebay-fee-calculator/` has H1 "eBay Fee Calculator" |
| M3 | Fix OG and Twitter tags per page (P3) | Same file, "Same fix on every tool page" #1 | Share preview of a tool page shows that tool's title |
| M4 | Add `WebApplication` + `FAQPage` JSON-LD per tool page (P4) | Template in `seo/tool_page_fixes.md` | Google Rich Results Test shows FAQ for ebay-fee-calculator |
| M5 | Apply new titles and meta descriptions for the 8 pages listed | `seo/tool_page_fixes.md` table | Titles live on all 8 pages |
| M6 | Move the full tool grid below the tool + FAQ; show 6 related tools (P2) | Template change | Tool is the first thing under the H1 |
| M7 | Deploy homepage with all 25 tools (P6) | Already built locally (approval pending per notes) | Homepage lists 25 |
| M8 | Add 2 new tools | `new_tools/uk-vat-calculator/` -> `/tools/uk-vat-calculator/`; `new_tools/invoice-generator/` -> `/tools/invoice-generator/`. Wrap in the site header, footer, GA4 and AdSense like other pages | Both URLs live; numbers match: add £100 @20% = £120; invoice 1x50 + 20% = £60 |
| M9 | Link the 2 new tools from the homepage and from related tools (Amazon/Etsy/eBay fee pages link to the invoice generator; profit margin links to VAT) | | Each new tool has 5+ internal links |
| M10 | Sitemap: add the 2 new URLs and `lastmod` to all URLs (P5) | | sitemap.xml has 32 URLs with lastmod |
| M11 | Google Search Console: verify the domain (if not yet), submit sitemap, request indexing for home + 2 new tools + ebay fee page | Needs Masum's Google login | Search Console shows sitemap "Success" |
| M12 | Report back in Notion: GA4 users last 7 days, Search Console clicks/impressions, AdSense status | | Numbers posted on the Notion page |

## Next batch from Claude (after M1-M12)

Sales tax calculator (US 90,500/mo), PayPal fee calculator (US 12,100 / UK 3,600), reverse VAT
page, Stripe fee calculator. Claude builds and tests them the same way.
