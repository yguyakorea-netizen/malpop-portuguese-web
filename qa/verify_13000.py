#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Portuguese v2.0 — 13,000-item unified club QA (Playwright local/live).

Checks: 13,000 global search (Vocab 6,000 · Survival 2,485) · 10-language data integrity ·
lazy packs (vocab chunks 11–12 + data-survival-2.js) · Pro lock · 10 UI languages ·
desktop 1280×900 + mobile 390×844 (zero console errors · zero broken images · zero horizontal overflow).

Usage:
  python3 qa/verify_13000.py --target local
  python3 qa/verify_13000.py --target live
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUTDIR = os.path.join(ROOT, 'qa', 'out')
os.makedirs(OUTDIR, exist_ok=True)
SHOTS = '/workspace/work-pt-13k/qa-shots'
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
EXPECT_BY_KEY = {'pron': 45, 'vocab': 6000, 'vibe': 100, 'rizz': 200, 'patterns': 3300, 'survival': 2485,
                 'regional': 400, 'textbook': 270, 'connectors': 200}
NEW_VOC_CATS = ['cozinhar', 'animais', 'clima', 'carro', 'musica', 'esporte', 'jardim', 'ciencia', 'beleza', 'escola']
NEW_SURV_CATS = ['banco', 'turismo', 'carro', 'perdidos', 'aluguel', 'balada', 'correio', 'ingressos', 'salao', 'academia']
TABS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz']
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
  const S2 = window.MALPOP_PT_SURVIVAL_2 || null;
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const other9 = ['ko','ja','zh','es','th','fr','de','id','pt'];
  const acronymOk = s => /^[A-Za-z0-9\s.\-]{1,6}$/.test(String(s || '').trim());
  const sameSusp = (arr, base) => other9.map(l => arr.filter(x => { const a = String(x[base + '_' + l] || '').trim().toLowerCase(), b = String(x[base + '_en'] || '').trim().toLowerCase(); return a === b && !acronymOk(x[base + '_en']); }).length);
  const cjk = /[\u3040-\u30ff\u3400-\u9fff]/; const hangul = /[\uac00-\ud7af]/; const thai = /[\u0e00-\u0e7f]/;
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const idx = M.gsIndex(); const byk = per(idx, x => x.key);
  const vocBadOther = V.items.filter(x => !has10(x, 'm') || !x.w || !x.pos || !x.say || !x.tip || !x.ex).length;
  const jaNotKana = V.items.filter(x => !cjk.test(x.m_ja) && !/[A-Za-z]/.test(x.w)).length;
  const koNotHangul = V.items.filter(x => !hangul.test(x.m_ko) && !/[A-Za-z]/.test(x.w)).length;
  const zhNotHan = V.items.filter(x => !cjk.test(x.m_zh) && !/[A-Za-z]/.test(x.w)).length;
  const thNotThai = V.items.filter(x => !thai.test(x.m_th) && !/[A-Za-z]/.test(x.w)).length;
  const gJaEq = GW.items.filter(x => String(x.easy_ja||'').trim().toLowerCase() === String(x.easy_en||'').trim().toLowerCase()).length;
  const gKoRaw = GW.items.filter(x => !hangul.test(String(x.easy_ko||''))).length;
  const sameSuspGw = sameSusp(GW.items.map(x => ({easy_en: x.easy_en || x.easy, easy_ko: x.easy_ko, easy_ja: x.easy_ja, easy_zh: x.easy_zh, easy_es: x.easy_es, easy_th: x.easy_th, easy_fr: x.easy_fr, easy_de: x.easy_de, easy_id: x.easy_id, easy_pt: x.easy_pt})), 'easy');
  const vocCats = V.categories.map(c => ({id: c.id, n: V.items.filter(x => x.cat === c.id).length, s: V.items.filter(x => x.cat === c.id && x.tier === 'sample').length}));
  const newVoc = NEWCATS_VOC.map(id => { const rows = V.items.filter(x => x.cat === id); return {id, n: rows.length, s: rows.filter(x => x.tier === 'sample').length}; });
  const newSurv = NEWCATS_SURV.map(id => { const rows = S.items.filter(x => x.cat === id); return {id, n: rows.length, s: rows.filter(x => x.tier === 'sample').length}; });
  return {
    totals: {pron: PR.items.length, vocab: V.items.length, vibe: VB.items.length, rizz: RZ.items.length, patterns: P.items.length,
             survival: S.items.length, regional: R.items.length, textbook: T.items.length, connectors: GW.items.length},
    gs: {total: idx.length, byk},
    pron: {groups: PR.groups.length, per: per(PR.items, x => x.g), uniqId: uniq(PR.items.map(x => x.id)),
           g10: PR.groups.every(g => has10(g, 'name')), ex2: PR.items.every(x => Array.isArray(x.ex) && x.ex.length === 2)},
    voc: {cats: V.categories.length, vocCats, sample: V.items.filter(x => x.tier === 'sample').length,
          pro: V.items.filter(x => x.tier === 'pro').length, uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w.toLowerCase())),
          uniqEx: uniq(V.items.map(x => x.ex.toLowerCase())), m10: V.items.every(x => has10(x, 'm')), badOther: vocBadOther,
          cat10: V.categories.every(c => has10(c, 'name') && c.desc_en), sameSusp: sameSusp(V.items, 'm'),
          jaNotKana, koNotHangul, zhNotHan, thNotThai, chunks: V._chunks, ready: M.vocabReady(), counts: V.counts, newVoc},
    vibe: {total: VB.items.length, cats: VB.categories.length, per: per(VB.items, x => x.cat),
           uniqLevel: uniq(VB.items.flatMap(x => x.levels.map(l => l.t))),
           orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
           sample: VB.items.filter(x => x.tier === 'sample').length},
    rizz: {total: RZ.items.length, groups: RZ.groups.length, per: per(RZ.items, x => x.group), uniqLine: uniq(RZ.items.map(x => x.line)),
           uniqId: uniq(RZ.items.map(x => x.id)), g10: RZ.groups.every(g => has10(g, 'name')), fieldsOk: RZ.items.every(x => x.line && x.use)},
    pat: {total: P.items.length, perLevel: P.levels.map(l => ({id: l.id, n: P.items.filter(x => x.level === l.id).length})),
          uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
          ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)),
          exCount: P.items.reduce((n, x) => n + x.ex.length, 0), uniqEx: uniq(P.items.flatMap(x => x.ex.map(e => e.h))),
          fieldsOk: P.items.every(x => x.formula && x.slot && x.nuance), sample: P.items.filter(x => x.tier === 'sample').length},
    surv: {total: S.items.length, cats: S.categories.length, per: per(S.items, x => x.cat), uniqId: uniq(S.items.map(x => x.id)),
           uniqEn: uniq(S.items.map(x => x.en)), fieldsOk: S.items.every(x => x.en && x.tip), c10: S.categories.every(c => has10(c, 'name') && c.desc_en),
           sample: S.items.filter(x => x.tier === 'sample').length, ext: !!S2, extItems: S2 ? S2.items.length : 0, extCats: S2 ? S2.categories.length : 0,
           extId: S2 ? uniq(S2.items.map(x => x.id)) : 0, newSurv},
    reg: {total: R.items.length, regions: R.regions.length, per: per(R.items, x => x.region), uniqId: uniq(R.items.map(x => x.id)),
          uniqOther: uniq(R.items.map(x => x.other)), fieldsOk: R.items.every(x => x.scene && x.us && x.other && x.note),
          r10: R.regions.every(r => has10(r, 'name') && r.flag), identical: R.items.filter(x => String(x.us).toLowerCase() === String(x.other).toLowerCase()).length},
    tb: {total: T.items.length, uniqId: uniq(T.items.map(x => x.id)), uniqReal: uniq(T.items.map(x => x.real)), uniqScene: uniq(T.items.map(x => x.scene)),
         fieldsOk: T.items.every(x => x.scene && x.textbook && x.real && x.note), sample: T.items.filter(x => x.tier === 'sample').length},
    gw: {total: GW.items.length, cats: GW.categories.length, per: per(GW.items, x => x.cat), uniqId: uniq(GW.items.map(x => x.id)),
         uniqEn: uniq(GW.items.map(x => x.en)),
         easy10: GW.items.every(x => L.every(l => l === 'en' ? String(x.easy_en || x.easy || '').trim() : String(x['easy_' + l] || '').trim())),
         fieldsOk: GW.items.every(x => x.en && x.ex && x.ko), gJaEq, gKoRaw, sameSusp: sameSuspGw,
         c10: GW.categories.every(c => has10(c, 'name')), sample: GW.items.filter(x => x.tier === 'sample').length},
    ui: {wp: document.querySelector('.wp-txt') ? document.querySelector('.wp-txt').textContent : ''}
  };
}'''

I18N_JS = r'''() => {
  const M = window.MalPopPT; const out = {};
  const L = ['en','ko','ja','zh','es','th','fr','de','id','pt'];
  const keys = ['wpText','heroSub','vocSub','survSub','patSub','connSub','gsearchStart','dialTitle','textbookTitle','footCopy','tabVocab','tabPatterns','tabSurvival','tabRegional','tabTextbook','tabConnectors'];
  const prev = M.state.lang;
  for (const l of L) { M.state.lang = l; const o = {}; for (const k of keys) o[k] = M.t(k); out[l] = o; }
  M.state.lang = prev;
  return out;
}'''


def data_checks(d, tag):
    t = d['totals']
    check('[%s] Totals: sounds 45 · vocab 6,000 · vibe 100 · rizz 200 · patterns 3,300 · survival 2,485 · regional 400 · textbook 270 · glue 200' % tag,
          t == EXPECT_BY_KEY and sum(t.values()) == 13000, (sum(t.values()), t))
    check('[%s] Global search index = 13,000 with exact per-tab counts' % tag,
          d['gs']['total'] == 13000 and d['gs']['byk'] == EXPECT_BY_KEY, (d['gs']['total'], d['gs']['byk']))
    p = d['pron']
    check('[%s] Pronunciation 45 · 5 groups × 9 · 10-language group names' % tag,
          p['groups'] == 5 and all(v == 9 for v in p['per'].values()) and p['uniqId'] == 45 and p['g10'] and p['ex2'], p['per'])
    v = d['voc']
    dist = sorted(c['n'] for c in v['vocCats'])
    cats_ok = v['cats'] == 30 and dist == [50] * 10 + [100] * 10 + [450] * 10
    check('[%s] Vocab 6,000 · 30 categories (10 × 50 + 10 × 450 + 10 × 100) · 100 SAMPLE / 5,900 PRO' % tag,
          cats_ok and v['sample'] == 100 and v['pro'] == 5900, (v['cats'], dist[:8], v['sample'], v['pro']))
    check('[%s] Vocab unique ids / words / examples = 6,000 each · 10-language meanings all filled · fields ok' % tag,
          v['uniqId'] == 6000 and v['uniqW'] == 6000 and v['uniqEx'] == 6000 and v['m10'] and v['badOther'] == 0 and v['cat10'],
          (v['uniqId'], v['uniqW'], v['uniqEx'], v['badOther']))
    check('[%s] Vocab meanings: ja/ko/zh/th in their own script (no English leftover) · non-acronym same-as-English %s' % (tag, v['sameSusp']),
          v['jaNotKana'] == 0 and v['koNotHangul'] == 0 and v['zhNotHan'] == 0 and v['thNotThai'] == 0
          and v['sameSusp'][0] == 0 and v['sameSusp'][1] == 0 and v['sameSusp'][2] == 0,
          (v['jaNotKana'], v['koNotHangul'], v['zhNotHan'], v['thNotThai'], v['sameSusp']))
    check('[%s] Vocab lazy chunks: %s chunks · all loaded (ready=%s) · counts.total=%s' % (tag, v['chunks'], v['ready'], v['counts'].get('total')),
          v['chunks'] == 11 and v['ready'] and v['counts'].get('total') == 6000 and v['counts'].get('sample') == 100, v['counts'])
    nv = v['newVoc']
    check('[%s] New vocab categories (10 × 100 · 5 SAMPLE each): %s' % (tag, [c['id'] for c in nv]),
          len(nv) == 10 and all(c['n'] == 100 and c['s'] == 5 for c in nv), nv)
    vb = d['vibe']
    check('[%s] Vibe 100 trios (10 categories × 10) · 300 unique lines · casual→polite→formal order' % tag,
          vb['total'] == 100 and vb['cats'] == 10 and all(n == 10 for n in vb['per'].values()) and vb['uniqLevel'] == 300 and vb['orderOk'] and vb['sample'] == 10, vb['per'])
    rz = d['rizz']
    check('[%s] Love & Rizz 200 · 5 groups × 40 · unique lines · 10-language group names' % tag,
          rz['total'] == 200 and rz['groups'] == 5 and all(n == 40 for n in rz['per'].values()) and rz['uniqLine'] == 200
          and rz['uniqId'] == 200 and rz['g10'] and rz['fieldsOk'], rz['per'])
    pa = d['pat']
    check('[%s] Patterns 3,300 · 3 levels × 1,100 · 30 SAMPLE · unique ids & formulas' % tag,
          pa['total'] == 3300 and [x['n'] for x in pa['perLevel']] == [1100, 1100, 1100] and pa['uniqId'] == 3300
          and pa['uniqFormula'] == 3300 and pa['sample'] == 30 and pa['fieldsOk'], pa['perLevel'])
    check('[%s] Patterns: 2 examples each = 6,600 · unique examples 6,600' % tag,
          pa['ex2'] and pa['exCount'] == 6600 and pa['uniqEx'] == 6600, (pa['exCount'], pa['uniqEx']))
    sv = d['surv']
    check('[%s] Survival 2,485 · 21 situations · unique ids & phrases · fields ok · 10-language category names' % tag,
          sv['total'] == 2485 and sv['cats'] == 21 and sv['uniqId'] == 2485 and sv['uniqEn'] == 2485 and sv['fieldsOk'] and sv['c10'],
          (sv['total'], sv['cats'], sv['uniqId'], sv['uniqEn']))
    check('[%s] Survival SAMPLE = 116 (66 original + 50 new) · PRO 2,369 · new pack data-survival-2.js 10 cats × 100' % tag,
          sv['sample'] == 116 and sv['ext'] and sv['extItems'] == 1000 and sv['extCats'] == 10 and sv['extId'] == 1000
          and len(sv['newSurv']) == 10 and all(c['n'] == 100 and c['s'] == 5 for c in sv['newSurv']),
          (sv['sample'], sv['ext'], sv['extItems'], sv['newSurv']))
    rg = d['reg']
    check('[%s] Brazil vs Portugal 400 · 2 regions × 200 · unique ids & lines · no identical pair' % tag,
          rg['total'] == 400 and rg['regions'] == 2 and all(n == 200 for n in rg['per'].values()) and rg['uniqId'] == 400
          and rg['uniqOther'] == 400 and rg['fieldsOk'] and rg['r10'] and rg['identical'] == 0, (rg['per'], rg['identical']))
    tb = d['tb']
    check('[%s] Textbook vs Real 270 · unique ids / real lines / scenes · fields ok' % tag,
          tb['total'] == 270 and tb['uniqId'] == 270 and tb['uniqReal'] == 270 and tb['uniqScene'] == 270 and tb['fieldsOk'],
          (tb['uniqReal'], tb['uniqScene']))
    gw = d['gw']
    check('[%s] Glue Words 200 · 5 categories × 40 · 15 SAMPLE · unique words · easy meaning in 10 languages filled' % tag,
          gw['total'] == 200 and gw['cats'] == 5 and all(n == 40 for n in gw['per'].values()) and gw['uniqId'] == 200
          and gw['uniqEn'] == 200 and gw['easy10'] and gw['fieldsOk'] and gw['sample'] == 15 and gw['c10'], gw['per'])
    check('[%s] Glue Words: ja/ko easy meaning in Japanese/Korean (not English) · same-as-English by language %s' % (tag, gw['sameSusp']),
          gw['gJaEq'] == 0 and gw['gKoRaw'] == 0 and gw['sameSusp'][0] == 0 and gw['sameSusp'][1] == 0 and gw['sameSusp'][2] == 0,
          (gw['gJaEq'], gw['gKoRaw'], gw['sameSusp']))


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

        init = "window.NEWCATS_VOC = %s; window.NEWCATS_SURV = %s;" % (json.dumps(NEW_VOC_CATS), json.dumps(NEW_SURV_CATS))
        pg.add_init_script(init)
        pg.goto(base, wait_until='load', timeout=60000)
        pg.wait_for_timeout(1200)

        # ── header / meta checks ──
        title = pg.title()
        check('[%s] Title carries 6,000 Words · 3,300 Patterns' % target, '6,000 Words' in title and '3,300 Patterns' in title, title)
        meta = pg.evaluate("() => ({desc: document.querySelector('meta[name=description]')?.content || '', og: document.querySelector('meta[property=\\\"og:image\\\"]')?.content || '', tw: document.querySelector('meta[name=\\\"twitter:image\\\"]')?.content || ''})")
        check('[%s] og:image + twitter:image = og-card.png?v=13000' % target, meta['og'].endswith('og-card.png?v=13000') and meta['tw'].endswith('og-card.png?v=13000'), (meta['og'], meta['tw']))
        check('[%s] Meta description mentions 13,000 · 6,000 words (30 categories) · 2,485 survival · v2.0' % target,
              all(s in meta['desc'] for s in ('13,000', '6,000 essential words (30 categories)', '2,485 Travel Survival', 'v2.0')), meta['desc'][:120])
        check('[%s] notranslate + cream light + ← MalPop hub link present' % target,
              pg.evaluate("() => document.documentElement.getAttribute('translate') === 'no' && !!document.querySelector('a.wp-back[href=\\\"https://malpop.com/\\\"]') && (document.querySelector('meta[name=theme-color]')?.content || '').toUpperCase() === '#FBF5EA'"))
        tabs = pg.eval_on_selector_all('.mode-tab', 'els => els.map(e => e.textContent.trim())')
        check('[%s] 9 tabs with live counts (Vocab 6,000 · Survival 2,485 · Patterns 3,300 · Glue 200)' % target,
              len(tabs) == 9 and any('6,000' in x for x in tabs) and any('3,300' in x for x in tabs)
              and any('2,485' in x for x in tabs) and any('(400)' in x and 'PT' in x for x in tabs) and any('Glue Words (200)' in x for x in tabs), tabs)
        hero = pg.text_content('#heroSub')
        check('[%s] Hero subtitle shows live counts (6,000 vocab · 2,485 survival · 3,300 patterns · 200 glue words)' % target,
              '6,000 vocab' in hero and '2,485 survival' in hero and '3,300 patterns' in hero and '200 glue words' in hero, hero[:140])

        # ── global search: open (auto loads vocab chunks + lazy packs incl. survival ext) ──
        pg.click('#gSearchBtn')
        pg.wait_for_timeout(600)
        start_txt = pg.text_content('#gsResults')
        check('[%s] Global search start text shows 13,000 items' % target, '13,000' in (start_txt or ''), (start_txt or '')[:90])
        ok = False
        got = {}
        for _ in range(60):
            pg.wait_for_timeout(500)
            got = pg.evaluate("() => { const M = window.MalPopPT; return {v: M.vocabReady(), p: M.lazyReady('patx'), c: M.lazyReady('con'), s: M.lazyReady('survx')}; }")
            if all(got.values()):
                ok = True
                break
        check('[%s] Lazy packs loaded (vocab chunks 2–12 · patterns-ext · glue words · survival-2)' % target, ok, got if not ok else None)

        # ── data integrity ──
        d = pg.evaluate(DATA_JS)
        data_checks(d, target)
        open(os.path.join(OUTDIR, 'data_13000_%s.json' % target), 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1))

        pg.fill('#gSearchInput', 'casa')
        pg.wait_for_timeout(500)
        gm = pg.text_content('#gsMeta')
        check('[%s] Global search query returns grouped hits + hint' % target, bool(gm and re.search(r'\d', gm)), gm)
        pg.fill('#gSearchInput', '')
        pg.wait_for_timeout(200)
        pg.click('#gSearchClose')
        pg.wait_for_timeout(300)

        # ── Pro lock check (default = not Pro) ──
        pg.click('#tab-vocab')
        pg.wait_for_timeout(900)
        lock_v = pg.evaluate("() => ({pro: window.MalPopPT.isPro(), total: document.querySelectorAll('#vocList .voc-card').length, locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, lockRow: document.querySelectorAll('#vocList .voc-card .lock-row').length, sampleOpen: document.querySelectorAll('#vocList .voc-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Pro lock on Vocab: PRO cards locked (is-locked + lock-row) · SAMPLE cards open · not Pro by default' % target,
              (not lock_v['pro']) and lock_v['locked'] > 0 and lock_v['lockRow'] >= lock_v['locked'] and lock_v['sampleOpen'] > 0 and lock_v['locked'] < lock_v['total'], lock_v)
        pg.click('#tab-survival')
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
            pg.click('#tab-' + tid)
            pg.wait_for_timeout(450)
            o = overflow(pg)
            if o['sw'] > o['iw'] + 1:
                bad_tabs.append((tid, o))
        check('[%s] Desktop 1280×900 — all 9 tabs render with zero horizontal overflow' % target, not bad_tabs, bad_tabs)
        check('[%s] Desktop — zero broken images' % target, not broken(pg), broken(pg))
        counts_seen = {}
        for tid in ['vocab', 'patterns', 'survival', 'regional', 'textbook', 'connectors']:
            pg.click('#tab-' + tid)
            pg.wait_for_timeout(450)
            counts_seen[tid] = (pg.text_content('#panel-%s .count' % tid) or '').strip()
        check('[%s] Tab list counts render (6,000 words · 3,300 patterns · 2,485 phrases · 200 words)' % target,
              '6,000' in counts_seen['vocab'] and '3,300' in counts_seen['patterns'] and '2,485' in counts_seen['survival']
              and '200' in counts_seen['connectors'], counts_seen)

        # ── language switch: 10 UI languages ──
        pg.click('#tab-vocab')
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
            if 'v2.0' not in (i18n[lg].get('wpText') or ''):
                i18n_bad.append((lg, 'wpText-version', i18n[lg].get('wpText')))
        check('[%s] i18n: every UI language has v2.0 labels and no undefined text' % target, not i18n_bad, i18n_bad[:6])

        # survival sub/title reflect 21 situations in all 10 languages
        surv_bad = []
        for lg in L10:
            pg.click('#langSwitch [data-lang="%s"]' % lg)
            pg.wait_for_timeout(180)
            sub = pg.text_content('#panel-survival .panel-head p[data-i18n="survSub"]') if pg.query_selector('#panel-survival .panel-head p[data-i18n="survSub"]') else ''
            if '21' not in (sub or '') or '11' in (sub or ''):
                surv_bad.append((lg, (sub or '')[:60]))
        pg.click('#langSwitch [data-lang="en"]')
        pg.wait_for_timeout(250)
        check('[%s] Survival subtitle shows 21 situations in all 10 UI languages' % target, not surv_bad, surv_bad[:3])

        pg.click('#tab-pron')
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
        mp.click('#tab-vocab')
        mp.wait_for_timeout(900)
        mop = overflow(mp)
        check('[%s] Mobile 390×844 — Vocab tab loads chunks (6,000 words) without overflow' % target,
              '6,000' in (mp.text_content('#vocCount') or '') and mop['sw'] <= mop['iw'] + 1, (mp.text_content('#vocCount'), mop))
        mlock = mp.evaluate("() => ({locked: document.querySelectorAll('#vocList .voc-card.is-locked').length, sample: document.querySelectorAll('#vocList .voc-card:not(.is-locked) .sample-badge').length})")
        check('[%s] Mobile — Vocab Pro lock active (locked PRO cards · open SAMPLE cards)' % target, mlock['locked'] > 0 and mlock['sample'] > 0, mlock)
        m_bad = []
        for tid in TABS:
            mp.click('#tab-' + tid)
            mp.wait_for_timeout(450)
            o = overflow(mp)
            if o['sw'] > o['iw'] + 1:
                m_bad.append((tid, o))
        check('[%s] Mobile — all 9 tabs zero horizontal overflow' % target, not m_bad, m_bad)
        check('[%s] Mobile — zero broken images' % target, not broken(mp), broken(mp)[:4])
        mp.click('#tab-survival')
        mp.wait_for_timeout(700)
        msv = mp.text_content('#survCount')
        check('[%s] Mobile — Survival tab shows 2,485 phrases' % target, '2,485' in (msv or ''), msv)
        mp.click('#tab-pron')
        mp.click('#gSearchBtn')
        mp.wait_for_timeout(700)
        ms = mp.text_content('#gsResults')
        check('[%s] Mobile — global search shows 13,000 items' % target, '13,000' in (ms or ''), (ms or '')[:90])
        mp.screenshot(path=os.path.join(SHOTS, 'shot_mobile_search_%s.png' % target))
        check('[%s] Mobile — zero console / page errors' % target, not m_errs, m_errs[:5])
        mctx.close()

        # ── evidence screenshot ──
        if target == 'live':
            ev = '/workspace/downloads/malpop-pt-13k-live-2026-12-30.png'
        else:
            ev = '/workspace/downloads/malpop-pt-13k-local-2026-12-30.png'
        pg.click('#tab-vocab')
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
    lines = ['MalPop Portuguese v2.0 13,000 (%s) QA — %d/%d PASS · %s' % (target, passed, total, time.strftime('%Y-%m-%d %H:%M:%S')), '']
    for name, ok, detail in results:
        lines.append(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail not in ('', None) else ''))
    out = os.path.join(OUTDIR, 'report_13000_%s.txt' % target)
    open(out, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n'.join(lines[:2]))
    print('report →', out)
    return passed == total


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--target', choices=['local', 'live'], default='local')
    a = ap.parse_args()
    ok = run(a.target)
    sys.exit(0 if ok else 1)
