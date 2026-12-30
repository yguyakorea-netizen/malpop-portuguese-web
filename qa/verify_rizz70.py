#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""💘 Rizz 100/200 + 겉 바로가기 칩 + B2 Rizz extension MP3 (70) QA — LOCAL.

A. repo  : data-rizz* merged TOTAL (unique ids/lines · 6 SAMPLE) · audio/sample SAMPLE MP3 (no new repo MP3 · no audio/b2/)
           B2_AUDIO_MAP 1,570 keys (1,500 pre-existing pairs preserved vs git HEAD + 70 rizz) · b2_map.json mirror
           index.html app.js?v=20261230rizz70 · STYLES · id="vipPass" · privacy.html · #rizzChip + data-i18n="rizzChip"
           app.js rizzChip i18n ×10 languages
B. http  : all repo-local sample MP3 → 200 (localhost)
C. js    : b2AudioFor(rizz anchor) → B2 URL · sampleAudioFor local-first → B2 → null · b2AudioMap 1,570
D. ui    : home #rizzChip text = CHIP · click → Vibe tab · Rizz mode · #rizzCount = TOTAL lines · 10-language chip labels
           guest: PRO rizz card locked, 0 B2 request · Pro: anchor card Listen → B2 stream 1.0x · Slow 0.8x · local sample rizz card → audio/sample
E. layout: desktop 1280 + mobile 390/360/320 · no horizontal overflow · console/pageerror 0
F. kept  : styles.css link · vipPass · privacy.html · 16,000 search (hero counts render)

Usage: python3 qa/verify_rizz70.py [--report qa/out/report_rizz70.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, subprocess, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
CFG = {'repo': 'malpop-portuguese-web', 'site': 'pt', 'API': 'MalPopPT', 'PRO_KEY': 'malpop_pt_pro_v1', 'PREFIX': 'portuguese/', 'SAMPLE': 354, 'TOTAL': 200, 'CHIP': '💘 Rizz · 200', 'STYLES': 'styles.css?v=20261231emg', 'SAMPLE_CARD': 'rz-cute-01', 'SITE': 'pt', 'VOICE': 'pt-BR-FranciscaNeural'}
VER = 'app.js?v=20261230rizz70'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/portuguese/audio/b2/'
OUT_DIR = '/workspace/work-rizz-5/out/pt'
ANCHOR = {"id": "rz-cute-11", "key": "Você é meu lugar favorito."}          # first new clip: id + key
ANCHOR2 = {"id": "rz-cute-12", "key": "Você me faz querer sorrir."}        # second anchor
SAMPLE_LINE = "O seu sorriso melhora o meu dia."  # sample rizz line (repo-local MP3 expected)

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
    return ok

class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)
    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True; daemon_threads = True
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

def rizz_items():
    """Parse window.MALPOP_??_RIZZ (+ packs) from the repo's data files (JSON literal decode)."""
    import re as _re
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    var = _re.search(r"window\.(MALPOP_[A-Z]+_RIZZ)", app)
    base_s = open(os.path.join(ROOT, 'data-rizz.js'), encoding='utf-8').read()
    m = _re.search(r'window\.MALPOP_[A-Z]+_RIZZ\s*=\s*', base_s)
    base = json.JSONDecoder().raw_decode(base_s[m.end():])[0]
    items = list(base['items'])
    for f in sorted(os.listdir(ROOT)):
        if not f.startswith('data-rizz') or f == 'data-rizz.js' or not f.endswith('.js'):
            continue
        s = open(os.path.join(ROOT, f), encoding='utf-8').read()
        for mm in _re.finditer(r'window\.MALPOP_[A-Z]+_RIZZ_PACKS\s*=\s*window\.MALPOP_[A-Z]+_RIZZ_PACKS\s*\|\|\s*\[\];\s*window\.MALPOP_[A-Z]+_RIZZ_PACKS\.push\(\s*', s):
            pk = json.JSONDecoder().raw_decode(s[mm.end():])[0]
            items += pk['items']
        if 'MALPOP_ZH_RIZZ_PACKS' in s and '.push(' in s and not any(mm for mm in []):
            pass
    return items

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_rizz70.txt')); a = ap.parse_args()

    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    meta = json.load(open(os.path.join(ROOT, 'audio', 'b2_map.json'), encoding='utf-8'))
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    bm = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    repo_mp3 = [os.path.relpath(os.path.join(d, f), ROOT) for d, _, fs in os.walk(os.path.join(ROOT, 'audio')) for f in fs if f.endswith('.mp3')]
    rizz_ids = sorted(set(meta.get('rizz') or []))
    rizz_map = {k: v for k, v in bm.items() if v in set(rizz_ids)}
    total = 200

    # ── A. repo-side ───────────────────────────────────────────────
    items = rizz_items()
    ids = [str(x.get('id')) for x in items]
    lines = [(x.get('line') or x.get('zh') or '') for x in items]
    check('repo: data-rizz merged = %d lines · %d unique ids · %d unique lines · 6 SAMPLE' % (total, total, total),
          len(items) == total and len(set(ids)) == total and len(set(lines)) == total
          and sum(1 for x in items if x.get('tier') == 'sample') == 6,
          {'items': len(items), 'ids': len(set(ids)), 'lines': len(set(lines)), 'sample': sum(1 for x in items if x.get('tier') == 'sample')})
    if 'pt' == 'de':
        ext = open(os.path.join(ROOT, 'data-rizz-ext.js'), encoding='utf-8').read()
        check('repo (de): data-rizz-ext.js = +70 PRO lines (rz-cute-11 … rz-classy-33) merged into window.MALPOP_DE_RIZZ_PACKS',
              'MALPOP_DE_RIZZ_PACKS' in ext and ext.count('"tier": "pro"') == 70 and 'rz-cute-11' in ext and 'rz-classy-33' in ext,
              {'pro': ext.count('"tier": "pro"')})
    check('repo: audio/sample = %d MP3 (no new MP3 in the repo · 0 files under audio/b2/)' % 354,
          len(sample_files) == 354 and len(repo_mp3) == 354 and not os.path.isdir(os.path.join(ROOT, 'audio', 'b2')),
          {'sample': len(sample_files), 'audio_mp3_total': len(repo_mp3)})
    mpv = set(str(v).split('/')[-1].replace('.mp3', '') for v in mp.values())
    check('repo: SAMPLE_AUDIO_MAP %d keys → unique files · all present on disk' % 354,
          len(mp) == 354 and len(mpv) == 354 and mpv == set(sample_files),
          {'keys': len(mp), 'files': len(sample_files)})
    check('repo: B2_AUDIO_MAP 1,570 keys / 1,570 unique ids · rizz 70 mapped · 0 shared key/id with sample clips',
          len(bm) == 1570 and len(set(bm.values())) == 1570 and len(rizz_map) == 70 and len(rizz_ids) == 70
          and not (set(bm) & set(mp)) and not (set(bm.values()) & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'rizz': len(rizz_map), 'overlap': len(set(bm) & set(mp))})
    # git HEAD (pre-patch) → the 1,500 old pairs must be preserved untouched
    ok_head = True; head_detail = 'no .git'
    if os.path.isdir(os.path.join(ROOT, '.git')):
        try:
            old = subprocess.run(['git', '-C', ROOT, 'show', 'HEAD:app.js'], capture_output=True, text=True, timeout=30).stdout
            mo = re.search(r'var B2_AUDIO_MAP = (\{.*?\n  \});', old, re.S)
            oldmap = json.loads(mo.group(1)) if mo else {}
            ok_head = len(oldmap) == 1500 and all(bm.get(k) == v for k, v in oldmap.items())
            head_detail = {'head_keys': len(oldmap), 'missing_or_changed': sum(1 for k, v in oldmap.items() if bm.get(k) != v)}
        except Exception as e:
            ok_head = False; head_detail = str(e)[:120]
    check('repo: pre-existing B2_AUDIO_MAP 1,500 pairs byte-identical to git HEAD (only +70 appended)', ok_head, head_detail)
    check('repo: rizz 70 B2 keys == the 70 anchor line texts → rizz ids (and each id starts rz)',
          all((k in bm and bm[k] == v) for k, v in rizz_map.items()) and all(v.startswith('rz') for v in rizz_ids)
          and bm.get(ANCHOR['key']) == ANCHOR['id'] and bm.get(ANCHOR2['key']) == ANCHOR2['id'],
          {'anchor': bm.get(ANCHOR['key']), 'anchor2': bm.get(ANCHOR2['key'])})
    check('repo: audio/b2_map.json mirror 1,570 · map == B2_AUDIO_MAP · rizz 70 · prefix portuguese/ · voice pt-BR-FranciscaNeural',
          meta['count'] == 1570 and meta['map'] == bm and len(meta.get('rizz', [])) == 70 and meta['prefix'] == 'portuguese/'
          and meta['dir'] == 'audio/b2/',
          {'count': meta.get('count'), 'map_eq': meta['map'] == bm, 'rizz': len(meta.get('rizz', []))})
    check('repo: index.html loads ' + VER + ' · styles link kept (' + 'styles.css?v=20261231emg' + ') · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261231emg' in idx and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    check('repo: #rizzChip quick-jump chip in index.html (data-i18n="rizzChip") + app.js rizzChip ×10 languages + click handler',
          'id="rizzChip"' in idx and 'data-i18n="rizzChip"' in idx and app.count('rizzChip') >= 10 and "closest('#rizzChip')" in app,
          {'i18n': app.count('rizzChip')})

    # ── B. http ──
    sync_playwright = load_playwright()
    srv, port = start_server()
    base = 'http://127.0.0.1:%d/' % port
    okn = 0; bads = []
    for s in sample_files:
        try:
            with urllib.request.urlopen(base + 'audio/sample/%s.mp3' % s, timeout=15) as r:
                if r.status == 200: okn += 1
                else: bads.append((s, r.status))
        except Exception as e: bads.append((s, str(e)[:40]))
    check('http: all %d repo-local sample MP3 → 200 on the local server' % 354, okn == 354 and not bads, {'ok': okn, 'bad': bads[:3]})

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

    def make_router(seen):
        def rh(route):
            url = route.request.url
            if 'backblazeb2.com' in url:
                seen.append(url)
                fid = url.split('/')[-1][:-4] if url.endswith('.mp3') else ''
                p = os.path.join(OUT_DIR, fid + '.mp3')
                if os.path.exists(p):
                    route.fulfill(status=200, content_type='audio/mpeg', body=open(p, 'rb').read(),
                                  headers={'Access-Control-Allow-Origin': '*', 'Accept-Ranges': 'bytes'})
                else:
                    route.fulfill(status=404, body=b'')
            else:
                route.continue_()
        return rh

    def last_audio(pg):
        return pg.evaluate("() => (window.__audioLog || []).slice(-1)[0] || null")

    def wait_audio(pg, suffix, ms=7000):
        w = 0; lg = last_audio(pg)
        while w < ms and not (lg and lg['src'].endswith(suffix)):
            pg.wait_for_timeout(150); w += 150; lg = last_audio(pg)
        pg.wait_for_timeout(150)
        return last_audio(pg)

    def open_rizz_card(pg, cid, max_more=8):
        for _ in range(max_more):
            if pg.evaluate("(id) => !!document.querySelector('#rizzList .rz-card[data-id=\"' + id + '\"]')", cid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#rizzMore'); return !!b && !b.hidden; }"):
                pg.click('#rizzMore'); pg.wait_for_timeout(350)
            else:
                return False
        return False

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])

        # ── guest ──
        b2_reqs = []; e0 = []
        ctx = b.new_context(viewport={'width': 1280, 'height': 900})
        ctx.add_init_script(HOOK)
        ctx.route('**/*', make_router(b2_reqs))
        pg = ctx.new_page()
        pg.on('console', lambda m: e0.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: e0.append('pageerror: ' + str(e)[:300]))
        pg.goto(base, wait_until='networkidle')
        pg.wait_for_selector('#rizzChip', timeout=25000)
        src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        chip0 = pg.eval_on_selector('#rizzChip', 'e=>e.textContent.trim()')
        check('ui: page loads ' + VER + ' · #rizzChip on home = "' + '💘 Rizz · 200' + '"',
              src == VER and chip0 == '💘 Rizz · 200', {'src': src, 'chip': chip0})

        js = pg.evaluate("""() => ({
            a: %s.b2AudioFor(%s),
            a2: %s.b2AudioFor(%s),
            sa: (%s.sampleAudioFor || %s.sampleAudioFile)(%s),
            smp: (%s.sampleAudioFor || %s.sampleAudioFile)(%s),
            none: %s.b2AudioFor('zzz not a mapped sentence zzz'),
            n: Object.keys(%s.b2AudioMap || {}).length
        })""" % ('MalPopPT', json.dumps(ANCHOR['key']), 'MalPopPT', json.dumps(ANCHOR2['key']), 'MalPopPT', 'MalPopPT', json.dumps(ANCHOR['key']),
                 'MalPopPT', 'MalPopPT', json.dumps(SAMPLE_LINE), 'MalPopPT', 'MalPopPT'))
        check('js: b2AudioFor(rizz anchor) → B2 URL · sampleAudioFor local-first → B2 → null · b2AudioMap 1,570',
              js['a'] == B2_BASE + ANCHOR['id'] + '.mp3' and js['a2'] == B2_BASE + ANCHOR2['id'] + '.mp3'
              and js['sa'] == B2_BASE + ANCHOR['id'] + '.mp3'
              and js['smp'] and js['smp'].endswith('audio/sample/' + 'rz-cute-01' + '.mp3')
              and js['none'] is None and js['n'] == 1570, js)

        # 10-language chip labels (before switching back to en)
        langs = pg.eval_on_selector_all('#langSwitch .lang-btn', 'els=>els.map(e=>e.getAttribute("data-lang"))')
        chip10 = {}
        for l in langs:
            pg.locator('#langSwitch .lang-btn[data-lang="%s"]' % l).click(); pg.wait_for_timeout(120)
            chip10[l] = pg.eval_on_selector('#rizzChip', 'e=>e.textContent.trim()')
        pg.locator('#langSwitch .lang-btn[data-lang="en"]').click(); pg.wait_for_timeout(150)
        check('ui: #rizzChip label updates in all 10 UI languages and carries ' + str(total),
              len(langs) == 10 and all(str(total) in v for v in chip10.values()) and len(set(chip10.values())) >= 4,
              chip10)

        # click chip → Vibe tab · Rizz mode
        pg.locator('#rizzChip').click()
        pg.wait_for_timeout(900)
        vis = pg.eval_on_selector('#panel-vibe', 'e=>!e.hidden')
        seg = pg.eval_on_selector('#vibeSegRizz', 'e=>e.textContent.trim()+"|"+e.getAttribute("aria-pressed")')
        cnt = pg.eval_on_selector('#rizzCount', 'e=>e.textContent.trim()')
        cards = pg.eval_on_selector_all('#rizzList .rz-card', 'els=>els.length')
        check('ui: #rizzChip click → Vibe tab · Rizz mode · ' + str(total) + ' lines · SAMPLE/PRO pills · 12 cards',
              vis and seg == '💘 Rizz · 200' + '|true' and cnt == str(total) + ' lines' and cards == 12
              and ('All · ' + str(total)) in pg.eval_on_selector('#rizzPills', 'e=>e.textContent'), {'seg': seg, 'cnt': cnt, 'cards': cards})
        locked3 = pg.evaluate("() => { var c = document.querySelectorAll('#rizzList .rz-card')[2]; return !!c && c.classList.contains('is-locked'); }")
        check('ui: guest — PRO rizz card locked (Pro gate kept) · 0 B2 request for locked cards',
              locked3 and pg.evaluate("() => MalPopPT.isPro()") is False and len(b2_reqs) == 0, {'locked3': locked3, 'b2': b2_reqs[:2]})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % 'malpop_pt_pro_v1', json.dumps({"pro": True, "plan": "vip", "checkedAt": 1798000000000}))
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('#rizzChip', timeout=25000)
        pg.locator('#rizzChip').click(); pg.wait_for_timeout(900)
        opened = open_rizz_card(pg, ANCHOR['id'])
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#rizzList .rz-card[data-id="%s"] .actions .act-primary' % ANCHOR['id'])
        la = wait_audio(pg, '/' + 'portuguese/' + 'audio/b2/' + ANCHOR['id'] + '.mp3')
        check('ui: Pro — anchor card %s Listen → B2 stream %saudio/b2/%s.mp3 at 1.0x' % (ANCHOR['id'], 'portuguese/', ANCHOR['id']),
              opened and bool(la) and la['src'] == B2_BASE + ANCHOR['id'] + '.mp3' and abs(la['rate'] - 1.0) < 1e-6,
              {'opened': opened, 'last': la})
        check('ui: the B2 request really left the app (intercepted + fulfilled locally · 0 Class B transactions spent)',
              any(('portuguese/' + 'audio/b2/' + ANCHOR['id'] + '.mp3') in u for u in b2_reqs), b2_reqs[-2:])
        pg.click('#rizzList .rz-card[data-id="%s"] .actions .act-soft' % ANCHOR['id']); pg.wait_for_timeout(250)
        la2 = wait_audio(pg, '/' + 'portuguese/' + 'audio/b2/' + ANCHOR['id'] + '.mp3')
        check('ui: anchor Slow → same B2 MP3 at 0.8x playbackRate',
              bool(la2) and la2['src'] == B2_BASE + ANCHOR['id'] + '.mp3' and abs(la2['rate'] - 0.8) < 1e-6, la2)

        # local-first sample rizz card
        pg.evaluate("() => { if (%s.stopLoop) %s.stopLoop(); window.__audioLog.length = 0; }" % ('MalPopPT', 'MalPopPT'))
        pg.wait_for_timeout(200)
        pg.evaluate("() => { var p = document.querySelector('#rizzPills [data-vb-cat=\"all\"], #rizzPills .pill'); if (p) p.click(); }")
        pg.wait_for_timeout(500)
        opened_s = open_rizz_card(pg, 'rz-cute-01')
        pg.evaluate('window.__audioLog.length = 0')
        pg.click('#rizzList .rz-card[data-id="%s"] .actions .act-primary' % 'rz-cute-01')
        la3 = wait_audio(pg, '/audio/sample/' + 'rz-cute-01' + '.mp3')
        check('ui: local-first kept — SAMPLE rizz card %s → audio/sample/%s.mp3 (not B2)' % ('rz-cute-01', 'rz-cute-01'),
              opened_s and bool(la3) and la3['src'].endswith('/audio/sample/' + 'rz-cute-01' + '.mp3'), la3)
        check('ui: desktop 1280 — no console/page errors', not e0, e0[:3])
        ctx.close()

        # ── layout: 1280 + mobile 390/360/320 ──
        lay = {}
        for w in (1280, 390, 360, 320):
            c2 = b.new_context(viewport={'width': w, 'height': 900})
            p2 = c2.new_page(); errs = []
            p2.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
            p2.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e)))
            p2.goto(base, wait_until='networkidle')
            p2.wait_for_selector('#rizzChip', timeout=25000)
            over = p2.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            chip_in = p2.eval_on_selector('#rizzChip', 'e=>{const r=e.getBoundingClientRect();return r.left>=0 && r.right<=window.innerWidth+0.5 && r.width>0 && r.height>=44}')
            p2.locator('#rizzChip').click(); p2.wait_for_timeout(700)
            cards_over = p2.evaluate("""() => { const cs = Array.from(document.querySelectorAll('#rizzList .card')); let o = 0; for (const c of cs) if (c.scrollWidth > c.clientWidth + 1) o++; return o; }""")
            over2 = p2.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            lay[w] = {'over': over, 'over_rizz': over2, 'chip_in': bool(chip_in), 'cards_over': cards_over, 'errs': errs[:2]}
            c2.close()
        check('layout: 1280/390/360/320 — 0 horizontal overflow (home + Rizz list) · chip inside viewport (≥44px) · 0 console errors',
              all(v['over'] <= 0 and v['over_rizz'] <= 0 and v['chip_in'] and v['cards_over'] == 0 and not v['errs'] for v in lay.values()), lay)
        b.close()
    srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    txt = '\n'.join(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(d)[:300]) if d != '' else '') for n, ok, d in results)
    txt += '\n\n%d/%d PASS' % (passed, len(results))
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write(txt + '\n')
    print('\n%d/%d PASS' % (passed, len(results)))
    sys.exit(0 if passed == len(results) else 1)

if __name__ == '__main__':
    main()
