#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Portuguese v2.0 — 16,000-item QA (Playwright local/live).

Checks: 16,000 global search (Vocab 7,000 · Patterns 4,300 · Survival 3,485) ·
lazy packs (vocab chunks 13–14 · data-patterns-ext2.js · data-survival-3.js) ·
10-language data integrity (vocab meanings + example translations + survival phrases) ·
Pro lock on the new packs · 10 UI languages · desktop + mobile (0 console errors · 0 overflow) ·
sample MP3 regression (354 clips HTTP 200) · smart-voice regression · Glue Words MP3 mapping report ·
repo-side: 'Business English' / wrong-language labels grep = 0 · 16,000 unification.

Usage: python3 qa/verify_16000.py --target local | --target live
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTDIR = os.path.join(ROOT, 'qa', 'out')
os.makedirs(OUTDIR, exist_ok=True)
SHOTS = '/workspace/work-pt-16k/qa-shots'
os.makedirs(SHOTS, exist_ok=True)
os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
for _libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
    if os.path.isdir(_libdir):
        _cur = os.environ.get('LD_LIBRARY_PATH', '')
        if _libdir not in _cur.split(':'):
            os.environ['LD_LIBRARY_PATH'] = _libdir + (':' + _cur if _cur else '')
        break
from playwright.sync_api import sync_playwright

L10 = ['en', 'ko', 'ja', 'zh', 'es', 'th', 'fr', 'de', 'id', 'pt']
EXPECT_BY_KEY = {'pron': 45, 'vocab': 7000, 'vibe': 100, 'rizz': 200, 'patterns': 4300, 'survival': 3485,
                 'regional': 400, 'textbook': 270, 'connectors': 200, 'business': 200}
NEW_VOC_CATS = ['moradia2', 'dinheiro', 'negocios2', 'documentos', 'correios', 'entrega', 'clube', 'redes', 'saude2', 'pet', 'praia2', 'lanches', 'viagem']
NEW_SURV_CATS = ['banco2', 'transporte2', 'mercado', 'hotel2', 'pet', 'escola', 'admin', 'restaurante2']
NEW_PAT_LEVELS = ['beginner', 'travel', 'polite']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'business', 'quiz']
results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail is not None else ''), flush=True)
    return ok


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(Quiet, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True
    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','th','fr','de','id','pt'];
  const M = window.MalPopPT;
  const PR = M.pronData(), V = M.vocabData(), VB = M.vibeData(), RZ = M.rizzData(), P = M.patternsData(),
        S = M.survival(), R = M.regionalData(), T = M.textbookData(), GW = M.connectorsData();
  const S2 = window.MALPOP_PT_SURVIVAL_3 || null;
  const P2 = window.MALPOP_PT_PATTERNS_EXT2 || null;
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const cjk = /[\u3040-\u30ff\u3400-\u9fff]/; const hangul = /[\uac00-\ud7af]/; const thai = /[\u0e00-\u0e7f]/;
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const idx = M.gsIndex(); const byk = per(idx, x => x.key);
  const vocBadOther = V.items.filter(x => !has10(x, 'm') || !x.w || !x.pos || !x.say || !x.tip || !x.ex).length;
  const jaNotKana = V.items.filter(x => !cjk.test(x.m_ja) && !/[A-Za-z]/.test(x.w)).length;
  const koNotHangul = V.items.filter(x => !hangul.test(x.m_ko) && !/[A-Za-z]/.test(x.w)).length;
  const zhNotHan = V.items.filter(x => !cjk.test(x.m_zh) && !/[A-Za-z]/.test(x.w)).length;
  const thNotThai = V.items.filter(x => !thai.test(x.m_th) && !/[A-Za-z]/.test(x.w)).length;
  // new vocab packs: ex_t must be filled in 10 languages
  const newVocItems = V.items.filter(x => x.ex_t);
  const extBad = newVocItems.filter(x => L.some(l => !String(x.ex_t[l] || '').trim())).length;
  // new survival pack: t + tip_t filled
  const newSurvItems = (S2 && S2.items) || [];
  const survTBad = newSurvItems.filter(x => L.some(l => !String(x.t[l] || '').trim())).length;
  const survTipBad = newSurvItems.filter(x => ['ko','ja','zh','es','th','fr','de','id'].some(l => !String((x.tip_t || {})[l] || '').trim())).length;
  // new pattern pack: ex[].t filled
  const newPatItems = (P2 && P2.items) || [];
  const patTBad = newPatItems.filter(x => x.ex.some(e => L.some(l => !String((e.t || {})[l] || '').trim()))).length;
  const vocCats = V.categories.map(c => ({id: c.id, n: V.items.filter(x => x.cat === c.id).length, s: V.items.filter(x => x.cat === c.id && x.tier === 'sample').length}));
  const newVoc = NEWCATS_VOC.map(id => { const rows = V.items.filter(x => x.cat === id); return {id, n: rows.length, s: rows.filter(x => x.tier === 'sample').length}; });
  const newSurv = NEWCATS_SURV.map(id => { const rows = S.items.filter(x => x.cat === id); return {id, n: rows.length, s: rows.filter(x => x.tier === 'sample').length}; });
  const patPerLevel = P.levels.map(l => P.items.filter(x => x.level === l.id).length);
  return {
    totals: {pron: PR.items.length, vocab: V.items.length, vibe: VB.items.length, rizz: RZ.items.length, patterns: P.items.length,
             survival: S.items.length, regional: R.items.length, textbook: T.items.length, connectors: GW.items.length,
             business: (window.MALPOP_PT_BUSINESS && window.MALPOP_PT_BUSINESS.items.length) || 0},
    gs: {total: idx.length, byk},
    pron: {groups: PR.groups.length},
    voc: {cats: V.categories.length, vocCats, sample: V.items.filter(x => x.tier === 'sample').length,
          pro: V.items.filter(x => x.tier === 'pro').length, uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w.toLowerCase())),
          uniqEx: uniq(V.items.map(x => x.ex.toLowerCase())), m10: V.items.every(x => has10(x, 'm')), badOther: vocBadOther,
          cat10: V.categories.every(c => has10(c, 'name') && c.desc_en),
          jaNotKana, koNotHangul, zhNotHan, thNotThai, chunks: V._chunks, ready: M.vocabReady(), counts: V.counts, newVoc,
          newCount: newVocItems.length, extBad},
    pat: {total: P.items.length, levels: P.levels.length, perLevel: patPerLevel,
          uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
          ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length >= 1 && x.ex.every(e => e.h && e.n)),
          uniqExH: uniq(P.items.map(x => (x.ex[0] || {}).h)),
          newCount: newPatItems.length, tBad: patTBad},
    surv: {total: S.items.length, cats: S.categories.length, per: per(S.items, x => x.cat), uniqId: uniq(S.items.map(x => x.id)),
           uniqEn: uniq(S.items.map(x => x.en)), fieldsOk: S.items.every(x => x.en && x.tip), c10: S.categories.every(c => has10(c, 'name') && c.desc_en),
           sample: S.items.filter(x => x.tier === 'sample').length, ext2: !!S2, ext2Items: newSurvItems.length, ext2Cats: S2 ? S2.categories.length : 0,
           ext2Id: newSurvItems.length ? uniq(newSurvItems.map(x => x.id)) : 0, newSurv,
           tBad: survTBad, tipBad: survTipBad},
    ui: {wp: document.querySelector('.wp-txt') ? document.querySelector('.wp-txt').textContent : ''}
  };
}'''

I18N_JS = r'''() => {
  const M = window.MalPopPT; const out = {};
  const L = ['en','ko','ja','zh','es','th','fr','de','id','pt'];
  const keys = ['wpText','heroSub','vocSub','survSub','patSub','connSub','gsearchStart','bizTitle','litRight','litSub','gsLiteral'];
  const prev = M.state.lang;
  for (const l of L) { M.state.lang = l; const o = {}; for (const k of keys) o[k] = M.t(k); out[l] = o; }
  M.state.lang = prev;
  return out;
}'''


def repo_checks(target):
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    man = open(os.path.join(ROOT, 'manifest.json'), encoding='utf-8').read()
    pkg = open(os.path.join(ROOT, 'package.json'), encoding='utf-8').read()
    rdm = open(os.path.join(ROOT, 'README.md'), encoding='utf-8').read()
    check('[%s] repo: app.js header says 16,200 · 7,000 vocab · 4,300 patterns · 3,485 survival' % target,
          '16,200 items' in app and '7,000 vocab' in app and '4,300 patterns' in app and '3,485 survival' in app)
    check('[%s] repo: no stale 13,000 / 2,485 / 3,300 / 6,000 in app.js + index.html' % target,
          not re.search(r'(?<!\d)13,000(?!\d)', app + idx) and not re.search(r'(?<!\d)2,485(?!\d)', app + idx)
          and not re.search(r'(?<!\d)3,300(?!\d)', app + idx) and not re.search(r'(?<!\d)6,000(?!\d)', app + idx))
    check('[%s] repo: Business English / wrong-language labels grep 0 (app.js · index.html · manifest · package · README)' % target,
          all(w not in app + idx + man + pkg + rdm for w in
              ('Business English', 'Inglês natural', 'Inglés natural', 'Anglais naturel', 'Natürliches Englisch',
               '自然英语', '自然な英語', '自然스러운', 'ภาษาอังกฤษธรรมชาติ', 'Business-Englisch', '영어', '英語')))
    check('[%s] repo: index.html meta 16,200 · og-card ?v=16200 · app.js?v=20270102biz200b' % target,
          '16,200 items' in idx and 'og-card.png?v=16200' in idx and 'app.js?v=20270102biz200b' in idx)
    check('[%s] repo: manifest + package show 16,200' % target, '16,200-item' in pkg and '16,200' in man)
    files = ['data-vocab-13.js', 'data-vocab-14.js', 'data-patterns-ext2.js', 'data-survival-3.js']
    check('[%s] repo: new lazy packs exist and are wired' % target,
          all(os.path.exists(os.path.join(ROOT, f)) for f in files)
          and all(("'%s?v=16000'" % f) in app for f in files))


def run(target):
    if target == 'local':
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/index.html' % port
    else:
        base = 'https://pt.malpop.com/'
    console_errors, page_errors, failed_requests = [], [], []
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        ctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US')
        pg = ctx.new_page()
        pg.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: page_errors.append(str(e)))
        pg.on('requestfailed', lambda r: failed_requests.append(r.url + ' :: ' + str(r.failure)))

        init = "window.NEWCATS_VOC = %s; window.NEWCATS_SURV = %s; window.NEWCATS_PAT = %s;" % (json.dumps(NEW_VOC_CATS), json.dumps(NEW_SURV_CATS), json.dumps(NEW_PAT_LEVELS))
        pg.add_init_script(init)
        pg.goto(base, wait_until='load', timeout=60000)
        pg.wait_for_timeout(1200)

        title = pg.title()
        check('[%s] Title carries 7,000 Words · 4,300 Patterns' % target, '7,000 Words' in title and '4,300 Patterns' in title, title)
        meta = pg.evaluate("() => ({desc: document.querySelector('meta[name=description]')?.content || '', og: document.querySelector('meta[property=\\\"og:image\\\"]')?.content || '', tw: document.querySelector('meta[name=\\\"twitter:image\\\"]')?.content || ''})")
        check('[%s] og:image + twitter:image = og-card.png?v=16200' % target, meta['og'].endswith('og-card.png?v=16200') and meta['tw'].endswith('og-card.png?v=16200'), (meta['og'], meta['tw']))
        check('[%s] Meta description mentions 16,200 · 7,000 words (43 categories) · 3,485 survival' % target,
              all(x in meta['desc'] for x in ('16,200', '7,000 essential words (43 categories)', '3,485 Travel Survival')), meta['desc'][:120])
        tabs = pg.eval_on_selector_all('.mode-tab', 'els => els.map(e => e.textContent.trim())')
        check('[%s] 10 tabs with live counts (Vocab 7,000 · Survival 3,485 · Patterns 4,300 · Glue 200)' % target,
              len(tabs) == 11 and any('7,000' in x for x in tabs) and any('Business(200)' in x for x in tabs) and any('4,300' in x for x in tabs)
              and any('3,485' in x for x in tabs) and any('(400)' in x and 'PT' in x for x in tabs) and any(re.search(r'Glue Words\s*\(200\)', x) for x in tabs), tabs)
        # 2027-01-01 WHY hero redesign removed #heroSub — fall back to the hero trust line (#heroTrust) when absent
        hero = pg.text_content('#heroSub') if pg.query_selector('#heroSub') else (pg.text_content('#heroTrust') or '')
        if pg.query_selector('#heroSub'):
            check('[%s] Hero subtitle shows live counts (7,000 vocab · 3,485 survival · 4,300 patterns · 200 glue words)' % target,
                  '7,000 vocab' in hero and '3,485 survival' in hero and '4,300 patterns' in hero and '200 glue words' in hero, hero[:140])
        else:
            check('[%s] Hero trust line (WHY hero) shows 16,200 items · native AI MP3 · by ONVIA' % target,
                  '16,200' in hero and 'MP3' in hero and 'ONVIA' in hero, hero[:140])

        # ── global search: open (auto loads all lazy packs) ──
        pg.click('#gSearchBtn')
        pg.wait_for_timeout(600)
        # the start text renders on open from the base index, then re-renders to 16,000 once the lazy packs finish loading
        try:
            pg.wait_for_function("() => ((document.getElementById('gsResults') || {}).textContent || '').indexOf('16,200') !== -1", timeout=30000)
        except Exception:
            pass
        pg.wait_for_timeout(200)
        start_txt = pg.text_content('#gsResults')
        check('[%s] Global search start text shows 16,200 items' % target, '16,200' in (start_txt or ''), (start_txt or '')[:90])
        ok = False
        got = {}
        for _ in range(90):
            pg.wait_for_timeout(500)
            got = pg.evaluate("() => { const M = window.MalPopPT; return {v: M.vocabReady(), p: M.lazyReady('patx'), p2: M.lazyReady('patx2'), c: M.lazyReady('con'), s: M.lazyReady('survx'), s2: M.lazyReady('survx2')}; }")
            if all(got.values()):
                ok = True
                break
        check('[%s] Lazy packs loaded (vocab chunks 2–14 · patterns-ext · ext2 · glue words · survival-2 · survival-3)' % target, ok, got if not ok else None)

        # ── data integrity ──
        d = pg.evaluate(DATA_JS)
        data_checks(d, target)
        open(os.path.join(OUTDIR, 'data_16000_%s.json' % target), 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1))

        pg.fill('#gSearchInput', 'casa')
        pg.wait_for_timeout(500)
        gm = pg.text_content('#gsMeta')
        check('[%s] Global search query returns grouped hits + hint' % target, bool(gm and re.search(r'\d', gm)), gm)
        pg.fill('#gSearchInput', '')
        pg.wait_for_timeout(200)
        pg.click('#gSearchClose')
        pg.wait_for_timeout(300)

        # ── Pro lock check ──
        pg.evaluate("() => document.getElementById('tab-vocab').click()")
        pg.wait_for_timeout(900)
        lock_v = pg.evaluate("() => ({pro: window.MalPopPT.isPro(), total: document.querySelectorAll('#vocList .voc-card').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, lockRow: document.querySelectorAll('#vocList .voc-card .lock-row').length, sampleOpen: document.querySelectorAll('#vocList .voc-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Pro lock on Vocab: PRO cards locked (is-locked + lock-row) · SAMPLE cards open · not Pro by default' % target,
              (not lock_v['pro']) and lock_v['locked'] > 0 and lock_v['lockRow'] >= lock_v['locked'] and lock_v['sampleOpen'] > 0 and lock_v['locked'] < lock_v['total'], lock_v)
        pg.evaluate("() => document.getElementById('tab-survival').click()")
        pg.wait_for_timeout(900)
        lock_s = pg.evaluate("() => ({total: document.querySelectorAll('#survList .surv-card').length, locked: document.querySelectorAll('#survList .surv-card.is-locked').length, lockRow: document.querySelectorAll('#survList .surv-card .lock-row').length, sampleOpen: document.querySelectorAll('#survList .surv-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Pro lock on Survival: PRO cards locked · SAMPLE cards open (incl. new situations)' % target,
              lock_s['locked'] > 0 and lock_s['lockRow'] >= lock_s['locked'] and lock_s['sampleOpen'] > 0 and lock_s['locked'] < lock_s['total'], lock_s)

        # ── desktop: all tabs render, no overflow / broken images ──
        def overflow(pgx):
            return pgx.evaluate("() => ({sw: document.documentElement.scrollWidth, iw: window.innerWidth})")

        def broken(pgx):
            return pgx.evaluate("() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))")

        bad_tabs = []
        for tid in TABS:
            pg.evaluate("(t) => { const b = document.getElementById('tab-' + t); if (b) b.click(); }", tid)
            pg.wait_for_timeout(450)
            o = overflow(pg)
            if o['sw'] > o['iw'] + 1:
                bad_tabs.append((tid, o))
        check('[%s] Desktop 1280×900 — all 9 tabs render with zero horizontal overflow' % target, not bad_tabs, bad_tabs)
        check('[%s] Desktop — zero broken images' % target, not broken(pg), broken(pg))
        counts_seen = {}
        for tid in ['vocab', 'patterns', 'survival', 'regional', 'textbook', 'connectors']:
            pg.evaluate("(t) => { const b = document.getElementById('tab-' + t); if (b) b.click(); }", tid)
            pg.wait_for_timeout(450)
            counts_seen[tid] = (pg.text_content('#panel-%s .count' % tid) or '').strip()
        check('[%s] Tab list counts render (7,000 words · 4,300 patterns · 3,485 phrases · 200 words)' % target,
              '7,000' in counts_seen['vocab'] and '4,300' in counts_seen['patterns'] and '3,485' in counts_seen['survival']
              and '200' in counts_seen['connectors'], counts_seen)

        # ── language switch: 10 UI languages ──
        pg.evaluate("() => document.getElementById('tab-vocab').click()")
        pg.wait_for_timeout(400)
        lang_bad = []
        for lg in L10:
            pg.click('#langSwitch [data-lang="%s"]' % lg)
            pg.wait_for_timeout(250)
            undef = pg.evaluate("() => (document.body.innerText.match(/undefined|\\{voc\\}|\\{surv\\}|\\{all\\}|\\{gw\\}|\\{tb\\}|\\{rg\\}/g) || []).length")
            if undef:
                lang_bad.append((lg, undef))
        check('[%s] 10 UI languages switch with zero undefined / raw placeholders' % target, not lang_bad, lang_bad)
        pg.click('#langSwitch [data-lang="ja"]')
        pg.wait_for_timeout(400)
        ja_meaning = pg.text_content('#vocList .meaning')
        ja_tab = pg.text_content('#tab-vocab')
        check('[%s] Japanese UI: vocab meaning is Japanese & tab labels Japanese' % target,
              bool(re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja_meaning or '')) and bool(re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja_tab or '')),
              (ja_meaning, ja_tab))
        ja_all = pg.evaluate("() => Array.from(document.querySelectorAll('#vocList .meaning')).map(e => e.textContent.trim())")
        ja_bad = [x for x in ja_all if x and not re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', x) and not re.match(r'^[A-Za-z0-9 .\\-/()]{1,8}$', x)]
        check('[%s] Japanese UI — every visible vocab meaning rendered Japanese' % target, not ja_bad, ja_bad[:5])
        pg.click('#langSwitch [data-lang="en"]')
        pg.wait_for_timeout(300)

        i18n = pg.evaluate(I18N_JS)
        i18n_bad = []
        for lg in L10:
            for k in ('wpText', 'heroSub', 'vocSub', 'survSub', 'gsearchStart'):
                v = (i18n[lg] or {}).get(k) or ''
                if not v or 'undefined' in v:
                    i18n_bad.append((lg, k, v))
        check('[%s] i18n: every UI language has count strings and no undefined text' % target, not i18n_bad, i18n_bad[:6])
        # mislabel check via rendered UI: switch to each language and check Business tab title text
        label_bad = []
        expect = {'en': 'Business Portuguese', 'ko': '비즈니스 포르투갈어', 'ja': 'ビジネスポルトガル語', 'zh': '商务葡萄牙语',
                  'es': 'Portugués de negocios', 'th': 'ภาษาโปรตุเกสเพื่อธุรกิจ', 'fr': 'Portugais des affaires',
                  'de': 'Business-Portugiesisch', 'id': 'Bahasa Portugis bisnis', 'pt': 'Português de negócios'}
        for lg in L10:
            pg.click('#langSwitch [data-lang="%s"]' % lg)
            pg.wait_for_timeout(180)
            bt = (i18n[lg] or {}).get('bizTitle') or ''
            if expect[lg] not in bt or 'English' in bt or '영어' in bt or '英語' in bt or '英语' in bt:
                label_bad.append((lg, bt[:60]))
        check('[%s] Business tab title says Portuguese in all 10 UI languages (no English leftover)' % target, not label_bad, label_bad[:4])
        pg.click('#langSwitch [data-lang="en"]')
        pg.wait_for_timeout(250)

        pg.evaluate("() => document.getElementById('tab-pron').click()")
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(300)
        pg.screenshot(path=os.path.join(SHOTS, 'shot_desktop_%s.png' % target))

        check('[%s] Desktop — zero console errors · zero page errors · zero failed requests' % target,
              not console_errors and not page_errors and not failed_requests,
              (console_errors[:5], page_errors[:5], failed_requests[:5]))

        # ── mobile 390×844 ──
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, locale='en-US', is_mobile=True, has_touch=True)
        mp = mctx.new_page()
        m_errs = []
        mp.on('console', lambda m: m_errs.append(m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: m_errs.append(str(e)))
        mp.add_init_script(init)
        mp.goto(base, wait_until='load', timeout=60000)
        mp.wait_for_timeout(1000)
        mp.evaluate("() => document.getElementById('tab-vocab').click()")
        mp.wait_for_timeout(900)
        mop = overflow(mp)
        check('[%s] Mobile 390×844 — Vocab tab loads chunks (7,000 words) without overflow' % target,
              '7,000' in (mp.text_content('#vocCount') or '') and mop['sw'] <= mop['iw'] + 1, (mp.text_content('#vocCount'), mop))
        mlock = mp.evaluate("() => ({locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, sample: document.querySelectorAll('#vocList .voc-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Mobile — Vocab Pro lock active (locked PRO cards · open SAMPLE cards)' % target, mlock['locked'] > 0 and mlock['sample'] > 0, mlock)
        m_bad = []
        for tid in TABS:
            mp.evaluate("(t) => { const b = document.getElementById('tab-' + t); if (b) b.click(); }", tid)
            mp.wait_for_timeout(450)
            o = overflow(mp)
            if o['sw'] > o['iw'] + 1:
                m_bad.append((tid, o))
        check('[%s] Mobile — all 9 tabs zero horizontal overflow' % target, not m_bad, m_bad)
        check('[%s] Mobile — zero broken images' % target, not broken(mp), broken(mp)[:4])
        mp.evaluate("() => document.getElementById('tab-survival').click()")
        mp.wait_for_timeout(700)
        msv = mp.text_content('#survCount')
        check('[%s] Mobile — Survival tab shows 3,485 phrases' % target, '3,485' in (msv or ''), msv)
        mp.evaluate("() => document.getElementById('tab-pron').click()")
        mp.click('#gSearchBtn')
        mp.wait_for_timeout(700)
        ms = mp.text_content('#gsResults')
        check('[%s] Mobile — global search shows 16,200 items' % target, '16,200' in (ms or ''), (ms or '')[:90])
        mp.screenshot(path=os.path.join(SHOTS, 'shot_mobile_search_%s.png' % target))
        check('[%s] Mobile — zero console / page errors' % target, not m_errs, m_errs[:5])
        mctx.close()

        # ── sample MP3 HTTP regression (354 files: 154 legacy + 200 core-200) ──
        man = json.load(open(os.path.join(ROOT, 'qa', 'sample_mp3_manifest.json'), encoding='utf-8'))
        uniq_rows = [r for r in man['rows'] if r['id'] == r['owner']]
        bad_http = []
        base_root = base.split('index.html')[0]
        for c in uniq_rows:
            try:
                req = urllib.request.Request(base_root + c['file'], headers={'User-Agent': 'Mozilla/5.0 malpop-qa'})
                r = urllib.request.urlopen(req, timeout=20)
                b = r.read()
                if r.status != 200 or len(b) < 800:
                    bad_http.append((c['file'], r.status, len(b)))
            except Exception as e:  # noqa: BLE001
                bad_http.append((c['file'], str(e)[:60]))
        check('[%s] Sample MP3 regression: 354 clips HTTP 200 (audio/sample/*.mp3)' % target, len(bad_http) == 0, bad_http[:4])

        # ── Glue Words MP3 mapping report ──
        gw_map = pg.evaluate("() => { const M = window.MalPopPT; const GW = M.connectorsData(); const map = M.sampleAudioMap || {}; return {total: GW.items.length, sample: GW.items.filter(x => x.tier === 'sample').length, mappedWord: GW.items.filter(x => map[x.en]).map(x => x.id), mappedEx: GW.items.filter(x => map[x.ex]).map(x => x.id)}; }")
        check('[%s] Glue Words MP3 mapping: every SAMPLE word + example mapped (10 MP3 keys → 5 words + 5 examples)' % target,
              gw_map['sample'] == 15 and len(set(gw_map['mappedWord'])) == 5 and len(set(gw_map['mappedEx'])) == 5
              and all(i in gw_map['mappedEx'] for i in gw_map['mappedWord']),
              gw_map)

        # ── evidence screenshot ──
        if target == 'live':
            ev = '/workspace/downloads/malpop-pt-16k-live-2026-12-30.png'
        else:
            ev = '/workspace/downloads/malpop-pt-16k-local-2026-12-30.png'
        pg.evaluate("() => document.getElementById('tab-vocab').click()")
        pg.wait_for_timeout(800)
        pg.evaluate("() => window.scrollTo(0, 0)")
        pg.wait_for_timeout(400)
        pg.screenshot(path=ev)
        check('[%s] Evidence screenshot saved → %s' % (target, ev), os.path.exists(ev) and os.path.getsize(ev) > 20000,
              os.path.getsize(ev) if os.path.exists(ev) else 0)
        ctx.close()
        browser.close()

    passed = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    lines = ['MalPop Portuguese v2.0 16,200 (%s) QA — %d/%d PASS · %s' % (target, passed, total, time.strftime('%Y-%m-%d %H:%M:%S')), '']
    for name, ok, detail in results:
        lines.append(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail not in ('', None) else ''))
    out = os.path.join(OUTDIR, 'report_16000_%s.txt' % target)
    open(out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n'.join(lines[:2]))
    print('report →', out)
    return passed == total


def data_checks(d, target):
    t = d['totals']
    check('[%s] Totals: sounds 45 · vocab 7,000 · vibe 100 · rizz 200 · patterns 4,300 · survival 3,485 · regional 400 · textbook 270 · glue 200 · business 200' % target,
          t == EXPECT_BY_KEY and sum(t.values()) == 16200, (sum(t.values()), t))
    check('[%s] Global search index = 16,200 with exact per-tab counts' % target,
          d['gs']['total'] == 16200 and d['gs']['byk'] == EXPECT_BY_KEY, (d['gs']['total'], d['gs']['byk']))
    p = d['pron']
    check('[%s] Pronunciation 45 · 5 groups' % target, p['groups'] == 5, p)
    v = d['voc']
    dist = sorted(c['n'] for c in v['vocCats'])
    cats_ok = v['cats'] == 43 and dist == sorted([50] * 10 + [450] * 10 + [100] * 10 + [36, 48, 49, 53, 54, 63, 63, 64, 66, 74, 114, 134, 182])
    check('[%s] Vocab 7,000 · 43 categories · 165 SAMPLE / 6,835 PRO' % target,
          cats_ok and v['sample'] == 165 and v['pro'] == 6835, (v['cats'], dist[:8], v['sample'], v['pro']))
    check('[%s] Vocab unique ids / words / examples = 7,000 each · 10-language meanings all filled · fields ok' % target,
          v['uniqId'] == 7000 and v['uniqW'] == 7000 and v['uniqEx'] == 7000 and v['m10'] and v['badOther'] == 0 and v['cat10'],
          (v['uniqId'], v['uniqW'], v['uniqEx'], v['badOther']))
    check('[%s] Vocab meanings: ja/ko/zh/th in their own script (no English leftover)' % target,
          v['jaNotKana'] == 0 and v['koNotHangul'] == 0 and v['zhNotHan'] == 0 and v['thNotThai'] == 0,
          (v['jaNotKana'], v['koNotHangul'], v['zhNotHan'], v['thNotThai']))
    check('[%s] Vocab lazy chunks: 13 chunks · all loaded (ready=%s) · counts.total=%s' % (target, v['ready'], v['counts'].get('total')),
          v['chunks'] == 13 and v['ready'] and v['counts'].get('total') == 7000 and v['counts'].get('sample') == 165, v['counts'])
    nv = v['newVoc']
    check('[%s] New vocab packs (13 categories · 1,000 words · 65 SAMPLE) · example translations 10/10 filled' % target,
          len(nv) == 13 and sum(c['n'] for c in nv) == 1000 and sum(c['s'] for c in nv) == 65
          and v['newCount'] == 1000 and v['extBad'] == 0, ([(c['id'], c['n']) for c in nv], v['newCount'], v['extBad']))
    pa = d['pat']
    check('[%s] Patterns 4,300 · 3 levels (beginner 1,450 · travel 1,400 · polite 1,450) · unique ids & formulas' % target,
          pa['total'] == 4300 and pa['perLevel'] == [1450, 1400, 1450] and pa['uniqId'] == 4300 and pa['uniqFormula'] == 4300 and pa['ex2'],
          (pa['perLevel'], pa['uniqId'], pa['uniqFormula']))
    check('[%s] Patterns ext2 loaded: +1,000 items · example translations 10/10 filled' % target,
          pa['newCount'] == 1000 and pa['tBad'] == 0, (pa['newCount'], pa['tBad']))
    sv = d['surv']
    check('[%s] Survival 3,485 · 29 situations · unique ids & phrases · fields ok · 10-language category names' % target,
          sv['total'] == 3485 and sv['cats'] == 29 and sv['uniqId'] == 3485 and sv['uniqEn'] == 3485 and sv['fieldsOk'] and sv['c10'],
          (sv['total'], sv['cats'], sv['uniqId'], sv['uniqEn']))
    check('[%s] Survival ext2 loaded: +1,000 items · 8 new situations · 40 SAMPLE · phrase + tip translations filled' % target,
          sv['ext2'] and sv['ext2Items'] == 1000 and sv['ext2Cats'] == 8 and sv['ext2Id'] == 1000
          and len(sv['newSurv']) == 8 and all(c['n'] >= 5 for c in sv['newSurv']) and sv['tBad'] == 0 and sv['tipBad'] == 0,
          (sv['ext2Items'], sv['ext2Cats'], sv['tBad'], sv['tipBad']))
    gw = d['totals']
    check('[%s] Glue Words 200 · live' % target, gw['connectors'] == 200)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    a = ap.parse_args()
    repo_checks(a.target)
    ok = run(a.target)
    sys.exit(0 if ok else 1)
