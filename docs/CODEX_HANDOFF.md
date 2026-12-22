# Dash Website to Codex Handoff

Prepared: Tue 22 Dec 2026, about 08:05 IST, for Divay Kumar.
Purpose: hand all future development and optimization of the Dash website (`https://getdashnow.com`) to Codex, so website work does not consume Grok build tokens.
Security: this file contains NO passwords, API keys, tokens or private phone numbers. It only says where each account is managed.
Style rule used throughout: no em dashes or en dashes, only " - ".

How to use: open the site repo `https://github.com/divayhere/getdashnow-site`, read this file top to bottom, then paste the starter prompt in Section 12 into Codex.

Copies of this file:
- `divayhere/dash`, branch `website-docs`, path `website-docs/CODEX_WEBSITE_HANDOFF.md` (private repo, dedicated docs branch, same layout as `gtm-docs/` on `cursor/gtm-docs-6b7f`).
- `divayhere/getdashnow-site`, branch `main`, path `docs/CODEX_HANDOFF.md` (public repo, see Section 9).

---

## 1. Overview and Live URLs

| Item | Value |
|---|---|
| Live site | https://getdashnow.com/ |
| Privacy Policy | https://getdashnow.com/privacy/ |
| Terms of Service | https://getdashnow.com/terms/ |
| Site repo (public) | https://github.com/divayhere/getdashnow-site |
| Deploy branch | `main` (only branch) |
| Current HEAD | `7e30bde` - "Show source names under each demand source and rename forums heading" (15 Dec 2026, 21:50 IST) |
| Hosting | GitHub Pages, source = `main` branch, `/` (root), legacy build |
| Custom domain | `getdashnow.com` via `CNAME` file in repo root |
| HTTPS | Enforced. Let's Encrypt certificate for `getdashnow.com` and `www.getdashnow.com`, expires 13 Mar 2027 (auto-renewed by GitHub) |
| DNS provider | Hostinger (nameservers `pixel.dns-parking.com`, `byte.dns-parking.com`) |
| Stack | Plain static HTML, CSS and vanilla JS. No framework, no build step, no package.json, no npm dependencies |

Live check done while preparing this handoff (22 Dec 2026, about 08:00 IST):
- `https://getdashnow.com/`, `/privacy/`, `/terms/` return HTTP 200 (`server: GitHub.com`, `cache-control: max-age=600`).
- `http://getdashnow.com/` returns 301 to `https://getdashnow.com/`.
- `https://www.getdashnow.com/` returns 301 to `https://getdashnow.com/`.
- `https://divayhere.github.io/getdashnow-site/` returns 301 to `https://getdashnow.com/`.
- `/robots.txt` and `/sitemap.xml` return 404 (neither file exists).
- Lighthouse 12.8.2 on the home page: mobile Performance 100, Accessibility 98, Best Practices 100, SEO 100. Desktop all the same. Mobile LCP 1.3 s, CLS 0, TBT 0 ms. Total weight about 204 KiB mobile, 290 KiB desktop.

Deploy mechanism: any push to `main` in `getdashnow-site` is published by GitHub Pages automatically, usually within 1 to 2 minutes. There is no CI workflow and no staging site. Whatever lands on `main` goes live.

---

## 2. Complete Repository and File Map

Repo tree at `7e30bde` (sizes in bytes):

```
.nojekyll                         0       Tells GitHub Pages to skip Jekyll processing. Keep it.
CNAME                             15      Contains exactly: getdashnow.com. Do not edit or delete.
index.html                        59028   Home page (single landing page)
styles.css                        14749   All styles for all 3 pages
script.js                         4256    Home page behavior: reveal animations, industry marquee, connector request modal
privacy/index.html                7055    Privacy Policy (last updated December 13, 2026)
terms/index.html                  6889    Terms of Service (last updated December 13, 2026)
assets/brand-manifest.json        1768    Brand palette, logo asset list, usage notes
assets/dash-lockup-nav.png        14545   384x132. Header and footer logo, shown inside a royal blue rounded badge (.logo-pill)
assets/dash-lockup.png            57577   1406x483. Full lockup (icon + Dash). Not placed on a page right now, keep as master
assets/dash-mark-512.png          110078  512x512. Square icon mark. Used as 512 favicon and as the 72x72 mark in the final CTA section
assets/dash-wordmark.png          469638  1446x667. Wordmark only. Not used in the UI (its blue is slightly off, see manifest)
assets/apple-touch-icon.png       15242   180x180. iOS home screen icon
assets/favicon-32.png             1462    32x32. Browser tab icon
assets/og-image.png               46919   1200x630. Social share image, lockup centered on royal blue
assets/connectors/*.png           10 files, about 89 KB total. Procurement/ERP logos: coupa, dynamics-365, gep, ivalua, jaggaer, netsuite, odoo, oracle, sap-ariba, workday
assets/enterprise-logos/*.png     130 files, about 201 KB total. Grayscale enterprise logo wall in the "Global demand" section
```

Total repo working size about 1.5 MB. There is no README in the repo today.

### Logo rule (mandatory)
- Use the finalized Dash logo PNG files exactly as they are. **Never redraw, trace, recolor, vectorize or regenerate any Dash logo.**
- If a smaller size is needed for performance, export a resized copy from the existing PNG (resize only) and keep the original file.
- `assets/brand-manifest.json` records the source: "Divay's finalized PNGs, cropped and resized only. No redrawn vectors."
- Brand palette: royal blue `#1D1FDA`, cream `#FDF6E2`, lime `#DCFB45`, ink `#0B0B1F`. Page background `#FCFCF7`.
- Font stack: `"Inter","Geist",ui-sans-serif,system-ui,-apple-system,...`. No web font is loaded, so visitors see their system font.

### Third-party logos
- The enterprise logo wall (130 logos) and the connector logos are trademarks of their owners. They are shown as a visual "demand" backdrop (`aria-hidden="true"`) and as connector names. Do not add wording that claims these companies are Dash customers or partners unless Divay confirms it.

---

## 3. Page Structure and Content Map (Home Page)

Sections in order, top to bottom:

1. **Header (`.nav`)**: logo badge, links "How it works" (`#how`), "Industries" (`#industries`), "Dedicated AI Sales Rep" (`#dedicated-ai-sales-rep`), "For enterprise" (`#plug-in`), button "Start on WhatsApp".
2. **Hero**: pill "Built for B2B suppliers", H1 "Your B2B Distributor.", lede about finding buyers, qualifying deals, proposals, negotiations, closure, "Right from WhatsApp." CTA "Start on WhatsApp" + note "No account needed. Just say hi." Three cards: 01 Finds buyers, 02 Works every deal, 03 Closes orders.
3. **Global demand (`#enterprise-demand`)**: animated enterprise logo matrix behind a card. Eyebrow "Global demand", H2 "Built to connect suppliers with global enterprise demand", "Verified manufacturers and traders receive live buyer requirements across 100+ industries.", badge "Join a network of 50,000+ suppliers", CTA "Join on WhatsApp", link "Plug into the network".
4. **Mission (`#mission`)**: "Built for suppliers." Supplier-first copy. Tags: Manufacturers, Traders, Wholesalers, Vendors, Independent B2B pros.
5. **Industries (`#industries`)**: "Make it or move it. Dash finds the buyers." Four moving rows of industry chips (about 115 industries) plus a regions row (North America, Europe, South America, Asia & India, Middle East, Africa, Oceania, Global Buyer Discovery). The marquee reacts to mouse position (`script.js`).
6. **Sources (`#sources`)**: "Demand is everywhere. Dash watches it." List of 5 source groups with example names:
   - Government & procurement portals: SAM.gov, UK Contracts Finder, Find a Tender, World Bank, TED Europa
   - **Industry Forums**: SignForums, ElectricianTalk, ContractorTalk
   - Trade blogs & publications: IndustryWeek, Packaging World, Food Processing
   - Social media: LinkedIn, X, Facebook
   - Open web demand: Thomasnet, Alibaba RFQs, Global Sources, Kompass
   CTA "See what Dash finds" (WhatsApp).
7. **How it works (`#how`)**: "You talk. Dash closes." Four steps: Tell Dash what you sell; Dash finds real buyers; You approve deals; Dash closes them.
8. **Dedicated AI Sales Rep (`#dedicated-ai-sales-rep`)**: "Coming soon" badge, description, lime button "Get early access on WhatsApp" with a prefilled message asking to join the early access list.
9. **For enterprise (`#plug-in`)**: "Plug into the Dash network". Connect via MCP or API, RFQ/RFP/RFI routing. Grid of 10 connector logos. Button "Request a connector" opens a modal form.
10. **Final CTA**: Dash mark, "Your next order is out there. Dash will close it.", "Start on WhatsApp".
11. **Connector modal (`<dialog id="connector-modal">`)**: fields Name, Work email, Organization. On submit, `script.js` POSTs JSON `{name, work_email, organization}` to `https://dash-divay-staging.fly.dev/public/connector-requests`. Success shows "Request received". Failure shows "Could not send your request right now. Please try again or email hello@getdashnow.com."
12. **Footer**: logo badge, `mailto:hello@getdashnow.com`, Privacy Policy, Terms of Service, WhatsApp, "(c) 2026 Dash. All rights reserved."

### WhatsApp deep links
- Main CTA (used 6 times on home, 2 times each on privacy and terms): `https://wa.me/917703808101?text=Hi%20Dash`
- Dedicated AI Sales Rep early access: `https://wa.me/917703808101?text=Hi%20Dash%2C%20put%20me%20on%20the%20early%20access%20list%20for%20the%20Dedicated%20AI%20Sales%20Rep.`
- `917703808101` is the public Dash WhatsApp Business number shown on the live site. Do not change the number or the prefilled texts without Divay's OK.
- All WhatsApp links open in a new tab with `rel="noopener"`.

### Forms, tracking and verification tags
- One form only: the connector request modal (above).
- The backend endpoint is the Dash **staging** app on Fly.io. Its CORS preflight currently allows origin `https://getdashnow.com` (checked 22 Dec 2026). If the backend moves to production, update the `ENDPOINT` constant in `script.js` together with the backend owner.
- **No analytics, no tracking pixels, no tag manager** on any page.
- `<meta name="facebook-domain-verification" content="sc6v7mumh50gw93ruvjwf2e159r5ny" />` is on the home page for Meta domain verification. Keep it.

### SEO and social tags (home page)
- `<title>` Dash - Your B2B Distributor
- meta description, canonical `https://getdashnow.com/`
- Open Graph: title, description, type website, url, image `/assets/og-image.png` (1200x630)
- Twitter: `summary_large_image` + image
- theme-color `#1D1FDA`, favicon 32 and 512, apple-touch-icon
- Privacy and terms pages have the same tag set, with thin descriptions ("Dash Privacy Policy.", "Dash Terms of Service.").
- Missing today: `robots.txt`, `sitemap.xml`, JSON-LD structured data, `og:site_name`, `twitter:title`/`twitter:description`, custom 404 page.

---

## 4. Hosting, DNS and Deployment Runbook

### DNS topology (public DNS lookup, 22 Dec 2026)
| Name | Type | Value | TTL | Purpose |
|---|---|---|---|---|
| `@` | A | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 | 300 | GitHub Pages apex IPs |
| `@` | AAAA | none published | - | GitHub also supports 2606:50c0:8000::153 to 2606:50c0:8003::153 (optional) |
| `www` | CNAME | `divayhere.github.io.` | 300 | www goes to GitHub Pages, which redirects to the apex |
| `@` | MX | `1 smtp.google.com.` | 3600 | Google Workspace mail for hello@ |
| `@` | TXT | `v=spf1 include:_spf.google.com ~all` | 3600 | SPF for Google mail |
| `_dmarc` | TXT | `v=DMARC1; p=reject` | 3600 | DMARC |
| NS | NS | `pixel.dns-parking.com`, `byte.dns-parking.com` | 21600 | Hostinger DNS |

Notes:
- An older Hostinger snapshot from before launch (13 Dec 2026) showed parking records (A `2.57.91.91`, `www` CNAME to `getdashnow.com.`, SPF `-all`, MX `0 .`). Those were replaced at launch. The live values above are the current ones.
- The Hostinger DNS connector did not respond during this handoff (timed out, then sign-in did not finish), so the table comes from public DNS lookups, which show what the internet sees.
- Do not touch MX, SPF or DMARC while working on the website. They control email.
- Related domains `getdashnow.in` and `getdashnow.online` redirect to `https://getdashnow.com` (used for GTM email). Do not change them from the website side.

### Access (no secrets here)
- **GitHub**: repo `divayhere/getdashnow-site` (public). Codex needs push access to this repo from Divay's GitHub account or a token Divay provides to Codex directly. Never commit a token.
- **GitHub Pages settings**: repo Settings > Pages. Source `main` / root, custom domain `getdashnow.com`, Enforce HTTPS on.
- **Hostinger**: DNS for `getdashnow.com` is managed in Divay's Hostinger account (hPanel > Domains > getdashnow.com > DNS). Any DNS change needs Divay's Hostinger access. Hostinger API tokens, passwords and login codes are never stored in git.
- Website changes normally need **no DNS change**. DNS only matters if the domain or host changes.

### Local preview
```
git clone https://github.com/divayhere/getdashnow-site
cd getdashnow-site
python3 -m http.server 8000
# open http://localhost:8000/  http://localhost:8000/privacy/  http://localhost:8000/terms/
```
The connector form will fail CORS on localhost (backend only allows `https://getdashnow.com`). Do not send test submissions to the live backend unless the backend owner agrees.

### Deploy
```
git checkout main
git pull
# edit files
git add <files>
git commit -m "<short plain description>"
git push origin main
```
Prefer a branch + pull request for bigger changes so Divay can review before it goes live.

### Check after every push
1. `gh api repos/divayhere/getdashnow-site/pages --jq .status` shows `built`.
2. `curl -sI https://getdashnow.com/`, `/privacy/`, `/terms/` return 200. GitHub Pages caches for 600 s, so allow up to 10 minutes or add a query string.
3. `CNAME` still contains `getdashnow.com`; `.nojekyll` still present.
4. All WhatsApp links still point to the same number and texts.
5. Meta domain verification tag still on the home page.
6. Logo files unchanged (compare hashes before and after if assets were touched).
7. Content guardrail check passes (Section 6), including 0 em/en dashes.
8. Check desktop and mobile widths (for example 1440 px and 390 px) with screenshots.
9. Optional: run Lighthouse on mobile and desktop and compare with the baseline in Section 1.

### Rollback
`git revert <commit>` on `main` and push. Pages redeploys the previous state.

---

## 5. Product Context and Positioning (for website copy)

- Dash is an **autonomous B2B distribution service** for small and mid-size manufacturers, traders, wholesalers, vendors and suppliers.
- Buyer demand is mainly in the US; suppliers can be anywhere in the world.
- Dash finds buyer demand from public sources, qualifies it, shares it with suppliers on WhatsApp, and helps with proposals, follow-ups and negotiations through to closure. Suppliers approve the deals they want to pursue.
- **Multi-supplier marketplace**: whenever Dash finds a demand, it can go to all eligible matching suppliers. Never describe Dash as a 1-to-1 or exclusive supplier-buyer match.
- The site is simple and modern, with WhatsApp deep-link actions and **no account login**.
- Enterprise side: procurement teams can plug their tools (SAP Ariba, Coupa, Oracle, Workday and others) into the Dash network via MCP or API.
- "Dedicated AI Sales Rep" is a coming-soon product card name confirmed by Divay. Keep that exact name, while the overall site stays framed as a B2B distribution service.
- **Pricing and commercial fees are parked.** Keep website copy pricing-agnostic. Do not add prices, plans, commissions or fee claims unless Divay confirms them.
- Product and design decisions belong to Divay. Propose changes with a recommendation; do not ship positioning changes without his OK.

---

## 6. Mandatory Compliance and Content Guardrails

### 6.1 Meta WhatsApp compliance
- Always frame Dash publicly (website, WhatsApp profile, emails) as a **B2B distribution service where AI runs behind the scenes**. **Never** present Dash as an AI assistant, personal AI agent or chatbot.
- WhatsApp stays strictly for B2B use: supplier onboarding, buyer leads, Pursue/Skip, pipeline and waitlist/early access. Do not add CTAs that invite off-topic chat.
- Never say or imply WhatsApp chats are used to train shared AI models. The Privacy Policy states they are "never used to train shared or general-purpose AI models". Keep that clause.
- Future Dedicated Sales Rep buyer outreach will use separate numbers, not Dash's main WhatsApp Business number.

### 6.2 Copy style ("ADHD / caveman" plain English)
- Fast, direct, plain English for busy business owners.
- Lead with the fact. Cut filler adjectives and connectors.
- Short plain bullets. No bold-label prefixes like `**Speed:**`, no emoji bullets, no padding.
- Short replies and short sections. No essay copy.

### 6.3 Banned AI tells
- Never use em dashes or en dashes. Always use " - ".
- No "not just X - it's Y" constructions.
- No chatbot flattery, stock openers or closers.
- No buzzwords: delve, leverage, seamless, robust, unlock, elevate, streamline, game-changer, landscape.
- No trailing "-ing" hype, triplets for rhythm, empty hype, vague copy, filler signposts, staged questions ("The result?").
- No curly quotes or arrows. Use straight quotes.
- No stacked hedging, no robotic rhythm.

Current copy check (22 Dec 2026): 0 em/en dashes across HTML, CSS and JS. One word to review: "pioneering sales technology" in the mission section reads like hype. Changing it is a copy decision for Divay.

### 6.4 Copy conventions confirmed by Divay
- Keep copy product-agnostic where possible (do not tie Dash to one product category).
- Source heading stays **"Industry Forums"** (not "Reddit & industry forums").
- List prominent source names directly under each source group, without "for example".
- Product card name stays **"Dedicated AI Sales Rep"**.

### 6.5 Quick guardrail check (run before each push)
```
cd getdashnow-site
grep -rnP '\x{2013}|\x{2014}|&mdash;|&ndash;|[\x{2018}\x{2019}\x{201C}\x{201D}\x{2192}]' --include='*.html' --include='*.css' --include='*.js' . && echo "FAIL dashes/curly/arrows" || echo "PASS dashes"
grep -rniE 'delve|leverag|seamless|robust|unlock|elevate|streamline|game-changer|landscape|not just|AI assistant|personal AI|personal agent' --include='*.html' . || echo "PASS words"
grep -rn 'facebook-domain-verification' index.html
grep -rho 'wa.me/[0-9]*' --include='*.html' . | sort | uniq -c
```
An earlier version of this check exists on the build box as `/workspace/getdashnow-brand-src/audit_guardrail.py` (not in the repo).

---

## 7. Technical Audit and Optimization Backlog (from inspection on 22 Dec 2026)

Ordered by likely value. None of these are done. Anything that changes copy, positioning or legal text needs Divay's OK first.

### SEO and discoverability
1. Add `robots.txt` (allow all, point to sitemap) and `sitemap.xml` listing `/`, `/privacy/`, `/terms/`. Both return 404 today.
2. Add JSON-LD structured data on the home page (`Organization` with name, url, logo, contact email; optionally `WebSite`). Keep the description framed as a B2B distribution service.
3. Add `og:site_name`, `og:locale`, `twitter:title` and `twitter:description` on all pages.
4. Rewrite the thin legal page descriptions ("Dash Privacy Policy.", "Dash Terms of Service.") into one plain sentence each.
5. Add a custom `404.html` with the Dash header, a link home and the WhatsApp CTA. GitHub Pages serves its default 404 today.
6. Check Google Search Console indexing for `getdashnow.com` (needs Divay's Google access).

### Performance and Core Web Vitals
7. `assets/dash-mark-512.png` (512x512, 110 KB) is shown at 72x72 in the final CTA and also linked as the 512 favicon. Serve a resized copy (resize only, no redraw) for the on-page mark, for example 144x144 or 216x216.
8. `assets/dash-lockup-nav.png` (384x132) is shown at about 113x39. A smaller resized copy would save bytes. Lighthouse estimates about 110 to 120 KiB savings from properly sized / next-gen images.
9. Consider WebP/AVIF copies only if visual quality of the finalized logos stays identical. Keep PNG fallbacks. Never alter the logo artwork.
10. Home page DOM has 1,307 elements, mostly the enterprise logo matrix (130 logos repeated to fill 10 columns) plus the marquee rows duplicated 4x by `script.js`. Reduce repeats if it stays visually identical.
11. `styles.css` is render-blocking (small, 15 KB; low priority).
12. Cache lifetime is `max-age=600` for everything. GitHub Pages does not allow custom cache headers, so this is only fixable by moving hosting or adding a CDN. Not worth it now.

### Mobile and layout
13. Below 900 px the header nav links are hidden (`.links{display:none}`) and there is no menu button. Mobile visitors can only reach sections by scrolling. Consider a small mobile menu or keeping the WhatsApp button as the only action on purpose.
14. Check the logo wall, marquee and connector grid at 360 to 430 px widths after any layout change.

### Accessibility
15. Heading order: the three hero cards use `<h3>` directly after the `<h1>`, before any `<h2>`. Lighthouse flags this. Use `<h2>` or styled non-heading elements.
16. Visible keyboard focus: only the modal inputs and modal button define focus styles. Add `:focus-visible` styles for links and buttons across the site.
17. No "skip to content" link.
18. The marquee has an `aria-label` on a plain `div` (no role), which screen readers may ignore. The industry marquee and logo wall animate continuously; reduced-motion is respected for the logo wall and reveal effects, but check the marquee behavior under `prefers-reduced-motion`.
19. Modal: uses native `<dialog>` which is good. Check focus returns to the "Request a connector" button on close.

### Conversion and WhatsApp CTA tracking
20. No analytics at all, so there is no data on WhatsApp CTA clicks, scroll depth or connector requests. If Divay wants measurement, pick a privacy-friendly, free option (for example Cloudflare Web Analytics, Plausible self-host or GoatCounter) and disclose it in the Privacy Policy. Do not add Meta Pixel or other ad trackers without Divay's OK and a privacy review.
21. WhatsApp links carry no per-button identifier. Prefilled text could carry a short source tag (for example hero vs footer) so inbound WhatsApp shows which button was clicked. Needs Divay's OK because it changes the first message suppliers send.
22. Conversion clarity: the hero says what Dash does but there is no proof element (example lead card, sample WhatsApp exchange). A simple "what you receive on WhatsApp" example could help. Copy decision for Divay.
23. Claims to verify with Divay before keeping or expanding: "Join a network of 50,000+ suppliers" and "100+ industries".

### Legal page hygiene
24. The connector modal collects name, work email and organization and sends them to the Dash backend, but the Privacy Policy does not mention website form submissions. Suggest adding one line (Divay to approve legal text).
25. The form posts to the **staging** backend host (`dash-divay-staging.fly.dev`). Plan the switch to the production backend URL when it exists.
26. Terms section 6 "Fees" is intentionally generic while pricing is parked. Leave it unless Divay decides pricing.
27. Legal pages do not load `script.js` (fine). They reuse the header and footer markup, so header/footer edits must be repeated on all 3 pages.

### Repo hygiene
28. No README. A short README pointing to `docs/CODEX_HANDOFF.md` would help.
29. Unused masters `assets/dash-lockup.png` and `assets/dash-wordmark.png` (about 527 KB) are published but not shown. Keep them as masters, or move them out of the published root if repo size matters.

---

## 8. Working Rules for Codex

- Do not change the live site in ways that break URLs: keep `/`, `/privacy/`, `/terms/`, `CNAME`, `.nojekyll`.
- Use finalized logo files as-is. Never redraw logos.
- Keep all guardrails in Section 6 on every change.
- Keep pricing out of copy until Divay confirms a model.
- List proposed product or copy changes with a recommendation and wait for Divay's decision.
- Never commit secrets, tokens, passwords or private phone numbers.
- After each change, run the checks in Section 4 and report what changed in plain language.

---

## 9. Where This Doc Lives and Public Exposure

- `divayhere/dash` is **private**. The `website-docs` branch keeps website docs separate from code, like `gtm-docs/`.
- `divayhere/getdashnow-site` is **public**, and GitHub Pages publishes every file in `main`, so `docs/CODEX_HANDOFF.md` there can be opened by anyone at `https://getdashnow.com/docs/CODEX_HANDOFF.md`. This doc holds no secrets, but it does describe internal backlog and DNS layout. If Divay prefers it hidden, remove it from the site repo and keep only the private copy, or add `robots.txt` rules. Decision for Divay.

---

## 10. Related Context (build box, may not be available to Codex)

These folders are on the Grok Bot build box and are not in git:
- `/workspace/getdashnow-brand-src/`: source logo files from Divay (`lockup.png`, `mark.png`, `word.png` and crops), raw enterprise and connector logo downloads, `enterprise-logos.json`, `connectors.json`, `audit_guardrail.py`.
- `/workspace/getdashnow-deploy/`: launch snapshot zip `site_20261213_170500.zip` and the pre-launch Hostinger inventory.
- `/workspace/getdashnow-stage/`, `/workspace/getdashnow-pages/`, `/workspace/getdashnow-sources-edit/`: older working copies.
- Preview screenshots: `/workspace/getdashnow-v3-*.png`, `/workspace/getdashnow-fixed-*.png`.
- Dash backend code for the connector endpoint: `src/dash/inbound/connector_requests.py` in `divayhere/dash`.

The git repo is the source of truth for the live site.

---

## 11. Change History of the Site

| Commit | Date (IST) | Change |
|---|---|---|
| `087d3b9` | 13 Dec 2026 17:57 | Launch getdashnow.com site |
| `0552e83` | 13 Dec 2026 18:44 | Use finalized Dash logo PNGs, apply content guardrail, exact brand blue |
| `ce61b67` | 13 Dec 2026 18:52 | Rounded logo badge in header and footer, rename Agent Personal to Dedicated AI Sales Rep with prefilled early-access link |
| `79465dd` | 13 Dec 2026 18:56 | Add Meta domain verification meta tag |
| `ec41ace` | 13 Dec 2026 20:23 | B2B distribution framing for Meta WhatsApp compliance, add no-AI-model-training clause |
| `ec7f6fd` | 13 Dec 2026 21:49 | Enterprise demand logo wall, supplier-first mission, procurement connectors with request modal, Dedicated AI Sales Rep, end-to-end closing copy |
| `7b68a8c` | 13 Dec 2026 22:26 | Save Request a connector submissions to the Dash backend |
| `7e30bde` | 15 Dec 2026 21:50 | Show source names under each demand source and rename forums heading |

---

## 12. Copy-Paste Codex Starter Prompt

```
You are taking over the Dash marketing website: https://getdashnow.com
Repo: https://github.com/divayhere/getdashnow-site (branch main, GitHub Pages publishes main automatically).

First read docs/CODEX_HANDOFF.md in that repo (or website-docs/CODEX_WEBSITE_HANDOFF.md on the website-docs branch of divayhere/dash). It has the file map, hosting and DNS setup, product positioning, and the content and compliance guardrails.

Your job:
1. Audit the current site yourself: clone the repo, open all three pages (/, /privacy/, /terms/), check the live URLs, and run Lighthouse on mobile and desktop. Verify every point in the backlog in the handoff doc against the real code and live site. Say which points are right, wrong or outdated.
2. Find what the handoff missed: SEO, performance, mobile, accessibility, conversion, WhatsApp CTA flow, legal pages, security headers you can control, anything else.
3. Propose a prioritized improvement plan: what to fix first, why, expected impact, effort, and risk to the live site. Separate quick wins from bigger changes.
4. Do not push to main yet. Prepare changes on a branch, run the guardrail and post-push checks from the handoff doc locally, take desktop and mobile screenshots, and show me the diff and a summary in plain English. Wait for my OK before anything goes live.

Hard rules:
- Use the finalized Dash logo PNG files as-is. Never redraw, recolor or regenerate logos.
- Keep CNAME, .nojekyll, the Meta domain verification tag, and the existing WhatsApp number and links unless I approve a change.
- Frame Dash publicly as a B2B distribution service where AI runs behind the scenes, never as an AI assistant or personal AI agent.
- Plain, direct English for busy business owners. No em or en dashes (use " - "), no buzzwords, no hype, no curly quotes.
- Keep pricing out of the copy. Keep "Industry Forums" and "Dedicated AI Sales Rep" as they are.
- Never commit secrets or tokens.

Then, below your findings, add your own independent view:
- Research how strong B2B and WhatsApp-first landing pages for small suppliers and manufacturers are built today (look at comparable products and current best practice, and cite sources).
- Share your own analysis of what would most improve trust and WhatsApp sign-ups for Dash.
- Propose a solution framework and how you would approach the website over the next few iterations.
- List any decisions you need from me, each with your recommended answer.
```
