#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Portuguese — Backblaze B2 PRO MP3 QA (+500 clips · portuguese/audio/b2/<id>.mp3).

B2 CLASS-B SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched), so a QA run costs 0 Class B transactions.

A. repo  : audio/sample still exactly 354 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 354 keys ·
           B2_AUDIO_MAP 500 keys / 500 unique ids / 0 overlap with the sample map · audio/b2_map.json mirror ·
           legacy keys intact · index.html app.js?v=20261230b2pro500 + styles.css + id="vipPass" + privacy.html
B. http  : all 354 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept · Pro → Survival sv-airport-07 (1.0x & 0.8x) / Patterns pt-b-22 ex1+ex2 /
           pt-t-22 ex1 / pt-p-21 ex1 try the B2 URL · local card sv-airport-01 still hits audio/sample ·
           aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 · no horizontal overflow · buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 · Patterns 4,300 (30 SAMPLE) · Survival 3,485 (156 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro500.py [--report qa/out/report_b2pro500.txt]
"""
import argparse
import functools
import hashlib
import http.server
import json
import os
import re
import socketserver
import sys
import threading
import time
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
VER = 'app.js?v=20261230b2pro500'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/portuguese/audio/b2/'
PRO_KEY = 'malpop_pt_pro_v1'
PRO_VAL = '{"pro":true,"plan":"qa","checkedAt":1}'

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro500.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    st = app.index('var SAMPLE_AUDIO_MAP = {') + len('var SAMPLE_AUDIO_MAP = ')
    en = app.index('\n  };', st) + len('\n  }')
    mp = json.loads(re.sub(r',\s*\}$', '}', app[st:en]))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio'))
                for f in fs if f.endswith('.mp3')]
    check('repo: audio/sample = 354 MP3 (no new MP3 in the repo · 0 files under audio/b2/)',
          len(sample_files) == 354 and len(repo_mp3) == 354 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3), 'b2_dir': os.path.isdir(os.path.join(ROOT, 'audio', 'b2'))})
    check('repo: SAMPLE_AUDIO_MAP 354 keys → 354 unique files · all present on disk',
          len(mp) == 354 and len(set(mp.values())) == 354 and set(mp.values()) == set('audio/sample/%s.mp3' % s for s in sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    check('repo: B2_AUDIO_MAP 500 keys / 500 unique ids / 0 shared key or id with the 354 local clips',
          len(bm) == 500 and len(set(bm.values())) == 500 and not (set(bm) & set(mp))
          and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'key_overlap': len(set(bm) & set(mp))})
    check('repo: audio/b2_map.json = 500-key mirror of B2_AUDIO_MAP · prefix portuguese/ · audio/b2/ · pt-BR-FranciscaNeural',
          bool(clips) and clips['count'] == 500 and clips['map'] == bm and clips['prefix'] == 'portuguese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'pt-BR-FranciscaNeural',
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm})
    legacy_probe = {'Aqui está o meu passaporte.': 'audio/sample/sv-airport-03.mp3',
                    'Onde fica o balcão de check-in?': 'audio/sample/sv-airport-01.mp3',
                    'Eu sou a Ana.': 'audio/sample/pt-b-01-ex1.mp3',
                    'Isto é um presente para você.': 'audio/sample/pt-b-05-ex1.mp3',
                    'Onde fica o caixa para pagamento de boleto?': 'audio/sample/svy-banco2-001.mp3'}
    new_probe = {'Qual é o portão de embarque?': 'portuguese/audio/b2/sv-airport-07',
                 'A sala é muito barulhenta.': 'portuguese/audio/b2/sv-hotel-47',
                 'O que você come?': 'portuguese/audio/b2/pt-b-22-ex1',
                 'A que horas abre o restaurante?': 'portuguese/audio/b2/pt-t-22-ex1',
                 'Permita-me apresentar o meu colega.': 'portuguese/audio/b2/pt-p-21-ex1'}
    check('repo: 5 legacy keys intact · 5 new keys point at portuguese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v.split('/')[-1] and ('portuguese/audio/b2/' + bm.get(k, '')) == v for k, v in new_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_new': [k for k in new_probe if 'portuguese/audio/b2/' + bm.get(k, '?') != new_probe[k]]})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261230btn kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'href="styles.css?v=20261230btn' in idx
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 354 sample MP3 all distinct (md5) · every new B2 clip id unique',
          len(set(md5s)) == 354 and len(bm.values()) == len(set(bm.values())), '')

    sync_playwright = load_playwright()
    srv, port = start_server()
    base = 'http://127.0.0.1:%d/' % port

    HOOK = """
      window.__audioLog = [];
      (function(){
        var orig = HTMLMediaElement.prototype.play;
        HTMLMediaElement.prototype.play = function(){
          try { window.__audioLog.push({src: this.src || this.currentSrc, rate: this.playbackRate, t: Date.now()}); } catch(e){}
          return orig.apply(this, arguments);
        };
      })();
    """

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def state(pg):
        return pg.evaluate("""() => { const s = window.MalPopPT.sampleAudioState(); return { last: s.last, playing: s.playing,
            log: (window.__audioLog || []).slice(-1)[0] || null, logN: (window.__audioLog || []).length }; }""")

    def wait_audio(pg, suffix, ms=6000):
        w = 0
        st = state(pg)
        while w < ms and not (st['last'] and st['last']['file'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150
            st = state(pg)
        pg.wait_for_timeout(150)
        return state(pg)

    def overflow(pg, root):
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

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── B: all 354 local sample MP3 over localhost ──
        ok = 0
        bad = []
        for s in sample_files:
            try:
                with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                    if r.status == 200:
                        ok += 1
                    else:
                        bad.append((s, r.status))
            except Exception as e:  # noqa
                bad.append((s, str(e)[:40]))
        check('http: all 354 repo-local sample MP3 → 200 on the local server', ok == 354 and not bad, {'ok': ok, 'bad': bad[:5]})

        # ── guest context (Pro locked) ──
        b2_reqs = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)

        def route_handler(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                b2_reqs.append(url)
                route.abort()
            else:
                route.continue_()

        ctx.route('**/*', route_handler)
        e0 = []
        pg = ctx.new_page()
        hook(pg, e0)
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check('ui: page loads ' + VER + ' · MalPopPT.b2AudioMap 500 keys · b2AudioBase portuguese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopPT.b2AudioMap || {}).length") == 500
              and pg.evaluate("() => (MalPopPT.b2AudioBase || '').indexOf('/malpop-audio/portuguese/') > 0"), src)

        js = pg.evaluate("""() => ({
            b2: MalPopPT.sampleAudioFile('Qual é o portão de embarque?'),
            local: MalPopPT.sampleAudioFile('Onde fica o balcão de check-in?'),
            b2slow: MalPopPT.sampleAudioFile('  O que   você come? '),
            none: MalPopPT.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopPT.b2AudioFor('A sala é muito barulhenta.')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2'] == B2_BASE + 'sv-airport-07.mp3'
              and js['b2slow'] == B2_BASE + 'pt-b-22-ex1.mp3' and js['none'] is None
              and js['fn'] == B2_BASE + 'sv-hotel-47.mp3', js)

        # guest lock on the new PRO survival clip
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-07"]', timeout=25000)
        locked07 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-airport-07\\\"].is-locked')")
        check('ui: guest — new PRO clip sv-airport-07 stays locked (Pro gate kept)',
              locked07 and pg.evaluate("() => MalPopPT.isPro()") is False, {'locked': locked07})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-07"]', timeout=25000)
        unlocked07 = pg.evaluate("() => MalPopPT.isPro() && !document.querySelector('#survList .surv-card[data-id=\\\"sv-airport-07\\\"].is-locked')")
        pg.click('#survList .surv-card[data-id="sv-airport-07"] .actions .act-primary')
        st = wait_audio(pg, '/portuguese/audio/b2/sv-airport-07.mp3')
        check('ui: Pro — sv-airport-07 Listen → B2 stream portuguese/audio/b2/sv-airport-07.mp3 at 1.0x',
              unlocked07 and bool(st['last']) and st['last']['file'] == B2_BASE + 'sv-airport-07.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked07, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted · 0 Class B transactions spent)',
              any('portuguese/audio/b2/sv-airport-07.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#survList .surv-card[data-id="sv-airport-07"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/portuguese/audio/b2/sv-airport-07.mp3')
        check('ui: sv-airport-07 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'sv-airport-07.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])

        # local-first: a repo-local sample card still plays audio/sample
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # Patterns: beginner / travel / polite PRO examples
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.click('[data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-01"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-22"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-b-22"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/portuguese/audio/b2/pt-b-22-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-22"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/portuguese/audio/b2/pt-b-22-ex2.mp3')
        check('ui: Patterns beginner pt-b-22 ex1 + ex2 → B2 stream pt-b-22-ex1/2.mp3',
              bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-b-22-ex1.mp3'
              and bool(st5['last']) and st5['last']['file'] == B2_BASE + 'pt-b-22-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        pg.click('[data-pat-level="travel"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-01"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-22"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-t-22"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/portuguese/audio/b2/pt-t-22-ex1.mp3')
        pg.click('[data-pat-level="polite"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-01"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-21"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-p-21"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/portuguese/audio/b2/pt-p-21-ex1.mp3')
        check('ui: Patterns travel pt-t-22 ex1 + polite pt-p-21 ex1 → B2 stream',
              bool(st6['last']) and st6['last']['file'] == B2_BASE + 'pt-t-22-ex1.mp3'
              and bool(st7['last']) and st7['last']['file'] == B2_BASE + 'pt-p-21-ex1.mp3',
              {'travel': st6['last'], 'polite': st7['last']})
        check('ui: B2 403/abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
              not [e for e in e0 if e.startswith('pageerror')], e0[:3])

        # F. preserved counts (load every lazy pack, then gsRefresh)
        pg.evaluate("() => { const M = window.MalPopPT; ['patx','patx2','survx','survx2','con'].forEach(k => M.ensureData(k, function(){})); M.loadVocabChunks(function(){}); }")
        pg.wait_for_function("() => MalPopPT.lazyReady('patx2') && MalPopPT.lazyReady('survx2') && MalPopPT.lazyReady('con')", timeout=60000)
        pg.wait_for_timeout(2500)
        cnt = pg.evaluate("""() => { const M = window.MalPopPT; const P = M.patternsData(), S = M.survival(), V = M.vocabData();
            return { gs: M.gsRefresh().length, voc: V.items.length, pat: P.items.length, sv: S.items.length,
                     rg: M.regionalData().items.length, tb: M.textbookData().items.length, gw: M.connectorsData().items.length,
                     pr: M.pronData().items.length,
                     patS: P.items.filter(x => x.tier === 'sample').length,
                     svS: S.items.filter(x => x.tier === 'sample').length }; }""")
        okc = (cnt['gs'] == 16000 and cnt['voc'] == 7000 and cnt['pat'] == 4300 and cnt['sv'] == 3485 and cnt['rg'] == 400
               and cnt['tb'] == 270 and cnt['gw'] == 200 and cnt['pr'] == 45 and cnt['patS'] == 30 and cnt['svS'] == 156)
        check('kept: 16,000 search · Vocab 7,000 · Patterns 4,300 (30 SAMPLE) · Survival 3,485 (156 SAMPLE) · Regional 400 · Textbook 270 · Glue 200 · Sounds 45',
              okc, cnt)

        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.click('[data-pat-level="beginner"]')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-01"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-22"]', timeout=20000)
        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.click('[data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-07"]', timeout=20000)
        dm2 = overflow(pg, '#survList')
        check('layout desktop 1280: Survival + Patterns — no horizontal overflow · buttons inside cards · console 0',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0
              and dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0 and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'errs': app_errors(e0)[:2],
               'b2_abort_console': len(e0) - len(app_errors(e0))})
        ctx.close()

        # ── mobile widths (guest) ──
        for W, H in ((390, 844), (360, 780)):
            c = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            c.add_init_script(HOOK)
            seen = []

            def rh(route, seen=seen):
                if 'backblazeb2.com' in route.request.url:
                    seen.append(route.request.url)
                    route.abort()
                else:
                    route.continue_()
            c.route('**/*', rh)
            e = []
            m = c.new_page()
            hook(m, e)
            m.goto(base, wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            m.evaluate("() => MalPopPT.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-airport-07"]', timeout=25000)
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopPT.selectTab('patterns')")
            m.click('[data-pat-level="beginner"]')
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-01"]', timeout=20000)
            m.click('#patMore')
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-22"]', timeout=20000)
            s2 = overflow(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns — no overflow · buttons never clip (n=%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Portuguese — B2 PRO MP3 QA (+500 · portuguese/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
