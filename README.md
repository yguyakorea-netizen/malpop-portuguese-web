# MalPop Portuguese — pt.malpop.com (v2.0 · 16,000 items)

Real Brazilian Portuguese one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · th · fr · de · id · pt`).

## Tabs (9)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · nasal vowels · nh/lh/rr | 45 | 5 groups × 9 · first-exposure cards play native MP3 (1.0x / 0.8x / 🔁 3x), the rest smart-voice TTS |
| 2 | 📚 Vocab | **7,000** | 43 categories = 10 × 50 + 10 new × 450 + 10 more × 100 (cozinhar · animais · clima · carro · musica · esporte · jardim · ciencia · beleza · escola) + 13 career packs × ~77 (moradia2 · dinheiro · negocios2 · documentos · correios · entrega · clube · redes · saude2 · pet · praia2 · lanches · viagem) · 165 SAMPLE / 6,835 PRO · 10-language meanings · lazy chunks `data-vocab-2.js … data-vocab-14.js` (13 × 500, loaded on first Vocab open / global search) |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 200 | Vibe: 10 categories × 10 trios (300 lines) · Love & Rizz: 5 groups × 40 (Cute · Smooth · Classy · Crush · Couple) |
| 4 | 🧩 Core Patterns | **4,300** | Beginner 1,450 · Travel/Daily 1,400 · Polite/Business 1,450 · base 300 + lazy `data-patterns-ext.js` (+3,000) + `data-patterns-ext2.js` (+1,000: 644 translated from the EN v2.7 set + 356 native) |
| 5 | 🧳 Travel Survival | **3,485** | 29 situations: 21 existing + 8 new (banco2 · transporte2 · mercado · hotel2 · pet · escola · admin · restaurante2, lazy `data-survival-3.js`, 40 SAMPLE / 960 PRO) + 🚨 `tel:` bar 190 · 192 · 193 · 112 · 9:16 emergency wallpaper · Klook card |
| 6 | 🇧🇷 Brazil vs 🇵🇹 Portugal | **400** | 200 per region — vocabulary, grammar and usage pairs |
| 7 | 📚 Textbook vs Real | **270** | 60 original + 210 = 7 everyday situations × 30 things |
| 8 | 🔗 Glue Words | **200** | 5 categories × 40 (connectors · adverbs · fillers · BR↔PT pairs · linking phrases) · easy meaning in 10 languages |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → Brazil vs Portugal → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar · 🔁 Review Notebook (SRS 1·3·7·14 days) · 🎧 Hands-free listening ·
🔍 Global instant search (**16,000** items = 45 + 7,000 + 100 + 200 + 4,300 + 3,485 + 400 + 270 + 200) ·
🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme · `← MalPop` hub link · notranslate.

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only; `?v=200` cache tails) · `SAMPLE_AUDIO_MAP` maps the first free-SAMPLE card of every tab to a native MP3 (MP3-first playback, smart-voice TTS fallback)
- Base (script-tagged): `data-pron.js` (45) · `data-vocab.js` (500 base + meta for 7,000 · 43 categories) · `data-vibe.js` (100) · `data-rizz.js` (200) · `data-patterns.js` (300 base + meta for 4,300) · `data-survival.js` (1,485) · `data-regional.js` (400) · `data-textbook.js` (270)
- Lazy (injected on first need): `data-vocab-2.js … data-vocab-14.js` (6,500) · `data-patterns-ext.js` (3,000) + `data-patterns-ext2.js` (1,000) · `data-survival-2.js` (1,000) + `data-survival-3.js` (1,000) · `data-connectors-100.js` (200 glue words)
- `audio/sample/` — **354 native Brazilian Portuguese MP3 clips** (24 kHz mono 48 kbps · loudnorm −16 LUFS · trim 20/60 ms · Sulafat voice): **154 first-exposure** cards — Sounds 15 · Vocab 40 (20 SAMPLE categories × word+example) · Survival 42 (21 situations × 2) · Patterns 24 (3 levels × 4 × 2) · Vibe 6 · Rizz 6 · Regional 8 (BR + PT × 2 × us/other) · Textbook 4 · Glue 10 — **+ 200 core-200 (2026-12-30)** — Survival 100 (all 29 situations: sv-*-03..06 ×11 · svx-*-003..005 ×10 · svy-*-001..003 + banco2/transporte2-004 ×8) · Patterns 100 (beginner/travel pt-b/pt-t-05..21 · polite pt-p-05..20 = 50 patterns × 2 examples, 36 SAMPLE + 64 PRO) = **355 text keys / 354 files** (`"casa"` shared by `snd-pr-stress-01` + `voc-home-01`) · `SAMPLE_AUDIO_MAP` in `app.js` → MP3-first playback (playbackRate 1.0x / 0.8x / 0.75x, 🔁 3x 1.0→0.8→1.0) with the smart-voice Web Speech API as fallback for everything else · `app.js?v=20270101b2pro11888`
- `assets/` — 3D Brazilian-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630, v2.0 · 16,000 · mini Brazil-flag Malpopi)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` · `CNAME` (`pt.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_core200.py` — +200 core MP3 QA (local / --live · 354 clips · 354 map keys · Survival sv-airport-03 1.0x/0.8x/🔁3x + svy-banco2-001 · Patterns pt-b-05/pt-p-05/pt-b-11 PRO lock→unlock · 16,000 data · 1280 + 390/360/320 overflow 0 · console 0) · `qa/verify_16000.py` — Playwright QA (local + live; 1280×900 + 390×844 · 16,000 · 7,000 vocab · 3,485 survival · Pro lock) · `qa/verify_13000.py` — legacy 13,000 QA · `qa/verify_smart_voice.py` — smart voice picker QA (local / --live) · `qa/verify_sample_mp3.py` — free-sample MP3 QA (local / --live · `qa/sample_mp3_manifest.json` = 355 keys → 354 files)
- `qa/verify_v2.py` — legacy v2 QA script (kept for history)

### ☁️ Backblaze B2 PRO MP3s (1호기 +500 · 2호기 +1,000 · Rizz +70 · 3호기 +1,000 · 4호기 +1,000 · 5호기 +1,000 · 6호기 +1,000 · 7호기 +1,000 · 8호기 +1,000 · 9호기 +1,000 · 10호기 +1,000 · 11호기 +1,000 · 12호기 +318 · 13호기 +1,000 · 2027-01-01 → 354 local + 11,888 B2 = **12,242 clips**)

- `audio/b2_map.json` — 11,888-key mirror of `B2_AUDIO_MAP` → Backblaze B2 `portuguese/audio/b2/<id>.mp3` (Survival 3,312 · Patterns 7,973 · Rizz 193 · Vibe 257 · Glue 153 · pt-BR-FranciscaNeural · edge-tts · 1호기 500 + 2호기 1,000 + Rizz 70 + 3호기 1,000 + 4호기 1,000 + 5호기 1,000 + 6호기 1,000 + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 + 11호기 1,000 + 12호기 318 + 13호기 1,000) · `app.js?v=20270101b2pro11888`
- 1호기 +500 (2026-12-30): Survival 250 `sv-airport-07…sv-hotel-47` · Patterns 250 (`pt-b-22…65` · `pt-t-22…74` · `pt-p-21…61`)
- 2호기 +1,000 (2026-12-30): Survival 500 `sv-hotel-48…sv-restaurant-148` · Patterns 500 (`pt-b-66…150` · `pt-t-75…157` · `pt-p-62…144`)
- 3호기 +1,000 (2026-12-31): Survival 500 `sv-restaurant-149…sv-transport-96` (list order continues) · Patterns 500 (`pt-b-151…234` · `pt-t-158…240` · `pt-p-145…229`) · `sv-emergency-112` retake (punctuation-only TTS variant, display key unchanged)
- 4호기 +1,000 (2026-12-31): Survival 500 `sv-transport-97…svx-perdidos-066` (list order continues · 6 situations) · Patterns 500 (`pt-b-235…319` · `pt-t-241…323` · `pt-p-230…313`)
- 5호기 +1,000 (2026-12-31 · Wave 5 피날레): Survival 500 `svx-perdidos-067…svx-salao-093` (list order continues · 6 situations: perdidos 34 · aluguel 95 · balada 93 · correio 95 · ingressos 95 · salao 88) · Patterns 500 (`pt-b-320…403` · `pt-t-324…408` · `pt-p-314…396`) · 2 patterns skipped (existing text: `pt-t-401`, `pt-t-404`)
- 6호기 +1,000 (2026-12-31 · Wave 6): Survival 500 `svx-salao-094…svy-hotel2-113` (list order continues · 6 situations: salao 7 · academia 95 · banco2 93 · transporte2 99 · mercado 98 · hotel2 108) · Patterns 500 (`pt-b-404…489` · `pt-t-409…499` · `pt-p-397…479`) · 10 patterns skipped (existing text: `pt-b-411`, `pt-b-412`, `pt-t-431`, `pt-t-432`, `pt-t-433`, `pt-t-439`, `pt-t-447`, `pt-t-448`, `pt-t-449`, `pt-t-460`) · 14 retakes (punctuation-only `Este, é a …` TTS variant for the `Este é a …` family, same voice · display keys unchanged · ASR 0.47–0.79 → 1.000)
- 7호기 +1,000 (2026-12-31 · Wave 7): Survival 500 `svy-hotel2-114…svy-restaurante2-101` (list order continues · 5 situations: hotel2 11 · pet 136 · escola 106 · admin 151 · restaurante2 96) · Patterns 500 (`pt-b-490…576` · `pt-t-500…583` · `pt-p-480…562`) · 1 pattern skipped (existing text: `pt-t-581`) · no retakes
- 8호기 +1,000 (2026-12-31 · Wave 8): Survival 62 `svy-restaurante2-102…svy-restaurante2-163` (restaurante2 · list order continues · **Survival PRO 100% complete — 3,485 / 3,485 survival items spoken**) · Patterns 938 (469 PRO patterns: `pt-b-577…742` · `pt-t-584…748` · `pt-p-563…722`) · 21 patterns skipped (existing text: `pt-t-595`, `pt-t-596`, `pt-t-597`, `pt-t-606`, `pt-b-641`, `pt-b-643`, `pt-b-647`, `pt-b-652`, `pt-b-656`, `pt-b-661`, `pt-b-671`, `pt-b-674`, `pt-p-690`, `pt-p-691`, `pt-p-692`, `pt-p-693`, `pt-t-731`, `pt-t-732`, `pt-t-745`, `pt-t-746`, `pt-t-747`) · no retakes
- 9호기 +1,000 (2026-12-31 · Wave 9): **Patterns only** (Survival PRO exhausted in 8호기) · 500 PRO patterns × 2 examples (`pt-b-743…909` · `pt-t-749…956` · `pt-p-723…889`) · 41 patterns skipped (existing text: `pt-t-750`, `pt-t-751`, `pt-t-752`, `pt-t-754`, `pt-t-755`, `pt-t-756`, `pt-t-759`, `pt-t-771`, `pt-t-772`, `pt-t-774`, `pt-t-776`, `pt-t-777`, `pt-t-778`, `pt-t-779`, `pt-t-780`, `pt-t-781`, `pt-t-782`, `pt-t-783`, `pt-t-784`, `pt-t-785`, `pt-t-786`, `pt-t-789`, `pt-t-792`, `pt-t-794`, `pt-t-796`, `pt-t-798`, `pt-t-801`, `pt-t-802`, `pt-t-804`, `pt-t-805`, `pt-t-926`, `pt-t-927`, `pt-t-929`, `pt-t-931`, `pt-t-932`, `pt-t-933`, `pt-t-934`, `pt-t-935`, `pt-t-936`, `pt-t-937`, `pt-p-871`) · no retakes
- 10호기 +1,000 (2026-12-31 · Wave 10): **Patterns only** (Survival PRO exhausted in 8호기) · 500 PRO patterns × 2 examples (`pt-b-910…1077` · `pt-t-957…1137` · `pt-p-890…1055`) · 15 patterns skipped (existing text: `pt-t-986`, `pt-t-987`, `pt-t-988`, `pt-t-989`, `pt-t-991`, `pt-t-992`, `pt-t-994`, `pt-t-1000`, `pt-t-1001`, `pt-t-1002`, `pt-t-1003`, `pt-t-1004`, `pt-t-1005`, `pt-b-1051`, `pt-t-1134`) · no retakes
- 11호기 +1,000 (2026-12-31 · Wave 11 · **10,924 clips — 1만 돌파**): **Patterns only** (Survival PRO exhausted in 8호기) · 500 PRO patterns × 2 examples (`pt-b-1078…1266` · `pt-t-1139…1282` · `pt-p-1056…1239` · 183 beginner + 134 travel + 183 polite · **travel pool exhausted**) · 18 patterns skipped (14 existing text + 4 same-text example pairs `pt-p-1119` `pt-t-1233` `pt-t-1268` `pt-t-1273` — pair never split: `pt-t-1138`, `pt-t-1152`, `pt-t-1155`, `pt-t-1171`, `pt-p-1119`, `pt-t-1221`, `pt-t-1228`, `pt-t-1233`, `pt-t-1237`, `pt-b-1173`, `pt-b-1177`, `pt-t-1259`, `pt-b-1201`, `pt-t-1268`, `pt-b-1204`, `pt-t-1273`, `pt-b-1220`, `pt-b-1224`) · no retakes
- 12호기 +318 (2027-01-01 · Wave 12 **피날레** · **11,242 clips — Patterns PRO 100% 완주**): **Patterns only** — ALL remaining 2-example PRO patterns (`pt-b-1267…1335` · `pt-p-1240…1332` · beginner 67 + polite 92 = **159 PRO patterns × 2 examples = 318 clips** · travel pool exhausted) → **2-example PRO patterns 100% complete (remaining pool 0)** · 3 patterns skipped: existing text `pt-b-1279` (both examples already spoken as `sv-hospital-56`/`sv-hospital-59`), `pt-b-1308` (`Perdi o bilhete.` = `pt-t-829-ex1`), same-text pair `pt-p-1322` (`Atenciosamente,`) — pair never split · same-text pairs left unspoken `pt-t-1233` · `pt-p-1119` · `pt-p-1322` · 356 single-example native ext2 PRO patterns (`pt-b-1336…pt-p-1450`) were never part of the 2-example PRO batch · no retakes
- 13호기 +1,000 (2027-01-01 · Wave 13 · **12,242 clips — Patterns·Rizz·Vibe PRO 100% 완주 + Glue 착수**): **Patterns leftover 467** → Patterns PRO 100%: 346 single-example native ext2 PRO patterns (`pt-b-1336…pt-p-1450` · 1 example each = `pt-…-ex1`) + 118 two-example PRO patterns whose other example was already spoken by an earlier clip (the missing half, e.g. `pt-b-25-ex1` "Quanto custa este casaco?") + 3 same-text pairs (`pt-t-1233-ex1`, `pt-p-1119-ex1`, `pt-p-1322-ex1` — one key = one clip, both cards play it) · **Rizz PRO leftover 123** (`rz-cute-03…rz-couple-40` · line id) → Rizz PRO 100% (all 200 lines spoken) · **Vibe PRO leftover 257** (`vb-greeting-02-casual…vb-conflict-10-formal` · 90 PRO trios casual→polite→formal · 1 line `Bora repetir isso semana que vem?` shared with a Rizz clip) → Vibe PRO 100% · **Glue PRO words 153** (`gw-004-word…gw-168-word`, props from `data-connectors-100.js` · next cursor `gw-169-word`) · BR↔PT pair words (25 clips `gw-064…080` + `gw-161…168`) TTS normalised `↔` → comma pause (the voice read ↔ aloud) · no retakes
- QA: `qa/verify_b2pro11888.py` (LOCAL · B2 URLs intercepted → 0 Class B · 39/39) · ASR faster-whisper small (`pt`) on the 150-clip even sample (70 Patterns · 23 Glue · 39 Vibe · 18 Rizz): **150/150 ≥0.80** (median 1.000 · mean 0.993 · min 0.867 `pt-b-1376-ex1`) + all 25 re-synthesized BR↔PT pair clips re-transcribed (25/25 ≥0.80 · min 0.815 `gw-069-word`) · B2 ListObjectsV2: prefix `portuguese/audio/b2/` = 11,888 objects (143,850,192 B = 12호기 131,650,464 B + 13호기 12,199,728 B · missing 0 · size mismatch 0 · extra 0)

## Local run & QA

```bash
python3 -m http.server 8790                      # http://127.0.0.1:8790/
python3 qa/verify_core200.py                     # → qa/out/report_core200.txt (28 checks · 354 clips)
python3 qa/verify_core200.py --live              # same against https://pt.malpop.com/
python3 qa/verify_16000.py --target local        # → qa/out/report_16000_local.txt
python3 qa/verify_smart_voice.py                 # → qa/out/report-smart-voice.txt (20 checks)
python3 qa/verify_b2pro2570.py                  # ☁️ B2 PRO 2,570 (portuguese/audio/b2/) QA · 3호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro3570.py                  # ☁️ B2 PRO 3,570 (portuguese/audio/b2/) QA · 4호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro4570.py                  # ☁️ B2 PRO 4,570 (portuguese/audio/b2/) QA · 5호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro5570.py                  # ☁️ B2 PRO 5,570 (portuguese/audio/b2/) QA · 6호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro6570.py                  # ☁️ B2 PRO 6,570 (portuguese/audio/b2/) QA · 7호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro7570.py                  # ☁️ B2 PRO 7,570 (portuguese/audio/b2/) QA · 8호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro8570.py                  # ☁️ B2 PRO 8,570 (portuguese/audio/b2/) QA · 9호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro9570.py                  # ☁️ B2 PRO 9,570 (portuguese/audio/b2/) QA · 10호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro10570.py                  # ☁️ B2 PRO 10,570 (portuguese/audio/b2/) QA · 11호기 — B2 intercepted (0 Class B)
python3 qa/verify_b2pro10888.py                  # ☁️ B2 PRO 10,888 (portuguese/audio/b2/) QA · 12호기 피날레 — B2 intercepted (0 Class B)
python3 qa/verify_sample_mp3.py                  # → qa/out/report_sample_mp3.txt (30 checks · 354 files)
python3 qa/verify_sample_mp3.py --live           # live QA + evidence downloads/pt-sample-mp3-live-2026-12-30.png
python3 qa/verify_16000.py --target live         # same against https://pt.malpop.com/ + evidence screenshot
                                                 # → downloads/malpop-pt-16k-live-2026-12-30.png
```

Deploy target: GitHub Pages (`main` push) + custom domain `pt.malpop.com` (CNAME).
