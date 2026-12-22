# Sell Profit Tools — Live করার exact steps (Google verification পরে)

Domain: sellprofittools.com — Hostinger-এ কেনা হয়ে গেছে। এখন parking page-এ আছে (A 2.57.91.91)।

## Ready files
- `index.html` — homepage, ১৮টা calculator
- `tools/<slug>/index.html` — ১৮টা per-tool SEO page (নিজস্ব title/description/canonical)
- `about/ contact/ privacy/ terms/` — legal pages
- `sitemap.xml` (২৩ URL), `robots.txt`, `404.html`, `og-image.svg`
- `sellprofittools-live.zip` — upload-এর জন্য ready zip

## Option A — Cloudflare Pages (recommended, free)
1. cloudflare.com-এ free account খোলো (Masum নিজে, password chat-এ নয়)।
2. Workers & Pages → Create → Pages → Upload assets → project name: `sellprofittools` → `sellprofittools-live.zip` upload → Deploy।
3. Project → Custom domains → `sellprofittools.com` আর `www.sellprofittools.com` যোগ করো। Cloudflare দুটো nameserver দেবে।
4. Hostinger hPanel → Domains → sellprofittools.com → Nameservers → Change → Cloudflare-এর দুটো nameserver বসাও। Save।
5. ১–৬ ঘণ্টায় DNS propagate হবে, SSL Cloudflare নিজে দেবে। তারপর https://sellprofittools.com live।

## Option B — Hostinger hosting (যদি hosting plan থাকে)
1. hPanel → Websites → Add website → sellprofittools.com (existing domain)।
2. File Manager → `public_html` → default file মুছে `sellprofittools-live.zip` upload → Extract।
3. hPanel → SSL → free Let's Encrypt install → Force HTTPS on।
4. DNS Hostinger-এই থাকবে; parking A record (2.57.91.91) hosting IP দিয়ে replace হবে automatically website add করলে।

## DNS records (Cloudflare route-এ automatic, তবু reference)
- `@` CNAME → `sellprofittools.pages.dev` (proxied)
- `www` CNAME → `sellprofittools.pages.dev` (proxied)
- Email পরে: MX + SPF/DKIM তখন যোগ হবে। এখনকার SPF `-all` / DMARC reject ঠিক আছে।

## Live হওয়ার পর (পরে, Masum approve করলে)
- Google Search Console verification (TXT record) + sitemap submit
- Google Analytics, AdSense application
- og-image.png (1200×630) final করা — এখন svg আছে

## Masum-এর একটাই step এখন
Cloudflare free account খুলে zip upload করে custom domain যোগ করা, তারপর Hostinger-এ nameserver বদলানো। অথবা browser-এ login করে আমাকে approve দিলে আমি guide করে দেবো — password কখনো chat-এ নয়।
