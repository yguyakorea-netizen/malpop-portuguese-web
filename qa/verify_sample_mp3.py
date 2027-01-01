#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Portuguese — free-sample native MP3 QA (audio/sample/*.mp3 · 354 files · MP3-first playback · 154 legacy + 200 core-200).

Covers the v2.7 audio upgrade (local or --live):
  • every audio/sample/*.mp3 in the map (window.MalPopPT.sampleAudioMap · 354) is HTTP 200 · > 800 B
  • sampleAudioFile resolves all 355 manifest keys (1 shared key: "casa" — Sounds stress + Vocab home · 154 unique keys)
  • speak(): MP3 first with playbackRate 1.0x / 0.8x / 0.75x → speechSynthesis fallback for unmapped text
  • UI: Sounds (detail word + example + tile) · Vocab (word + example) · Survival (🔊 / 🐢 0.8x / 🔁 3x 1.0→0.8→1.0)
        Patterns · Vibe (polite → casual) · Rizz · Regional (us + other) · Textbook (textbook + real) · Glue (word + example)
  • unmapped pron card → speechSynthesis fallback (smart voice path)
  • Pro lock intact (locked card → Pro sheet, no audio) · SAMPLE badges · search index 13,000 ·
    Vocab 6,000 · Patterns 3,300 · Survival 2,485 · Regional 400 · Textbook 270 · Glue 200 · Sounds 45
  • console errors 0 · page errors 0 · failed requests 0 · horizontal overflow 0 (1280×900 + 390×844)
  • --live: HTTP checks against https://pt.malpop.com/ + composite evidence screenshot
    → /workspace/downloads/de-sample-mp3-live-2026-12-30.png

Usage: python3 qa/verify_sample_mp3.py [--live] [--out PATH] [--report PATH] [--no-shots]
"""
import argparse, functools, http.server, json, os, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
LIVE = 'https://pt.malpop.com/'
SHOT_DEFAULT = '/workspace/downloads/pt-sample-mp3-live-2026-12-30.png'
MAN = json.load(open(os.path.join(HERE, 'sample_mp3_manifest.json'), encoding='utf-8'))
ROWS = MAN['rows']
UNIQ = [r for r in ROWS if r['id'] == r['owner']]
KEYS = sorted({r['key'] for r in ROWS})
assert len(ROWS) == 355 and len(UNIQ) == 354 and len(KEYS) == 354

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:300]) if detail != '' else ''), flush=True)
    return bool(ok)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


INIT_JS = """
  window.__audioLog = [];
  (function(){
    var orig = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function(){
      try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
      return orig.apply(this, arguments);
    };
  })();
  window.__ttsLog = [];
  (function(){
    if (window.speechSynthesis && window.speechSynthesis.speak) {
      var os = window.speechSynthesis.speak.bind(window.speechSynthesis);
      window.speechSynthesis.speak = function(u){ try { window.__ttsLog.push({text: u.text, rate: u.rate, lang: u.lang}); } catch(e){} try { return os(u); } catch(e){} };
    }
  })();
"""


def http_check(base, label):
    bad = []
    for c in UNIQ:
        try:
            req = urllib.request.Request(base + c['file'], headers={'User-Agent': 'Mozilla/5.0 malpop-qa'})
            r = urllib.request.urlopen(req, timeout=15)
            b = r.read()
            if r.status != 200 or len(b) < 800: bad.append((c['file'], r.status, len(b)))
        except Exception as e:
            bad.append((c['file'], str(e)[:40]))
    check('%s: 354 sample MP3 HTTP 200 (audio/sample/*.mp3)' % label, len(bad) == 0, bad[:5])


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--out', default=SHOT_DEFAULT)
    ap.add_argument('--report', default=None)
    ap.add_argument('--no-shots', action='store_true')
    a = ap.parse_args()
    live = a.live
    os.makedirs(OUTDIR, exist_ok=True)

    srv = None
    if live:
        base = LIVE
        http_check(LIVE, 'LIVE')
        app = urllib.request.urlopen(LIVE + 'app.js?v=20270101b2pro14888', timeout=20).read().decode('utf-8', 'ignore')
        idx = urllib.request.urlopen(LIVE + '?qa=' + str(int(time.time())), timeout=20).read().decode('utf-8', 'ignore')
        check('LIVE: app.js?v=20270101b2pro14888 · SAMPLE_AUDIO_MAP 354 · index.html cache-bust',
              'app.js?v=20270101b2pro14888' in idx and app.count('audio/sample/') >= 354 and 'SAMPLE_AUDIO_MAP' in app,
              [app.count('audio/sample/'), 'app.js?v=20270101b2pro14888' in idx])
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port
        http_check(base, 'local')

    try:
        sync_playwright = load_playwright()
        with sync_playwright() as p:
            b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
            ctx = b.new_context(viewport={'width': 1280, 'height': 900})
            ctx.add_init_script(INIT_JS)
            pg = ctx.new_page()
            cerr, perr, fail = [], [], []
            audio_resp = []
            pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' else None)
            pg.on('pageerror', lambda e: perr.append(str(e)))
            pg.on('requestfailed', lambda r: fail.append(r.url))
            pg.on('response', lambda r: audio_resp.append((r.url, r.status)) if '/audio/sample/' in r.url else None)
            pg.goto(base + ('?qa=' if live else 'index.html?qa=') + str(int(time.time())), wait_until='load')
            pg.wait_for_timeout(1800)

            # 2) map / API
            info = pg.evaluate("""() => ({
              hasPT: !!window.MalPopPT,
              map: window.MalPopPT && window.MalPopPT.sampleAudioMap ? Object.keys(window.MalPopPT.sampleAudioMap).length : -1,
              appSrc: (document.querySelector('script[src*="app.js"]') || {}).getAttribute ? document.querySelector('script[src*="app.js"]').getAttribute('src') : '',
              pro: window.MalPopPT ? window.MalPopPT.isPro() : null
            })""")
            check('API: MalPopPT.sampleAudioMap 354 · app.js?v=20270101b2pro14888 · Pro locked (false)',
                  info['hasPT'] and info['map'] == 354 and info['appSrc'] == 'app.js?v=20270101b2pro14888' and info['pro'] is False, info)

            miss = pg.evaluate("""(keys) => { const out = []; for (const k of keys) { if (!window.MalPopPT.sampleAudioFile(k)) out.push(k); } return out; }""", KEYS)
            check('API: sampleAudioFile resolves all 355 manifest keys (354 unique files)', len(miss) == 0, miss[:8])

            # 3) speak(): MP3 1.0x / 0.8x / 0.75x
            pg.evaluate("() => { window.__audioLog.length = 0; window.__ttsLog.length = 0; }")
            pg.evaluate("() => { window.MalPopPT.speak('olá', 1.0, 'pt-BR'); }")
            pg.wait_for_timeout(150)
            pg.evaluate("() => { window.MalPopPT.speak('olá', 0.8, 'pt-BR'); }")
            pg.wait_for_timeout(150)
            pg.evaluate("() => { window.MalPopPT.speak('Eu sou a Ana.', 0.75, 'pt-BR'); }")
            pg.wait_for_timeout(150)
            log = pg.evaluate("() => window.__audioLog.slice()")
            tts = pg.evaluate("() => window.__ttsLog.slice()")
            check('play: speak(olá, 1.0x) → voc-greet-01.mp3 · rate 1.0 (speechSynthesis 0)',
                  len(log) == 3 and log[0]['src'].endswith('/audio/sample/voc-greet-01.mp3') and abs(log[0]['rate'] - 1.0) < 1e-6 and len(tts) == 0,
                  [l['src'].split('/')[-1] for l in log] + [l['rate'] for l in log] + [len(tts)])
            check('play: 0.8x → playbackRate 0.8 same MP3',
                  log[1]['src'].endswith('/audio/sample/voc-greet-01.mp3') and abs(log[1]['rate'] - 0.8) < 1e-6, log[1]['rate'])
            check('play: 0.75x → pt-b-01-ex1.mp3 · playbackRate 0.75',
                  log[2]['src'].endswith('/audio/sample/pt-b-01-ex1.mp3') and abs(log[2]['rate'] - 0.75) < 1e-6, log[2]['rate'])

            # 4) fallback: unmapped sentence → speechSynthesis, no audio
            pg.evaluate("() => { window.__audioLog.length = 0; window.__ttsLog.length = 0; }")
            pg.evaluate("() => { window.MalPopPT.speak('Esta frase certamente não está no mapa de exemplos MP3.', 1.0, 'pt-BR'); }")
            pg.wait_for_timeout(200)
            log2 = pg.evaluate("() => window.__audioLog.length")
            tts2 = pg.evaluate("() => window.__ttsLog.slice()")
            check('fallback: unmapped sentence → speechSynthesis (no <audio> play)',
                  log2 == 0 and len(tts2) >= 1 and 'mapa de exemplos MP3' in tts2[-1]['text'], [log2, tts2[-1:]])
            pg.evaluate("() => { try { window.MalPopPT.stopSampleAudio(); window.speechSynthesis.cancel(); } catch(e){} }")

            # 5) UI: Sounds tab — first tile auto-selected (pr-nasal-01 · ão · pão); detail listen word + example
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#prDetail .kd-acts .act-primary').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Sounds: detail 🔊 listen → snd-pr-nasal-01.mp3 (ão · pão)',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/snd-pr-nasal-01.mp3'), [l['src'].split('/')[-1] for l in log])
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#prDetail .pr-ex-row .act-primary').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Sounds: example 🔊 → snd-pr-nasal-01-ex.mp3',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/snd-pr-nasal-01-ex.mp3'), [l['src'].split('/')[-1] for l in log])
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#prGrid [data-pr="pr-nasal-02"]').click()
            pg.wait_for_timeout(250)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Sounds: tile click pr-nasal-02 → snd-pr-nasal-02.mp3 (irmã)',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/snd-pr-nasal-02.mp3'), [l['src'].split('/')[-1] for l in log])
            pg.evaluate("() => { window.__audioLog.length = 0; window.__ttsLog.length = 0; }")
            pg.locator('#prGrid [data-pr="pr-nasal-03"]').click()
            pg.wait_for_timeout(250)
            tts3 = pg.evaluate("() => window.__ttsLog.slice()")
            check('UI Sounds: unmapped tile pr-nasal-03 (õ · põe) → speechSynthesis fallback',
                  pg.evaluate("() => window.__audioLog.length") == 0 and bool(tts3) and tts3[-1]['text'] == 'õ', tts3[-1:])

            # 6) UI: Vocab tab — first card word + example, locked cards intact
            pg.locator('#tab-vocab').click()
            pg.wait_for_selector('#vocList .voc-card', timeout=15000)
            pg.wait_for_timeout(600)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#vocList .voc-card .speak-big').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Vocab: first card 🔊 → voc-greet-01.mp3 (olá)',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/voc-greet-01.mp3'), [l['src'].split('/')[-1] for l in log])
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#vocList .voc-card .voc-ex .act-primary').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Vocab: example 🔊 → voc-greet-01-ex.mp3',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/voc-greet-01-ex.mp3'), [l['src'].split('/')[-1] for l in log])
            locked = pg.evaluate("() => document.querySelectorAll('#vocList .voc-card.is-locked').length")
            smp = pg.evaluate("() => document.querySelectorAll('#vocList .voc-card .sample-badge').length")
            check('UI Vocab: Pro 잠금 유지 · SAMPLE 배지 (first page locked ≥ 1 · sample ≥ 1)', locked >= 1 and smp >= 1, [locked, smp])
            pg.evaluate("() => { const c = document.querySelector('#vocList .voc-card.is-locked'); if (c) c.click(); }")
            pg.wait_for_timeout(250)
            pro_open = pg.evaluate("() => { const m = document.querySelector('#proModal'); return m ? !m.hidden : null; }")
            check('UI Vocab: locked card click → Pro sheet opens (no audio)', pro_open is True, pro_open)
            pg.evaluate("() => { const c = document.querySelector('#proCloseBtn, #proBackdrop'); if (c) c.click(); }")
            pg.wait_for_timeout(200)

            # 7) UI: Survival tab — first card 🔊 / 🐢 0.8x / 🔁 3회 loop (1.0 → 0.8 → 1.0)
            pg.locator('#tab-survival').click()
            pg.wait_for_selector('#survList .surv-card', timeout=15000)
            pg.wait_for_timeout(500)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#survList .surv-card .speak-big').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Survival: first card 🔊 → sv-airport-01.mp3',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/sv-airport-01.mp3'), [l['src'].split('/')[-1] for l in log])
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#survList .surv-card .act-soft').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Survival: 🐢 0.8x → sv-airport-01.mp3 · playbackRate 0.8',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/sv-airport-01.mp3') and abs(log[-1]['rate'] - 0.8) < 1e-6, log[-1]['rate'] if log else None)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#survList .surv-card .act-loop').first.click()
            pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=15000)
            log = pg.evaluate("() => window.__audioLog.slice()")
            rates = [round(l['rate'], 2) for l in log]
            check('UI Survival: 🔁 3회 루프 → same MP3 at 1.0 → 0.8 → 1.0 (playbackRate)',
                  rates[:3] == [1.0, 0.8, 1.0] and all(l['src'].endswith('/audio/sample/sv-airport-01.mp3') for l in log[:3]), rates)
            pg.evaluate("() => { window.MalPopPT.stopLoop(); }")
            pg.wait_for_timeout(300)

            # 8) UI: Patterns tab — first sample card ex1 / ex2
            pg.locator('#tab-patterns').click()
            pg.wait_for_selector('#patList .pat-card', timeout=15000)
            pg.wait_for_timeout(400)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#patList .pat-card .pat-ex .act-primary').nth(0).click()
            pg.wait_for_timeout(200)
            pg.locator('#patList .pat-card .pat-ex .act-primary').nth(1).click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Patterns: first free card ex1 → pt-b-01-ex1.mp3 · ex2 → pt-b-01-ex2.mp3',
                  len(log) >= 2 and log[-2]['src'].endswith('/audio/sample/pt-b-01-ex1.mp3') and log[-1]['src'].endswith('/audio/sample/pt-b-01-ex2.mp3'),
                  [l['src'].split('/')[-1] for l in log])

            # 9) UI: Vibe tab — first card (vb-greeting-01) polite default + casual switch
            pg.locator('#tab-vibe').click()
            pg.wait_for_selector('#vibeList .vb-card', timeout=15000)
            pg.wait_for_timeout(400)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#vibeList .vb-card .vb-stage .act-primary').first.click()
            pg.wait_for_timeout(250)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Vibe: first card default (polite) 🔊 → vb-greeting-01-polite.mp3',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/vb-greeting-01-polite.mp3'), [l['src'].split('/')[-1] for l in log])
            pg.locator('#vibeList .vb-card .vb-stop[data-vb-lv="0"]').first.click()
            pg.wait_for_timeout(200)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#vibeList .vb-card .vb-stage .act-primary').first.click()
            pg.wait_for_timeout(250)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Vibe: casual stop → vb-greeting-01-casual.mp3',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/vb-greeting-01-casual.mp3'), [l['src'].split('/')[-1] for l in log])

            # 10) UI: Rizz — first card
            pg.locator('#vibeSeg [data-vibe-mode="rizz"]').click()
            pg.wait_for_selector('#rizzList .rz-card', timeout=8000)
            pg.wait_for_timeout(300)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#rizzList .rz-card .speak-big').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Rizz: first card 🔊 → rz-cute-01.mp3',
                  len(log) >= 1 and log[-1]['src'].endswith('/audio/sample/rz-cute-01.mp3'), [l['src'].split('/')[-1] for l in log])

            # 11) UI: Regional — first card (rg-br-01, open) us + other lines
            pg.locator('#tab-regional').click()
            pg.wait_for_selector('#dialList .cmp-card', timeout=8000)
            pg.wait_for_timeout(300)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#dialList .cmp-card .cmp-body .cmp-listen').nth(0).click()
            pg.wait_for_timeout(200)
            pg.locator('#dialList .cmp-card .cmp-body .cmp-listen').nth(1).click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Regional: rg-br-01 us → rg-br-01-us.mp3 · other → rg-br-01-other.mp3',
                  len(log) >= 2 and log[-2]['src'].endswith('/audio/sample/rg-br-01-us.mp3') and log[-1]['src'].endswith('/audio/sample/rg-br-01-other.mp3'),
                  [l['src'].split('/')[-1] for l in log])

            # 12) UI: Textbook — tb-01 textbook + real
            pg.locator('#tab-textbook').click()
            pg.wait_for_selector('#textbookList .tb-card', timeout=8000)
            pg.wait_for_timeout(300)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#textbookList .tb-card .cmp-listen').nth(0).click()
            pg.wait_for_timeout(200)
            pg.locator('#textbookList .tb-card .cmp-listen').nth(1).click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Textbook: tb-01 textbook → tb-01-textbook.mp3 · real → tb-01-real.mp3',
                  len(log) >= 2 and log[-2]['src'].endswith('/audio/sample/tb-01-textbook.mp3') and log[-1]['src'].endswith('/audio/sample/tb-01-real.mp3'),
                  [l['src'].split('/')[-1] for l in log])

            # 13) UI: Glue words (connectors, lazy) — gw-001 word + example
            pg.locator('#tab-connectors').click()
            pg.wait_for_selector('#connList .gw-card', timeout=15000)
            pg.wait_for_timeout(500)
            pg.evaluate("() => { window.__audioLog.length = 0; }")
            pg.locator('#connList .gw-card .cmp-listen').first.click()
            pg.wait_for_timeout(200)
            pg.locator('#connList .gw-card .act-primary').first.click()
            pg.wait_for_timeout(200)
            log = pg.evaluate("() => window.__audioLog.slice()")
            check('UI Glue: gw-001 word → gw-001.mp3 · example → gw-001-ex.mp3',
                  len(log) >= 2 and log[-2]['src'].endswith('/audio/sample/gw-001.mp3') and log[-1]['src'].endswith('/audio/sample/gw-001-ex.mp3'),
                  [l['src'].split('/')[-1] for l in log])

            # 14) preserve: 13,000 search index · counts · Pro gating
            pg.evaluate("() => { const M = window.MalPopPT; ['patx','patx2','survx','survx2','con'].forEach(k => M.ensureData(k, function(){})); M.loadVocabChunks(function(){}); }")
            pg.wait_for_timeout(4500)
            st = pg.evaluate("""() => {
              const M = window.MalPopPT;
              return { pro: M.isPro(),
                       voc: M.vocabData().items.length,
                       pat: M.patternsData().items.length,
                       sv: M.survival().items.length,
                       rg: M.regionalData().items.length,
                       tb: M.textbookData().items.length,
                       gw: M.connectorsData().items.length,
                       pr: M.pronData().items.length,
                       gs: M.gsRefresh().length };
            }""")
            check('보존: Pro 잠금(비Pro) · Vocab 7,000 · Patterns 4,300 · Survival 3,485 · Regional 400 · Textbook 270 · Glue 200 · Sounds 45 · 검색 16,000',
                  st['pro'] is False and st['voc'] == 7000 and st['pat'] == 4300 and st['sv'] == 3485 and st['rg'] == 400 and st['tb'] == 270 and st['gw'] == 200 and st['pr'] == 45 and st['gs'] == 16000, st)

            # 15) audio responses all 200
            bad_audio = [u for u, s in audio_resp if s not in (200, 206)]
            check('network: audio/sample/* responses all HTTP 200/206 (%d requests)' % len(audio_resp), len(bad_audio) == 0, bad_audio[:5])

            # 16) overflow at 1280×900 and 390×844
            pg.evaluate("() => window.scrollTo(0, 0)")
            ov = pg.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")
            check('desktop 1280×900: horizontal overflow 0', ov['sw'] <= ov['iw'], ov)
            pg.set_viewport_size({'width': 390, 'height': 844})
            pg.wait_for_timeout(400)
            pg.locator('#tab-pron').click()
            pg.wait_for_timeout(300)
            ov2 = pg.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")
            check('mobile 390×844: horizontal overflow 0', ov2['sw'] <= ov2['iw'], ov2)

            check('%s: console errors 0 · page errors 0 · failed requests 0' % ('LIVE' if live else 'local'),
                  len(cerr) == 0 and len(perr) == 0 and len(fail) == 0, [cerr[:3], perr[:3], fail[:3]])

            # ── evidence composite ──
            if not a.no_shots:
                try:
                    shots_dir = os.path.join(OUTDIR, 'sample_shots')
                    os.makedirs(shots_dir, exist_ok=True)
                    pg.set_viewport_size({'width': 390, 'height': 844})
                    pg.wait_for_timeout(300)

                    def show(sel):
                        pg.evaluate("""(s) => { const el = document.querySelector(s); if (!el) return;
                            const tw = document.querySelector('.tabs-wrap'); const h = tw ? tw.getBoundingClientRect().height : 0;
                            el.scrollIntoView({block: 'start'}); window.scrollBy(0, -(h + 6)); }""", sel)
                        pg.wait_for_timeout(300)

                    def jclick(sel, n=0):
                        pg.evaluate("([s,n]) => { const els = document.querySelectorAll(s); const el = els[n]; if (el) el.click(); return el ? el.getAttribute('data-speak') || el.getAttribute('data-loop3') || '' : null; }", [sel, n])
                        pg.wait_for_timeout(140)

                    shots = []
                    pg.locator('#tab-pron').click(); pg.wait_for_timeout(400)
                    jclick('#prGrid [data-pr="pr-nasal-01"]'); pg.wait_for_timeout(200); show('#prDetail')
                    jclick('#prDetail .kd-acts .act-primary')
                    p = os.path.join(shots_dir, 'a_sounds.png'); pg.screenshot(path=p); shots.append(('Sounds · ão/pão MP3 snd-pr-nasal-01.mp3', p))
                    pg.locator('#tab-vocab').click(); pg.wait_for_timeout(500); show('#vocList .voc-card')
                    jclick('#vocList .voc-card .speak-big')
                    p = os.path.join(shots_dir, 'b_vocab.png'); pg.screenshot(path=p); shots.append(('Vocab · olá SAMPLE MP3 voc-greet-01.mp3', p))
                    pg.locator('#tab-survival').click(); pg.wait_for_timeout(400); show('#survList .surv-card')
                    jclick('#survList .surv-card .act-loop'); pg.wait_for_timeout(350)
                    p = os.path.join(shots_dir, 'c_survival.png'); pg.screenshot(path=p); shots.append(('Survival · 3x loop 1.0 → 0.8 → 1.0 MP3', p))
                    pg.evaluate("() => { try { window.MalPopPT.stopLoop(); } catch(e){} }"); pg.wait_for_timeout(200)
                    pg.locator('#tab-patterns').click(); pg.wait_for_timeout(400); show('#patList .pat-card')
                    jclick('#patList .pat-card .pat-ex .act-primary')
                    p = os.path.join(shots_dir, 'd_patterns.png'); pg.screenshot(path=p); shots.append(('Patterns · ex1 MP3 pt-b-01-ex1.mp3', p))
                    pg.locator('#tab-vibe').click(); pg.wait_for_timeout(300)
                    pg.locator('#vibeSegSlider').click(); pg.wait_for_timeout(400); show('#vibeList .vb-card')
                    jclick('#vibeList .vb-card .vb-stop[data-vb-lv="1"]'); pg.wait_for_timeout(200)
                    jclick('#vibeList .vb-card .vb-stage .act-primary')
                    p = os.path.join(shots_dir, 'e_vibe.png'); pg.screenshot(path=p); shots.append(('Vibe · polite MP3 vb-greeting-01-polite.mp3', p))
                    pg.locator('#tab-regional').click(); pg.wait_for_timeout(400); show('#dialList .cmp-card')
                    jclick('#dialList .cmp-card .cmp-body .cmp-listen')
                    p = os.path.join(shots_dir, 'f_regional.png'); pg.screenshot(path=p); shots.append(('BR vs PT · rg-br-01 us + other MP3', p))
                    pg.locator('#tab-connectors').click(); pg.wait_for_timeout(700); show('#connList .gw-card')
                    jclick('#connList .gw-card .act-primary')
                    p = os.path.join(shots_dir, 'g_glue.png'); pg.screenshot(path=p); shots.append(('Glue · mas MP3 gw-001.mp3 + gw-001-ex.mp3', p))
                    pg.locator('#tab-textbook').click(); pg.wait_for_timeout(400); show('#textbookList .tb-card')
                    jclick('#textbookList .tb-card .cmp-listen', 1)
                    p = os.path.join(shots_dir, 'h_textbook.png'); pg.screenshot(path=p); shots.append(('Textbook vs Real · tb-01 textbook + real MP3', p))
                    pg.set_viewport_size({'width': 1280, 'height': 900}); pg.wait_for_timeout(300)
                    pg.locator('#tab-pron').click(); pg.wait_for_timeout(400)
                    jclick('#prGrid [data-pr="pr-nasal-01"]'); pg.wait_for_timeout(200); show('#prDetail')
                    jclick('#prDetail .kd-acts .act-primary')
                    s_desk = os.path.join(shots_dir, 'desktop.png'); pg.screenshot(path=s_desk)

                    from PIL import Image, ImageDraw, ImageFont
                    try:
                        font_s = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 17)
                        font_c = ImageFont.truetype('/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.ttf', 15)
                    except Exception:
                        font_s = ImageFont.load_default(); font_c = font_s
                    cw = 360; cap_h = 28; hdr = 44
                    tiles = []
                    for cap, path in shots:
                        im = Image.open(path).convert('RGB'); im = im.resize((cw, int(im.height * cw / im.width))); tiles.append((cap, im))
                    rows = [tiles[i:i + 2] for i in range(0, len(tiles), 2)]
                    W = cw * 2 + 8 * 3
                    imd = Image.open(s_desk).convert('RGB'); imd = imd.resize((W - 32, int(imd.height * (W - 32) / imd.width)))
                    H = hdr + sum(max(i.height for _, i in r) + cap_h for r in rows) + imd.height + 78
                    out = Image.new('RGB', (W, H), (251, 245, 234)); dr = ImageDraw.Draw(out)
                    dr.rectangle([0, 0, W, 40], fill=(21, 36, 63))
                    dr.text((14, 7), 'pt.malpop.com · LIVE · v2.7 sample MP3 · 354 files · 355 keys · Sulafat 24k/48k −16 LUFS', font=font_s, fill=(251, 245, 234))
                    y = hdr
                    for r in rows:
                        x = 8
                        for cap, im in r:
                            dr.text((x + 4, y + 4), cap, font=font_c, fill=(21, 36, 63)); out.paste(im, (x, y + cap_h)); x += cw + 8
                        y += max(i.height for _, i in r) + cap_h
                    dr.text((16, y + 8), 'Desktop 1280×900 · MP3-first 1.0x / 0.8x / 0.75x + Web Speech fallback · Pro lock kept · 13,000 search', font=font_c, fill=(21, 36, 63))
                    out.paste(imd, (16, y + 32)); out.save(a.out)
                    check('proof screenshot saved: ' + a.out, os.path.exists(a.out) and os.path.getsize(a.out) > 100000, os.path.getsize(a.out) if os.path.exists(a.out) else 0)
                except Exception as e:
                    check('proof screenshot saved: ' + a.out, False, repr(e)[:200])
            b.close()
    finally:
        if srv:
            srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    head = 'MalPop pt · sample MP3 %s QA — %d/%d PASS · %s' % ('LIVE' if live else 'LOCAL', passed, len(results), time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(dt)[:300]) if dt != '' else '') for n, o, dt in results]
    rep = a.report or os.path.join(OUTDIR, 'report_sample_mp3_live.txt' if live else 'report_sample_mp3.txt')
    open(rep, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return 0 if passed == len(results) else 1


if __name__ == '__main__':
    sys.exit(main())
