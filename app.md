# Make Video to GIF — App Store listing snapshot

Source: https://apps.apple.com/us/app/make-video-to-gif/id6762465120 (US storefront, read in the
browser) and the iTunes Lookup API. Captured 2026-10-21. Icon and screenshots in `img/` were
downloaded from this listing (originals: 1024px icon, 920px-wide screenshots).

This file is the single source of truth for on-site copy about the app. Keep claims on the
website (build/en.json, build/guides/*.json, llms.txt facts under `llms` in build/en.json) consistent with
what is listed here.

## Identity

| Field | Value |
|---|---|
| App name (title) | Make Video to GIF |
| Subtitle | Turn clips into loops |
| App Store ID | 6762465120 |
| Bundle ID | ru.ivakhnenko.video2gif |
| Seller / developer | Vladimir Ivakhnenko |
| Developer page | https://apps.apple.com/us/developer/vladimir-ivakhnenko/id1239180595 |
| Website | https://video2gifapp.com (listing still links https://c-basso.xyz) |
| Primary category | Photo & Video |
| Secondary category | Productivity |
| Price | Free (in-app purchases: "Video to GIF Converter" $4.99 and $19.99; subscription "Convert videos to GIFs with no limits" with a free trial) |
| Age rating | 4+ |
| Devices | "Only for iPhone" badge; requires iOS 18.6 or later. The description says iPhone and iPad. |
| Size | 28.6 MB (28,569,600 bytes) |
| First released | 2026-04-27 (1.0) |
| Current version | 1.2.0 (2026-10-11, "improvements for video to GIF conversion, small UI improvements and some bugs fixes") |
| Rating | 1.0 out of 5 (1 rating) — not shown on the site (`SOFTWARE_APPLICATION_AGGREGATE_RATING = null`) |

## Languages (31)

English, Croatian, Czech, Danish, Dutch, Filipino, Finnish, French, German, Greek, Hebrew,
Hungarian, Indonesian, Italian, Japanese, Korean, Malay, Norwegian Bokmål, Polish, Portuguese,
Romanian, Russian, Simplified Chinese, Slovak, Spanish, Swedish, Thai, Traditional Chinese,
Turkish, Ukrainian, Vietnamese.

## Features (from the description)

- Import from the library, or send one movie from Photos, Files or another app via the Share extension.
- Trim the timeline to the exact moment.
- Crop with aspect presets.
- Frames per second.
- Loop count, including infinite loop.
- Encoder modes: file size versus palette detail.
- Estimated file size ("Estimated file size: 4,8 MB" on screenshot 2); progress with cancel during export.
- Encoding on the device; export through the iOS share sheet (Messages, Mail, AirDrop, Save to Photos, other apps).
- Reopen projects to tweak settings and export again.

## Screenshots (App Store order → img/screenshots/N.webp, 460×995)

| # | Banner on the screenshot | What the screen shows |
|---|---|---|
| 1 | VIDEO TO GIF · ★★★★★ Loved by users | Woman holding a video-play icon and a GIF icon with an arrow between them |
| 2 | MAKE GIF FROM VIDEO | Cat video preview, "0:13 · 935 KB", Edit Video / Original, GIF settings, Convert to GIF, "Estimated file size: 4,8 MB" |
| 3 | TRIM TO THE EXACT MOMENT | Frame strip with pink trim handles, 0:08 duration, 0:05 – 0:13 range, Save |
| 4 | TURN VIDEO TO GIF FASTER | "Creating GIF..." ring at 34%, Cancel |

UI labels seen: Edit Video, Original, GIF settings, Convert to GIF, Save, Creating GIF..., Cancel.
Note: screenshot 1 says "Loved by users" with five stars while the listing has one 1.0 rating;
the site does not repeat that claim.

## Privacy label (developer-reported)

Data Not Linked to You: purchase history, user ID, device ID, crash data and other diagnostics
(Analytics, App Functionality, Other Purposes). Photos and videos are not listed.

## Links

- Terms of Use: https://c-basso.xyz/terms.html (site copy: https://video2gifapp.com/terms.html)
- Privacy Policy: https://c-basso.xyz/privacy.html (site copy: https://video2gifapp.com/privacy.html)

## Keyword research (en, 2026-10-21)

Source: Google Trends, worldwide, past 12 months, all terms normalized against
"make gif iphone" = 1. Relative interest only, no absolute monthly volume.

| Keyword | × "make gif iphone" | Trend | Notes |
|---|---|---|---|
| video to gif | ~27 | roughly doubled over the year | browser tools own the SERP (Adobe Express, Ezgif, GIPHY) |
| how to make a gif | ~12 | growing | mixed devices |
| gif from video | ~12 | growing | tool intent |
| compress gif | ~1.5 | stable | mostly web compressors |
| gif for discord | ~1.2 | stable | part of it is finding GIFs, not making them |
| make gif iphone | 1 | stable | core iPhone cluster → homepage + main guide |
| video to gif iphone | ~0.9 | stable | same cluster |
| live photo to gif | ~0.6 | stable | |
| gif maker app | ~0.6 | stable | |
| reduce gif size | ~0.6 | stable | |
| gif shortcut | ~0.5 | stable | people looking for the built-in Shortcuts route |
| gif not working iphone | ~0.3 | rising since April 2026 | fix guide, low competition |
| make gif smaller | ~0.25 | stable | |
| best gif maker app | ~0.2 | appeared April 2026 | comparison page |
| screen recording to gif | ~0.1 | sparse data | section inside bigger guides |

Product decision: no online converter on the site (it would satisfy the search without an
install). Head terms ("video to gif", "gif from video", "compress gif") are therefore not
targeted directly; the site targets iPhone-specific queries where the app is the answer.

### Published guides (priority order = footer and hub order)

Search-engine autocomplete could not be collected this round (blocked), so clusters come from the
Trends table above plus SERP checks. Each guide targets one iPhone-specific cluster, shows the
free built-in route honestly, and recommends the app only where its controls solve the problem.

| # | Slug | Primary keyword | Cluster |
|---|---|---|---|
| 1 | make-a-gif-from-a-video-on-iphone | make gif iphone | video to gif iphone, turn video into gif iphone |
| 2 | reduce-gif-file-size-on-iphone | reduce gif size iphone | make gif smaller, compress gif iphone, gif too large |
| 3 | make-a-gif-for-discord-on-iphone | gif for discord iphone | discord gif size limit, discord gif too big |
| 4 | gif-not-working-on-iphone | gif not working iphone | gif not moving, #images not working (rising since Apr 2026) |
| 5 | best-gif-maker-apps-for-iphone | best gif maker app iphone | gif maker app, giphy alternative (appeared Apr 2026) |
| 6 | live-photo-to-gif-on-iphone | live photo to gif | convert live photo to gif iphone |
| 7 | screen-recording-to-gif-on-iphone | screen recording to gif | gif for bug report, gif for github readme |
| 8 | best-fps-for-a-gif | best fps for gif | gif frame rate, gif frame delay |
| 9 | send-a-video-as-a-gif-on-whatsapp | whatsapp video to gif iphone | whatsapp gif longer than 6 seconds |
| 10 | make-a-gif-loop-on-iphone | make gif loop forever | gif play once, gif loop count |
| 11 | save-a-gif-on-iphone | how to save a gif on iphone | save gif to camera roll, animated album |
| 12 | video-to-gif-shortcut-not-working | video to gif shortcut not working | make gif shortcut, shortcut alternative |
| 13 | gif-size-limits-by-platform | gif size limit | discord / github / whatsapp / email limits (link magnet) |
| 14 | crop-a-gif-on-iphone | crop gif iphone | square gif, gif aspect ratio |
| 15 | tiktok-video-to-gif-on-iphone | tiktok to gif | tiktok video to gif, make a gif from a tiktok (added 2026-12-02) |
| 16 | youtube-to-gif-on-iphone | youtube to gif | youtube video to gif iphone, screen recording route (added 2026-12-02) |
| 17 | send-a-gif-on-telegram-from-iphone | gif telegram | send gif telegram iphone, telegram gif as file (added 2026-12-02) |

Facts with dates (re-check every few months): Discord free upload 20 MB since 2026-08-13
(Nitro Basic 50 MB, Nitro 500 MB); Discord custom emoji 256 KB; GitHub 10 MB for images/GIFs;
WhatsApp video-to-GIF switch for clips of 6 s or less; most email providers ~25 MB.

Next candidates: see the 2026-12-02 round below; localized versions of guides 1–4.

### Keyword research round 2 (en, 2026-12-02)

Source: Google Trends, worldwide, past 12 months, compared in groups of five against
"make gif iphone" = 1 (relative interest only). Related queries (Top) were read for the seeds
"make a gif", "gif iphone", "gif maker", "send gif", "gif wallpaper", "tiktok to gif".

| Keyword | × "make gif iphone" | App fit | Status |
|---|---|---|---|
| gif to video | ~26 | none (reverse direction) | skip unless reach matters more than installs |
| youtube to gif | ~10 | good (screen recording → app) | guide 16 |
| tiktok to gif | ~4.3 | good | guide 15 |
| gif telegram | ~2.2 | good | guide 17 |
| photos to gif | ~1.4 | weak (app imports video only) | candidate: honest guide via Make GIF shortcut / Live Photo |
| gif to live photo | ~0.7, slightly rising | none | skip |
| gif slack | ~0.6 | good (UI demos) | next candidate |
| gif instagram story | ~0.6 | weak (Instagram only takes GIPHY stickers) | maybe |
| gif wallpaper iphone | ~0.55 | none | skip |
| add text to gif | ~0.5 | none (no text tool in the app) | skip |
| gif keyboard iphone / send gif iphone | ~0.4 each | medium | next candidate: "How to send a GIF on iPhone" (iMessage, WhatsApp, Instagram); "how to send gif" leads the "send gif" seed |
| gif email signature | ~0.2 | medium | low priority |
| gif vs mp4 | ~0.2 | medium | low priority |
| instagram reel to gif | ~0.1 | good | too small |

Related queries worth covering inside existing guides: "make a gif free" and "make a gif on
iphone" (main guide), "tiktok sticker to gif" (TikTok guide FAQ), "discord gif maker" (Discord
guide), "best gif maker" (comparison guide).

### ASO suggestions (App Store side)

- Get real ratings first: ask for a review after a successful export (SKStoreReviewController).
  A 1.0 rating undercuts every visit the site sends to the listing.
- Point the listing's website, privacy and terms links to video2gifapp.com.
- Add campaign tokens (`ct=` / `pt=`) to App Store links per page to see which guides install.

### Next steps

- After 4–8 weeks run `npm run gsc` and compare `gsc/query-page.csv` against these tables;
  rewrite titles of guides with impressions but low CTR, add guides for new queries.
