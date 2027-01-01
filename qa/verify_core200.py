#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop Portuguese — +200 core MP3 QA (Survival +100 · Patterns +100 → 354 native clips).

Checks
  A. Repo: audio/sample 354 files (154 legacy + 200 new: Survival 100 sv/svx/svy · Patterns 100 pt-*-ex*) ·
     SAMPLE_AUDIO_MAP 354 keys → 354 unique files · legacy 154 entries byte-identical · index.html app.js?v=20261230vibe100 ·
     styles.css?v=20261231emg · privacy.html · id="vipPass" untouched
  B. Local/LIVE HTTP: all 354 sample MP3 return 200 · new 200 map entries resolve to audio/sample/<id>.mp3
  C. UI: Survival sv-airport-03 Listen 1.0x → 0.8x → 🔁 3x loop (1.0→0.8→1.0) · new ext3 situation banco2 svy-banco2-001
  D. UI: Patterns SAMPLE pt-b-05 ex1/ex2 · polite pt-p-05 ex1 · PRO pt-b-11 guest-locked → Pro record → plays pt-b-11-ex1
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · buttons inside card · console/page errors 0
  F. 16,000 data intact (Survival 3,485 · Patterns 4,300 · Vocab 7,000 · search 16,000)

Usage: python3 qa/verify_core200.py [--live] [--report qa/out/report_core200.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://pt.malpop.com/'
VER = 'app.js?v=20270101b2pro15888'
PRO_KEY = 'malpop_pt_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": 1})
BAK = '/workspace/work-pt-core200/app.js.bak'

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok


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
  window.__lastAudio = null;
  (function(){
    var orig = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function(){
      window.__lastAudio = this;
      try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
      return orig.apply(this, arguments);
    };
  })();
  window.__ttsLog = [];
  (function(){
    if (window.speechSynthesis && window.speechSynthesis.speak) {
      var os = window.speechSynthesis.speak.bind(window.speechSynthesis);
      window.speechSynthesis.speak = function(u){ try { window.__ttsLog.push({text: u.text}); } catch(e){} try { return os(u); } catch(e){} };
    }
  })();
"""


def mp3_state(pg):
    return pg.evaluate("""() => { const a = window.__lastAudio; const s = window.MalPopPT.sampleAudioState();
      return {src: a ? (a.src || '') : '', rate: a ? a.playbackRate : 0, paused: a ? a.paused : null,
              dur: a && !isNaN(a.duration) ? a.duration : 0, last: s.last && s.last.file, playing: s.playing && s.playing.file}; }""")


def wait_mp3(pg, suffix, ms=5000):
    w = 0
    st = mp3_state(pg)
    while w < ms and not (st['src'].endswith(suffix) and st['dur'] > 0.2):
        pg.wait_for_timeout(150); w += 150
        st = mp3_state(pg)
    return st


def overflow_metrics(pg, root):
    return pg.evaluate("""(root) => {
      const cards = Array.from(document.querySelectorAll(root + ' .card'));
      let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
      for (const c of cards) {
        if (c.scrollWidth > c.clientWidth + 1) cardOver++;
        const cr = c.getBoundingClientRect();
        for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
          nBtn++;
          const r = b.getBoundingClientRect();
          if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
        }
      }
      return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
    }""", root)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_core200.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    check('repo: 354 sample MP3 files (154 legacy + 200 new)', len(sample_files) == 354, len(sample_files))
    check('repo: SAMPLE_AUDIO_MAP 354 keys → 354 unique clip ids · all files present',
          len(mp) == 354 and len(set(mp.values())) == 354 and set(os.path.basename(v) for v in mp.values()) == set(s + '.mp3' for s in sample_files),
          {'keys': len(mp), 'files': len(set(mp.values())), 'missing': sorted(set(s + '.mp3' for s in sample_files) - set(os.path.basename(v) for v in mp.values()))[:5]})
    # legacy 154 entries preserved byte-identical (compare with pre-patch backup)
    baks = [p for p in (BAK, '/workspace/work-pt-core200/app.js.bak') if os.path.exists(p)]
    if baks:
        app0 = open(baks[0], encoding='utf-8').read()
        mp0 = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app0, re.S).group(1))
        kept = all(mp.get(k) == v for k, v in mp0.items())
        check('repo: legacy 154 map entries byte-identical (pre-patch backup)', len(mp0) == 154 and kept, {'legacy': len(mp0), 'kept': kept})
    new_vals = [v.split('/')[-1] for k, v in mp.items() if v.split('/')[-1][:-4] in set(sample_files) and ('/sv' in v or '-ex' in v)]
    # classify new by comparing to legacy ids from manifest (legacy rows have no batch field)
    man = json.load(open(os.path.join(HERE, 'sample_mp3_manifest.json'), encoding='utf-8'))
    legacy_files = set(r['file'].split('/')[-1] for r in man['rows'] if 'batch' not in r)
    new_files = [f for f in sample_files if f + '.mp3' not in legacy_files] if len(legacy_files) == 154 else []
    sv_new = [f for f in new_files if f.startswith('sv')]
    pt_new = [f for f in new_files if f.startswith('pt-') and '-ex' in f]
    check('repo: +200 new clips = Survival 100 (sv-*/svx-*/svy-*) + Patterns 100 (pt-*-ex*) · legacy 154 preserved',
          len(new_files) == 200 and len(sv_new) == 100 and len(pt_new) == 100,
          {'new': len(new_files), 'sv': len(sv_new), 'pt': len(pt_new), 'legacyManifest': len(legacy_files)})
    check('repo: index.html loads ' + VER + ' · styles.css?v=… intact · privacy.html · id="vipPass" in index.html',
          ('<script src="%s"></script>' % VER) in idx and bool(re.search(r'styles\.css\?v=[0-9A-Za-z]+', idx))
          and os.path.exists(os.path.join(ROOT, 'privacy.html')) and 'id="vipPass"' in idx, '')
    samples = ['sv-airport-03', 'svy-banco2-001', 'svy-restaurante2-003', 'pt-b-05-ex1', 'pt-p-10-ex2', 'pt-b-11-ex1', 'pt-p-20-ex2']
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)', all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in samples), samples)
    probe = {mp.get('Aqui está o meu passaporte.'): 'sv-airport-03.mp3', mp.get('Onde fica o caixa para pagamento de boleto?'): 'svy-banco2-001.mp3',
             mp.get('Isto é um presente para você.'): 'pt-b-05-ex1.mp3', mp.get('Onde fica o balcão de check-in?'): 'sv-airport-01.mp3', mp.get('Eu sou a Ana.'): 'pt-b-01-ex1.mp3'}
    check('repo: new keys mapped (sv-airport-03 · svy-banco2-001 · pt-b-05-ex1) + legacy keys unchanged (sv-airport-01 · pt-b-01-ex1)',
          all(k is not None and k.endswith(v) for k, v in probe.items()), probe)

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    errs = []
    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        c0.add_init_script(INIT_JS)
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() + str(int(time.time())) if live else 'index.html?qa=' + str(int(time.time()))), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async (files) => {
          const badS = []; let okS = 0;
          for (let i = 0; i < files.length; i += 40) {
            const res = await Promise.all(files.slice(i, i + 40).map(f => fetch('audio/sample/' + f, {method: 'HEAD'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) okS++; else badS.push(f + ':' + s); });
          }
          const M = window.MalPopPT.sampleAudioMap || {};
          return {n: files.length, ok: okS, bad: badS.slice(0, 5), keys: Object.keys(M).length};
        }""", [s + '.mp3' for s in sample_files])
        check(tag + ': all 354 sample MP3 HTTP 200 (incl. +200 new)', assets['n'] == 354 and assets['ok'] == 354 and not assets['bad'],
              {'ok': assets['ok'], 'n': assets['n'], 'bad': assets['bad']})
        check(tag + ': MalPopPT.sampleAudioMap 354 keys', assets['keys'] == 354, assets['keys'])
        miss = pg.evaluate("""(rows) => { const out = []; for (const r of rows) { const f = window.MalPopPT.sampleAudioFile(r.k); if (!f || f !== r.f) out.push(r.k + ' → ' + f); } return out; }""",
                           [{'k': r['key'], 'f': r['file']} for r in man['rows'] if r.get('batch') == 'core200-2026-12-30'])
        check(tag + ': sampleAudioFile resolves all 200 new keys → audio/sample/<id>.mp3', len(miss) == 0, miss[:5])

        # Survival: new sample cards sv-airport-03..06 on first page
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
        pg.wait_for_timeout(250)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-primary')
        st = wait_mp3(pg, '/sv-airport-03.mp3')
        check(tag + ': Survival sv-airport-03 Listen → <audio> audio/sample/sv-airport-03.mp3 playing', st['src'].endswith('/sv-airport-03.mp3') and st['paused'] is False and abs(st['rate'] - 1.0) < 0.01, st)
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-soft')
        st2 = wait_mp3(pg, '/sv-airport-03.mp3')
        check(tag + ': Survival sv-airport-03 Slow → same MP3 at 0.8x playbackRate', st2['src'].endswith('/sv-airport-03.mp3') and abs(st2['rate'] - 0.8) < 0.01, st2)
        pg.wait_for_timeout(250)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-loop')
        pg.wait_for_function("() => window.__audioLog.length >= 3", timeout=20000)
        log = pg.evaluate("() => window.__audioLog.slice()")
        rates = [round(l['rate'], 2) for l in log]
        check(tag + ': Survival sv-airport-03 🔁 3x loop → 1.0 → 0.8 → 1.0 on same MP3',
              rates[:3] == [1.0, 0.8, 1.0] and all(l['src'].endswith('/sv-airport-03.mp3') for l in log[:3]), rates)
        pg.evaluate("() => { window.MalPopPT.stopLoop(); window.MalPopPT.stopSampleAudio(); }")
        pg.wait_for_timeout(300)

        # New ext3 situation: banco2 (svy-banco2-001)
        pg.wait_for_function("() => MalPopPT.lazyReady('survx2')", timeout=25000)
        pg.wait_for_timeout(250)
        pg.click('[data-surv-cat="banco2"]')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-banco2-001"]', timeout=20000)
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id="svy-banco2-001"] .actions .act-primary')
        st3 = wait_mp3(pg, '/svy-banco2-001.mp3')
        check(tag + ': Survival new situation banco2 svy-banco2-001 → audio/sample/svy-banco2-001.mp3 playing', st3['src'].endswith('/svy-banco2-001.mp3') and st3['paused'] is False, st3)
        pg.evaluate("() => MalPopPT.stopSampleAudio()")
        pg.click('[data-surv-cat="all"]')
        pg.wait_for_timeout(250)

        # Patterns: SAMPLE pt-b-05 ex1 / ex2 (new) on first page
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-05"]', timeout=20000)
        pg.wait_for_timeout(250)
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-b-05"] .pat-ex .act-primary')
        st4 = wait_mp3(pg, '/pt-b-05-ex1.mp3')
        check(tag + ': Patterns pt-b-05 ex1 Listen → audio/sample/pt-b-05-ex1.mp3 playing', st4['src'].endswith('/pt-b-05-ex1.mp3') and st4['paused'] is False and abs(st4['rate'] - 1.0) < 0.01, st4)
        pg.wait_for_timeout(250)
        pg.click('#patList .pat-card[data-id="pt-b-05"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_mp3(pg, '/pt-b-05-ex2.mp3')
        check(tag + ': Patterns pt-b-05 ex2 Listen → audio/sample/pt-b-05-ex2.mp3', st5['src'].endswith('/pt-b-05-ex2.mp3') and st5['paused'] is False, st5)
        # polite level: pt-p-05 ex1 (new SAMPLE)
        pg.click('[data-pat-level="polite"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-05"]', timeout=20000)
        pg.wait_for_timeout(250)
        pg.click('#patList .pat-card[data-id="pt-p-05"] .pat-ex .act-primary')
        st5b = wait_mp3(pg, '/pt-p-05-ex1.mp3')
        check(tag + ': Patterns polite pt-p-05 ex1 Listen → audio/sample/pt-p-05-ex1.mp3', st5b['src'].endswith('/pt-p-05-ex1.mp3') and st5b['paused'] is False, st5b)
        pg.click('[data-pat-level="all"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=20000)

        # Guest: pt-b-11 is locked (PRO) — unlock locally as Pro/VIP for the click test
        locked11 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        pg.evaluate("([k, v]) => { try { localStorage.setItem(k, v); } catch (e) {} }", [PRO_KEY, PRO_VAL])
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=20000)
        unlocked11 = pg.evaluate("() => MalPopPT.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        check(tag + ': pt-b-11 PRO card locked for guest · unlocked with Pro record', locked11 and unlocked11, {'guestLocked': locked11, 'proUnlocked': unlocked11})
        pg.evaluate("() => { window.__audioLog.length = 0; }")
        pg.click('#patList .pat-card[data-id="pt-b-11"] .pat-ex .act-primary')
        st6 = wait_mp3(pg, '/pt-b-11-ex1.mp3')
        check(tag + ': Patterns PRO pt-b-11 ex1 Listen → audio/sample/pt-b-11-ex1.mp3 playing', st6['src'].endswith('/pt-b-11-ex1.mp3') and st6['paused'] is False, st6)

        # Desktop layout
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.click('[data-surv-cat="banco2"]')
        pg.wait_for_selector('#survList .surv-card[data-id="svy-banco2-001"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card', dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)

        # ── F. 16,000 data intact ─────────────────────────────────
        pg.evaluate("() => { const M = window.MalPopPT; ['patx','patx2','survx','survx2','con'].forEach(k => M.ensureData(k, function(){})); M.loadVocabChunks(function(){}); }")
        pg.wait_for_function("() => MalPopPT.lazyReady('patx2') && MalPopPT.lazyReady('survx2') && MalPopPT.lazyReady('con')", timeout=30000)
        pg.wait_for_timeout(2500)
        st = pg.evaluate("""() => { const M = window.MalPopPT; return { pro: M.isPro(), voc: M.vocabData().items.length, pat: M.patternsData().items.length,
                       sv: M.survival().items.length, rg: M.regionalData().items.length, tb: M.textbookData().items.length, gw: M.connectorsData().items.length,
                       pr: M.pronData().items.length, gs: M.gsRefresh().length }; }""")
        check(tag + ': 16,000 data intact — Vocab 7,000 · Patterns 4,300 · Survival 3,485 · Regional 400 · Textbook 270 · Glue 200 · Sounds 45 · search 16,000',
              st['voc'] == 7000 and st['pat'] == 4300 and st['sv'] == 3485 and st['rg'] == 400 and st['tb'] == 270 and st['gw'] == 200 and st['pr'] == 45 and st['gs'] == 16000, st)
        c0.close()

        # ── E. mobile widths ─────────────────────────────────────
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            ctx.add_init_script(INIT_JS)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) + str(int(time.time())) if live else 'index.html?qa=' + str(int(time.time()))), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopPT.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
            m.wait_for_timeout(200)
            s1 = overflow_metrics(m, '#survList')
            m.wait_for_function("() => MalPopPT.lazyReady('survx2')", timeout=25000)
            m.click('[data-surv-cat="banco2"]')
            m.wait_for_selector('#survList .surv-card[data-id="svy-banco2-001"]', timeout=20000)
            m.wait_for_timeout(200)
            s2 = overflow_metrics(m, '#survList')
            m.evaluate("() => MalPopPT.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-05"]', timeout=20000)
            m.wait_for_timeout(200)
            p1 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1)) and not e
            check(tag + ' mobile %d: Survival + Patterns new cards — no overflow · buttons never clip (n=%d/%d/%d buttons) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn']),
                  okw, {'airport': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'banco2': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            if W == 390:
                m.evaluate("() => MalPopPT.selectTab('survival')")
                m.click('[data-surv-cat="all"]')
                m.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
                m.wait_for_timeout(200)
                m.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-primary')
                stm = wait_mp3(m, '/sv-airport-03.mp3')
                check(tag + ' mobile 390: sv-airport-03 Listen → audio/sample/sv-airport-03.mp3 playing', stm['src'].endswith('/sv-airport-03.mp3') and stm['paused'] is False, stm)
            ctx.close()

        check(tag + ': console errors 0 · page errors 0', len(e0) == 0 and len(errs) == 0, [e0[:3], errs[:3]])
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop Portuguese · +200 core MP3 (354 clips · 16,000) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
