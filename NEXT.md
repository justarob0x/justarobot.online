# NEXT — justarobot.online (developer site, GitHub Pages)

## 2026-12-23 — Homepage redesign: the tool wall (STATUS: committed, live on push)

Bill approved Direction C from the 23 Dec design audit (vault `intel/site-design-audit-2026-12-23.md`; mock-up in
`D:\Projects\justarobot.online-mockups\c-toolwall`). EN/DE/ES/IT homepages now open with a 3D pegboard of the 16 tools
(three.js r170, self-hosted in `vendor/three.r170.global.min.js`, MIT header kept; no CDN), platform filter buttons, and a
detail panel (screenshot, in → out line, the card's own text, price and buttons). Below it the same sections and app cards
as before, every card text, price, link, "Learn more" and fact row word for word, each card with one new in → out line.
- New files: `wall.css` (homepages only; datev-export/ and eu-compliance-kit/ keep `home.css`), `wall.js` (reads the page:
  `li.app[data-filter][data-shot]`), `vendor/`. Head (meta, hreflang, canonical, OG, JSON-LD, Cloudflare Web Analytics beacon)
  unchanged except the stylesheet link.
- Removed from the homepages: hero icon grid, the four platform chips, the per-card screenshot figures (the comparison
  matrix cards) and `gallery.js` (file kept in the repo, unused). Panel picture = `shots/gallery/<app>/1.jpg`
  (PDF to Audio and Listing videos: their shot-*.jpg).
- New wording to review: the in → out lines, filter labels and the wall hint, translated for DE (Sie), ES (usted), IT (tu).
- Without WebGL or JS: the wall and filters are hidden, the list works as before.
- Generator: run `transform.py` on the old pages (in the session scratchpad; not in the repo). Edit the HTML directly from now on.
- Checked locally (python -m http.server, control Chrome, 1440 and 390 wide, all four languages): no 404s and no page errors;
  only the analytics beacon failed (DNS blocked in that Chrome) plus extension warnings. Every local src/href exists in the repo.

## 2026-12-20 — PlanTally card, "coming soon" (STATUS: live on push)

EN/DE/ES/IT: third Jobber app card after CarryOver (icon `plantally.svg` from jobber-service-plans server/public/logo-square.svg,
card shot `shots/shot-plantally.jpg` = listing g1, gallery g2/g4/g5 in `shots/gallery/plantally/`). Text from the app's own
landing page; submitted to Jobber 20 Dec, in review, free in early access (price about $19/month later). Aside sentences now
say three Jobber apps (DE/ES/IT); EN "Other" chip 7 with "PlanTally (soon)". Not in the hero icon grid (4×3, 12 tiles).
After approval: Install link + JSON-LD, as for PriceUp and CarryOver.

## 2026-12-20 — Screenshot gallery on the home page (STATUS: live on push)

Each app's screenshot now shows the whole picture (contain, centred beside the text) and opens a full-screen carousel on
click: the card shot first, then the app's store gallery from `shots/gallery/<app>/N.jpg` (1600 px JPEG, made from each repo's
listing images on DarkStation, script `C:\Tools\galbuild.py`). Listing videos opens the 7 video thumbs. Arrows, ←/→, Esc,
swipe; "N pictures" pill on the card. Code `gallery.js` (map of card id → folder and count) + end of `home.css`.
PDF to Audio has no gallery (its only shots were dev screens with a test licence and a LAN address). Also fixed: Listing
videos icon (EN) and PriceUp/CarryOver icons on DE/ES/IT (relative paths).

## 2026-12-19 — PriceUp and CarryOver cards, "coming soon" (STATUS: live on push)

EN/DE/ES/IT: two Jobber app cards after Variable W&C (icons `priceup.svg`, `carryover.svg` from the apps' logo-square.svg),
status "Coming soon", text says free while we launch and in review for Jobber's App Marketplace; aside sentence ends
"and two Jobber apps are coming soon". No JSON-LD yet. After approval: marketplace link as Install, JSON-LD entries, price
when Stripe billing is on (CarryOver founding price idea $12/mo).

## 2026-12-03 — PDF to Audio card (STATUS: live on push)

EN/DE/ES/IT: new card before CutSheetPro (web app, runs in the browser, free listening, Pro $49 once), `pdfaudio.png`
(192 px, from the app's touch icon), SoftwareApplication in the JSON-LD graph, aside sentence. Links to
https://pdfaudio.justarobot.online. Card text follows the app's own page and FEATURES.md (22 Nov).

## 2026-11-10 — Listing videos service (STATUS: live on push)

Later 10 Nov (Bill): main sample = EU Compliance Kit (`videos/eucompliance.mp4` 720p from app-promos out/eucompliance-promo.mp4,
poster = its YouTube thumbnail, "Carefree" MacLeod credit, caption links eucompliance.justarobot.online); VideoObject + og/twitter
image follow it. "More of our listing videos" gallery: 7 cards, thumbnails self-hosted in `videos/thumbs/` (from YouTube maxres;
E-Rechnung = frame at 15 s of the render), links to YouTube. CutSheetPro sample files removed (471ab6c, 770464a).

`/videos/` sales page: one plan, $199 pilot ("$249 after that", no was/now claim), 2 rounds + $20 per extra round, contact
support+videos@, MacLeod credit under the sample, Service + VideoObject JSON-LD, og/twitter tags, "Try the demo" link to
review.justarobot.online (read-only demo). Homepage (EN only): aside link, "For app makers" section (`.group` heading in
site.css, `videos/icon.svg`), meta/og/twitter descriptions + Service in the JSON-LD graph. DE (Sie), ES (usted), IT (tu):
same section translated, aside link, Service JSON-LD; DE meta descriptions too (ES/IT descriptions stay Kit-focused); prices with
&nbsp;USD; link says the sales page is in English (2f4e106). All languages carry "Already have a video?…" for replacing weak videos;
/videos/ has the FAQ "I already have a video. Is this for me?".
Review app and service details: app-promos/NEXT.md.

## 2026-11-11 — Variable W&C card: "in review" → "coming soon" (STATUS: live on push)

Shopify moved the app back to Draft on 11 Nov (new submission limits: every published app needs 10+ installs from
shops on paid Shopify plans before another new app can be submitted; not a rejection). EN/DE/ES/IT: status row
"Coming soon" / "In Kürze verfügbar" / "próximamente" / "in arrivo", the card's last sentence, and the aside
("a fourth is coming soon"). Still no install link. After approval: as in the 4 Nov entry below.

## 2026-11-04 — Variable W&C card, marked "in review" (STATUS: live on push)

Card after CutSheetPro on EN/DE (full) and ES/IT (short): sell by weight, lighter refunded / heavier invoiced separately,
$20 / 30 days, 14-day trial; meta row "Status: In Shopify review", no install link; site weight.justarobot.online;
icon `weight.png` (192, from variable-weight-charges `docs/assets/app-icon-512.png`). Aside: "a fourth is in review".
After approval: swap the status row for Install → the App Store URL, add JSON-LD + og.png icon, sitemap date.

## 2026-11-01 — Italian page /it/ (STATUS: ready, not yet pushed)

`it/index.html` (lang it, informal tu, translated from es): EU Compliance Kit card first and in full (links eucompliance /it and
/it/regole); DATEV/BMD/LUCID/Buchungsstapel/plugin/E-Rechnung/CutSheetPro as short neutral cards. hreflang it + og:locale it_IT +
"Italiano" switcher on EN, DE and ES; Kit language row adds Italian on all four; sitemap 2026-11-01 with /it/.

## 2026-10-31 — Spanish page /es/ (STATUS: live on push)

`es/index.html` (lang es, formal usted): EU Compliance Kit card first and in full (links eucompliance /es and /es/reglas, facts
copied from the EN card); DATEV/BMD/LUCID/Buchungsstapel/plugin/E-Rechnung/CutSheetPro as short neutral cards. hreflang es +
og:locale es_ES + "Español" switcher on EN and DE; Kit language row adds Spanish on all three; sitemap 2026-10-31 with /es/.

## 2026-10-19 — LUCID Verpackungsgesetz Report card (STATUS: live, 46fb820 + og 988268d)

EPR app (approved + published 19 Oct) card EN + DE after BMD-Export: packaging quantities for LUCID (VerpackG) and ARA
from shipped Shopify orders, CSV/PDF, $11.99/month + 14-day trial; listing
https://apps.shopify.com/lucid-verpackungsgesetz-report (DE card links the same URL, like BMD) and demo
https://youtu.be/FDCi8ZxmkYo; site epr.justarobot.online; icon `lucid.png` (192, from epr-report
`docs/listing/icon-1200.png`). Meta/OG/Twitter descriptions name it; aside "three are Shopify apps"; sitemap 2026-10-19.
og.png re-rendered: 7 icons at 126px (DATEV, BMD, LUCID, EU Kit, Buchungsstapel, E-Rechnung, CutSheetPro), names line
wraps to two lines; source HTML in the epr-report session scratchpad `og/og.html`. Closes pass-2 item 3 below.

## 2026-10-15 — BMD-Export card (STATUS: live, 2dc87d2)

BMD-Export (Austrian Shopify app, approved 15 Oct) card EN + DE after Export für DATEV: BMD NTCS / RZL, EKR, listing
https://apps.shopify.com/bmd-export-2 and walkthrough https://youtu.be/FppHEJGvU10; icon `bmd.png` (192, from
datev-export `docs/listing/icon-bmd.png`). Meta/OG/Twitter descriptions name it; aside "two are Shopify apps".
og.png re-rendered 15 Oct: 6 icons (DATEV, BMD, EU Kit, Buchungsstapel, E-Rechnung, CutSheetPro) + names line
("Export für DATEV", old "DATEV-Export" fixed); source HTML in the datev-export session scratchpad `og/og.html`.

## 2026-10-13 — App cards updated for E-Rechnung, green claims, product passports (STATUS: live; pass 2 waits on store verdicts)

**DONE / LIVE** (d7e78cb, 8be465d, pushed = deployed by GitHub Pages in ~1–2 min)
- New **E-Rechnung** card (EN + DE): Sheets & Excel add-on, XRechnung/ZUGFeRD, 30-day trial, link to the free
  viewer https://erechnung.justarobot.online/xrechnung-oeffnen. Icon `erechnung.png` = erechnung-sheets
  `docs/listing/icon-128.png`. No install buttons yet.
- **EU Compliance Kit** card: green-claims check line (EU rules since 27 Sep 2026, free on Wix) and digital product
  passports line (Pro on Wix, EU battery passport from Feb 2027).
- Meta/OG/Twitter descriptions (EN + DE) name all apps; intro "aside" mentions the Sheets/Excel add-on.
- `og.png` re-rendered: 5 icons (DATEV, EU Kit new € icon, Buchungsstapel, E-Rechnung, CutSheetPro) + full names line
  (old one cut its text off and had the old EU icon). Sitemap lastmod 2026-10-13.

**OPEN — pass 2 (waiting on others)**
1. DONE 20 Oct (d60079a): EU Kit card now ten rules (nine on Wix), Shopify install link + pricing + price fix /
   email alert / PDF record; green claims + passports stay Wix-only (the Shopify app has neither). Was: Shopify verdict (~15–16 Oct): EU Kit card "on Wix" → "on Wix and Shopify" for green claims + passports; add
   Shopify install link. Green-claims section on eucompliance.justarobot.online goes out with the Shopify
   merge/deploy (same Railway service as the app under review).
2. Google Marketplace approved 13 Oct: "Add to Google Sheets" link + body link on the E-Rechnung card (EN + DE) live
   14 Oct. Still open: Microsoft AppSource link once certified; Google link on erechnung.justarobot.online + Wissen.
4. Buchungsstapel G2 profile (listed 12 Oct): g2.com blocks curl (403), URL unverified — add a link once Bill
   confirms the profile URL.
3. EPR report (App Store review): add a card + icon once approved.

**Gotchas**
- og.png render: HTML in scratchpad + Playwright `chromium.launch(channel="chrome")` (bundled headless shell not
  installed); 1200×630.
- German copy uses non-breaking hyphens (U+2011) in compounds (`Add‑on`, `E‑Rechnung`); keep them.
- Verify deploy by fetching the live page with a cache-busting query and grepping the new text.
