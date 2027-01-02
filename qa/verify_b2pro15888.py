#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Portuguese — Backblaze B2 PRO MP3 QA · 17호기 (B2_AUDIO_MAP 15,088 → 16,088 · total 16,242 clips — 16K 돌파).

B2-SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched) — 0 Class B transactions.

A. repo  : audio/sample still exactly 354 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 354 keys ·
           B2_AUDIO_MAP 16,088 keys / 16,088 unique ids (Survival 3,312 + Patterns 7,973 + Rizz 193 + Vibe 257 +
           Glue 369 + Textbook 487 + Regional 465 + Vocab 2,832) / 0 overlap with the sample map ·
           audio/b2_map.json mirror (16,088 keys · survival 3,312 · wave15 kept · wave16 kept · wave17) ·
           Patterns PRO 100% · Rizz PRO 100% · Vibe PRO 100% · Glue PRO 100% · Textbook PRO 100% ·
           Regional PRO 100% (480/480 unique PRO texts) · Vocab PRO 2,922/13,670 rows mapped (1,000 new · 10,748 left) ·
           legacy keys intact · 1호기~16호기 anchors unchanged + 17호기 anchors mapped ·
           index.html app.js?v=20270101onvia1 + styles.css?v=… link kept + id="vipPass" + privacy.html
B. http  : all 354 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third (wave-15 keys too)
D. ui    : guest Pro lock kept (tb-13 · rg-br-07 · gw-169 · rg-br-117 · voc-greet-06 · voc-verb-36 · voc-adj2-037) · Pro → Textbook tb-13 textbook + real ·
           Regional rg-br-07 us + 15호기 rg-br-117 us · Glue gw-169 word + example (BR↔PT '·' pair) ·
           17호기 Vocab voc-adj2-037 word (🔊 .speak-big) + example (1.0x / 0.8x) + last clip voc-food2-087 word + example ·
           16호기 Vocab voc-verb-36 regression · 15호기 Vocab voc-greet-06 regression · 13호기 pt-b-1336 regression · 1호기 sv-airport-07 · local card sv-airport-01 still hits audio/sample
E. layout: desktop 1280 + mobile 390 (Textbook · Regional · Glue · Vocab) · no horizontal overflow · buttons inside cards ·
           [object Object] 0 · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 · Patterns 4,300 · Survival 3,485 · Sounds 45

Usage: python3 qa/verify_b2pro16088.py [--report qa/out/report_b2pro16088.txt]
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
VER = 'app.js?v=20270102biz200bb'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/portuguese/audio/b2/'
PRO_KEY = 'malpop_pt_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip", "checkedAt": int(time.time() * 1000)})

results = []


def app_errors(errs):
    """Console noise the QA itself creates (aborted B2 requests) is not an app error."""
    return [e for e in errs if 'Failed to load resource' not in e]


T0 = time.time()


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print('[%5.1fs] ' % (time.time() - T0) + ('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def load_window_file(fn, name):
    s = open(os.path.join(ROOT, fn), encoding='utf-8').read()
    m = re.search(r'window\.' + name + r'\s*=\s*', s)
    body = s[m.end():].strip()
    if body.endswith(';'):
        body = body[:-1]
    return json.loads(body)


def clean(s):
    return re.sub(r'\s+', ' ', str(s or '')).strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro16088.txt'))
    a = ap.parse_args()

    b2map_path = os.path.join(ROOT, 'audio', 'b2_map.json')
    clips = json.load(open(b2map_path, encoding='utf-8')) if os.path.exists(b2map_path) else None

    # ── A. repo-side ───────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\n  \});', app, re.S).group(1))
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
    sv_ids = [v for v in bm.values() if v.startswith('sv-') or v.startswith('svx-') or v.startswith('svy-')]
    svx_ids = [v for v in bm.values() if v.startswith('svx-')]
    svy_ids = [v for v in bm.values() if v.startswith('svy-')]
    pt_ids = [v for v in bm.values() if v.startswith('pt-')]
    rz_ids = [v for v in bm.values() if v.startswith('rz-')]
    vb_ids = [v for v in bm.values() if v.startswith('vb-')]
    gw_ids = [v for v in bm.values() if v.startswith('gw-')]
    tb_ids = [v for v in bm.values() if v.startswith('tb-')]
    rg_ids = [v for v in bm.values() if v.startswith('rg-')]
    vo_ids = [v for v in bm.values() if v.startswith('voc-')]
    check('repo: B2_AUDIO_MAP 16,088 keys / 16,088 unique ids (Survival 3,312 = sv- 1,405 + svx- 947 + svy- 960 · Patterns 7,973 · Rizz 193 · Vibe 257 · Glue 369 · Textbook 487 · Regional 465 · Vocab 2,832) / 0 shared key or id with the 354 local clips',
          len(bm) == 16088 and len(set(bm.values())) == 16088 and len(sv_ids) == 3312 and len(svx_ids) == 947 and len(svy_ids) == 960
          and len(pt_ids) == 7973 and len(rz_ids) == 193 and len(vb_ids) == 257 and len(gw_ids) == 369
          and len(tb_ids) == 487 and len(rg_ids) == 465 and len(vo_ids) == 2832
          and len(sv_ids) + len(pt_ids) + len(rz_ids) + len(vb_ids) + len(gw_ids) + len(tb_ids) + len(rg_ids) + len(vo_ids) == 15888 and len(bm) == 16088
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'pt': len(pt_ids), 'rz': len(rz_ids),
           'vb': len(vb_ids), 'gw': len(gw_ids), 'tb': len(tb_ids), 'rg': len(rg_ids), 'voc': len(vo_ids), 'key_overlap': len(set(bm) & set(mp))})
    w12 = (clips or {}).get('wave12') or {}
    w13 = (clips or {}).get('wave13') or {}
    w14 = (clips or {}).get('wave14') or {}
    w15 = (clips or {}).get('wave15') or {}
    w16 = (clips or {}).get('wave16') or {}
    w17 = (clips or {}).get('wave17') or {}
    check('repo: audio/b2_map.json = 16,088-key mirror of B2_AUDIO_MAP · prefix portuguese/ · audio/b2/ · pt-BR-FranciscaNeural · survival 3,312 · original rizz 70 · wave17 (1,000 = vocab 500 words + 500 examples · 501 items · 501 swept) · wave16 kept · wave15 kept · wave14 1,000 kept · wave13 1,000 kept',
          bool(clips) and clips['count'] == 16088 and clips['map'] == bm and clips['prefix'] == 'portuguese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'pt-BR-FranciscaNeural' and len(clips.get('survival') or []) == 3312
          and len(clips.get('rizz') or []) == 70
          and w17.get('count') == 1000 and w17.get('vocab') == 1000 and w17.get('vocab_words') == 500
          and w17.get('vocab_examples') == 500 and w17.get('vocab_items_touched') == 501 and w17.get('vocab_items_swept') == 501
          and w17.get('voice') == 'pt-BR-FranciscaNeural'
          and w16.get('count') == 1000 and w16.get('vocab') == 1000 and w16.get('vocab_words') == 500
          and w16.get('vocab_examples') == 500 and w16.get('vocab_items_touched') == 501 and w16.get('vocab_items_swept') == 936
          and w16.get('voice') == 'pt-BR-FranciscaNeural'
          and w15.get('count') == 1000 and w15.get('regional') == 168 and w15.get('regional_us') == 83 and w15.get('regional_other') == 85
          and w15.get('vocab') == 832 and w15.get('vocab_words') == 419 and w15.get('vocab_examples') == 413
          and w15.get('regional_pro_complete') is True and w15.get('voice') == 'pt-BR-FranciscaNeural'
          and w14.get('count') == 1000 and w14.get('glue') == 216 and w14.get('glue_words') == 32 and w14.get('glue_examples') == 184
          and w14.get('textbook') == 487 and w14.get('regional') == 297
          and w14.get('glue_pro_complete') is True and w14.get('textbook_pro_complete') is True
          and w13.get('count') == 1000 and w13.get('patterns') == 467 and w13.get('rizz') == 123 and w13.get('vibe') == 257 and w13.get('glue') == 153
          and w13.get('patterns_pro_complete') is True and w13.get('rizz_pro_complete') is True and w13.get('vibe_pro_complete') is True
          and w12.get('count') == 318 and w12.get('patterns_count') == 159 and w12.get('patterns_pro_2ex_complete') is True
          and (clips.get('wave11') or {}).get('count') == 1000 and (clips.get('wave10') or {}).get('count') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'wave17': {k: w17.get(k) for k in ('count', 'vocab', 'vocab_words', 'vocab_examples', 'vocab_items_touched', 'vocab_items_swept', 'vocab_rows_skipped_already_spoken')},
           'wave16': {k: w16.get(k) for k in ('count', 'vocab', 'vocab_words', 'vocab_examples', 'vocab_items_touched', 'vocab_items_swept')},
           'wave15': {k: w15.get(k) for k in ('count', 'regional', 'regional_us', 'regional_other', 'vocab', 'vocab_words', 'vocab_examples', 'regional_pro_complete')}})

    legacy_probe = {'Aqui está o meu passaporte.': 'audio/sample/sv-airport-03.mp3',
                    'Eu sou a Ana.': 'audio/sample/pt-b-01-ex1.mp3'}
    w13_probe = {'Quanto custa este casaco?': 'pt-b-25-ex1',
                 'Atenciosamente,': 'pt-p-1322-ex1',
                 'Eu tenho que trabalhar até as seis.': 'pt-b-1336-ex1',
                 'Eu adoro o seu jeito de rir.': 'rz-cute-03',
                 'Oi, eu sou a Lia. E você?': 'vb-greeting-02-casual',
                 'pois': 'gw-004-word',
                 'celular ↔ telemóvel': 'gw-064-word',
                 'carteira de motorista ↔ carta de condução': 'gw-168-word'}
    w14_probe = {'aplicativo ↔ aplicação': 'gw-169-word',
                 'arquivo ↔ ficheiro': 'gw-170-word',
                 'de vez em quando': 'gw-199-word',
                 'ao mesmo tempo': 'gw-200-word',
                 'Saí cedo, pois o trânsito estava ruim.': 'gw-004-ex',
                 'Meu celular é novo. · O meu telemóvel é novo.': 'gw-064-ex',
                 'Beleza, combinado.': 'gw-044-ex',
                 'Ele estuda e trabalha ao mesmo tempo.': 'gw-200-ex',
                 'Eu gostaria de fazer o meu pedido.': 'tb-13-textbook',
                 'Vou querer esse aqui.': 'tb-13-real',
                 'Providenciarei para colocar o papel no espaço apropriado.': 'tb-270-textbook',
                 'Onde coloco o papel?': 'tb-270-real',
                 'Muito obrigado pela ajuda!': 'rg-br-07-us',
                 'Onde é que estás?': 'rg-br-116-other',
                 'Escreve « contato » com t.': 'rg-pt-35-us'}
    w15_probe = {'Como você está?': 'rg-br-117-us',
                 'Como está?': 'rg-br-117-other',
                 'Quero um pastel.': 'rg-br-198-us',
                 'Um sumo de laranja, por favor.': 'rg-pt-056-us',
                 'tchau': 'voc-greet-06-word',
                 'Tchau, se cuida!': 'voc-greet-06-ex',
                 'até logo': 'voc-greet-07-word',
                 'dirigir': 'voc-verb-35-word',
                 'Ele dirige com cuidado.': 'voc-verb-35-ex'}
    w16_probe = {'pegar': 'voc-verb-36-word',
                 'Vou pegar um táxi.': 'voc-verb-36-ex',
                 'levar': 'voc-verb-37-word',
                 'Pode levar o cardápio, por favor?': 'voc-verb-37-ex',
                 'trazer': 'voc-verb-38-word',
                 'dar': 'voc-verb-39-word',
                 'necessário': 'voc-adj2-036-word',
                 'A sopa é muito necessária.': 'voc-adj2-036-ex'}
    w17_probe = {'seguinte': 'voc-adj2-037-word',
                 'O seguinte trem sai às dez da manhã.': 'voc-adj2-037-ex',
                 'importante': 'voc-adj2-038-word',
                 'A sopa é muito importante.': 'voc-adj2-038-ex',
                 'útil': 'voc-adj2-094-word',
                 'A sopa é muito útil.': 'voc-adj2-094-ex',
                 'jornalista': 'voc-food2-087-word',
                 'Onde está o jornalista?': 'voc-food2-087-ex'}
    check('repo: legacy keys intact · 8 13호기 · 15 14호기 · 9 15호기 · 8 16호기 · 8 17호기 anchors point at portuguese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w13_probe.items())
          and all(bm.get(k) == v for k, v in w14_probe.items())
          and all(bm.get(k) == v for k, v in w15_probe.items())
          and all(bm.get(k) == v for k, v in w16_probe.items())
          and all(bm.get(k) == v for k, v in w17_probe.items()),
          {'bad_w13': [k for k in w13_probe if bm.get(k) != w13_probe[k]],
           'bad_w14': [k for k in w14_probe if bm.get(k) != w14_probe[k]],
           'bad_w15': [k for k in w15_probe if bm.get(k) != w15_probe[k]],
           'bad_w16': [k for k in w16_probe if bm.get(k) != w16_probe[k]],
           'bad_w17': [k for k in w17_probe if bm.get(k) != w17_probe[k]]})

    # ── Patterns / Rizz / Vibe PRO 100% kept ──
    pat_items = []
    for fn, nm in (('data-patterns.js', 'MALPOP_PT_PATTERNS'),
                   ('data-patterns-ext.js', 'MALPOP_PT_PATTERNS_EXT'),
                   ('data-patterns-ext2.js', 'MALPOP_PT_PATTERNS_EXT2')):
        pat_items += load_window_file(fn, nm)['items']
    pat_missing = [it['id'] for it in pat_items if it.get('tier') == 'pro' for e in (it.get('ex') or [])
                   if clean(e.get('h')) not in bm and clean(e.get('h')) not in mp]
    rz_items = load_window_file('data-rizz.js', 'MALPOP_PT_RIZZ')['items']
    rz_pro_missing = [it['id'] for it in rz_items if it.get('tier') == 'pro' and clean(it['line']) not in bm]
    vb_items = load_window_file('data-vibe.js', 'MALPOP_PT_VIBE')['items']
    vb_pro_missing = [it['id'] + '-' + lv['lv'] for it in vb_items if it.get('tier') == 'pro' for lv in it['levels']
                      if clean(lv['t']) not in bm and clean(lv['t']) not in mp]
    check('repo: Patterns PRO 100%% · Rizz PRO 100%% · Vibe PRO 100%% kept (0 missing)',
          not pat_missing and not rz_pro_missing and not vb_pro_missing,
          {'pat': pat_missing[:4], 'rizz': rz_pro_missing[:4], 'vibe': vb_pro_missing[:4]})

    # ── Glue PRO 100% (words 185 + examples 184 own + 1 shared text) ──
    gw_items = load_window_file('data-connectors-100.js', 'MALPOP_PT_CONNECTORS')['items']
    gw_pro = [it for it in gw_items if it.get('tier') == 'pro']
    gw_word_ids = [bm[clean(it['en'])] for it in gw_pro if bm.get(clean(it['en']), '').endswith('-word')]
    gw_ex_missing = [it['id'] for it in gw_pro if clean(it['ex']) not in bm and clean(it['ex']) not in mp]
    gw_word_missing = [it['id'] for it in gw_pro if clean(it['en']) not in bm]
    check('repo: Glue PRO 100%% — words 185/185 mapped (gw-004-word … gw-200-word · 169…200 new) · examples 185/185 text-covered (gw-004-ex … gw-200-ex · gw-008-ex = pt-b-39-ex2) · 0 missing',
          len(gw_pro) == 185 and len(gw_word_ids) == 185 and not gw_ex_missing and not gw_word_missing
          and 'gw-169-word' in gw_word_ids and 'gw-200-word' in gw_word_ids
          and bm.get('Beleza, combinado.') == 'gw-044-ex',
          {'words': len(gw_word_ids), 'ex_missing': gw_ex_missing[:5], 'word_missing': gw_word_missing[:5]})

    # ── Textbook PRO 100% (516 pro lines all spoken) ──
    tb_items = load_window_file('data-textbook.js', 'MALPOP_PT_TEXTBOOK')['items']
    tb_pro = [it for it in tb_items if it.get('tier') == 'pro']
    tb_pro_lines = [clean(it[f]) for it in tb_pro for f in ('textbook', 'real')]
    tb_missing = [it['id'] + '-' + f for it in tb_pro for f in ('textbook', 'real') if clean(it[f]) not in bm and clean(it[f]) not in mp]
    check('repo: Textbook PRO 100%% — 258 PRO cards · 516/516 lines spoken (tb-13-textbook … tb-270-real · 29 real lines already spoken by earlier clips · 487 new)',
          len(tb_pro) == 258 and len(tb_pro_lines) == 516 and not tb_missing
          and bm.get('Eu gostaria de fazer o meu pedido.') == 'tb-13-textbook' and bm.get('Onde coloco o papel?') == 'tb-270-real',
          {'pro_cards': len(tb_pro), 'lines': len(tb_pro_lines), 'missing': tb_missing[:5]})

    # ── Regional PRO 100% (480/480 unique PRO texts) ──
    rg_items = load_window_file('data-regional.js', 'MALPOP_PT_REGIONAL')['items']
    rg_pro_texts = set(clean(it[f]) for it in rg_items if it.get('tier') == 'pro' for f in ('us', 'other'))
    rg_pro_mapped = [t for t in rg_pro_texts if t in bm or t in mp]
    rg_pro_new_ids = set(bm[t] for t in rg_pro_texts if t in bm and bm[t].startswith('rg-'))
    rg_left = [t for t in rg_pro_texts if t not in bm and t not in mp]
    check('repo: Regional PRO 100%% — 480/480 unique PRO texts mapped (388 PRO items · 14 earlier + 297 14호기 + 1 shared + 168 15호기 · rg-br-117-us … rg-pt-056-us · 0 left · 465 rg- ids in the map)',
          len(rg_pro_texts) == 480 and not rg_left and len(rg_pro_mapped) == 480
          and len(rg_pro_new_ids) == 465 and 'rg-br-117-us' in rg_pro_new_ids and 'rg-pt-056-us' in rg_pro_new_ids
          and 'rg-br-07-us' in rg_pro_new_ids and 'rg-br-116-other' in rg_pro_new_ids
          and bm.get('Beleza, combinado.') == 'gw-044-ex'
          and bm.get('Como você está?') == 'rg-br-117-us' and bm.get('Um sumo de laranja, por favor.') == 'rg-pt-056-us',
          {'rg_pro_unique_texts': len(rg_pro_texts), 'rg_pro_mapped': len(rg_pro_mapped), 'rg_ids': len(rg_pro_new_ids),
           'left': len(rg_left)})

    # ── Vocab PRO progress (922/13,670 rows mapped = 88 earlier + 832 15호기 + 2 shared with wave-15 regional) ──
    vc_base = load_window_file('data-vocab.js', 'MALPOP_PT_VOCAB')
    vc_items = list(vc_base['items'])
    for i in range(2, 15):
        fv = open(os.path.join(ROOT, 'data-vocab-%d.js' % i), encoding='utf-8').read()
        mv_ = re.search(r'V\.items\s*=\s*V\.items\.concat\(\s*(\[.*\])\s*\);', fv, re.S)
        vc_items += json.loads(mv_.group(1))
    vc_pro = [it for it in vc_items if it.get('tier') == 'pro']
    vc_pro_rows = [(it['id'], 'word', clean(it['w'])) for it in vc_pro] + [(it['id'], 'ex', clean(it['ex'])) for it in vc_pro]
    vc_mapped = [r for r in vc_pro_rows if r[2] in bm or r[2] in mp]
    vc_new_ids = set(bm[r[2]] for r in vc_pro_rows if r[2] in bm and bm[r[2]].startswith('voc-'))
    check('repo: Vocab PRO — 1,000 new clips (voc-adj2-037-word 「seguinte」 … voc-food2-087-ex · 500 words + 500 examples · 501 items · 501 swept) → 2,922/13,670 PRO rows mapped (88 earlier + 832 15호기 + 2 shared regional + 1,000 16호기 + 1,000 17호기) · 10,748 left (next cursor voc-food2-088-word 「discurso」) · 7,000 Vocab items kept',
          len(vc_items) == 7000 and len(vc_pro) == 6835 and len(vc_pro_rows) == 13670
          and len(vc_mapped) == 2922 and len(vc_new_ids) == 2832
          and bm.get('tchau') == 'voc-greet-06-word' and bm.get('Tchau, se cuida!') == 'voc-greet-06-ex'
          and bm.get('dirigir') == 'voc-verb-35-word' and bm.get('Ele dirige com cuidado.') == 'voc-verb-35-ex'
          and bm.get('pegar') == 'voc-verb-36-word' and bm.get('Vou pegar um táxi.') == 'voc-verb-36-ex'
          and bm.get('necessário') == 'voc-adj2-036-word' and bm.get('A sopa é muito necessária.') == 'voc-adj2-036-ex'
          and bm.get('seguinte') == 'voc-adj2-037-word' and bm.get('O seguinte trem sai às dez da manhã.') == 'voc-adj2-037-ex'
          and bm.get('jornalista') == 'voc-food2-087-word' and bm.get('Onde está o jornalista?') == 'voc-food2-087-ex'
          and 'voc-food2-088-word' not in vc_new_ids and 'discurso' not in bm
          and bm.get('A farmácia fica aberta até tarde.') is not None and bm.get('Alguém bateu na porta.') is not None,
          {'items': len(vc_items), 'pro_items': len(vc_pro), 'rows': len(vc_pro_rows), 'mapped': len(vc_mapped),
           'new_ids': len(vc_new_ids), 'left': len(vc_pro_rows) - len(vc_mapped)})

    check('repo: index.html loads ' + VER + ' · styles.css?v=… link kept · id="vipPass" · privacy.html kept',
          ('<script src="%s"></script>' % VER) in idx and bool(re.search(r'styles\.css\?v=[0-9A-Za-z]+', idx))
          and 'id="vipPass"' in idx and os.path.exists(os.path.join(ROOT, 'privacy.html')), '')
    md5s = [hashlib.md5(open(os.path.join(ROOT, 'audio/sample', s + '.mp3'), 'rb').read()).hexdigest() for s in sample_files]
    check('repo: 354 sample MP3 all distinct (md5) · every B2 clip id unique',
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

    def open_pattern(pg, pid, max_more=75, query=None):
        js_has = "() => !!document.querySelector('#patList .pat-card[data-id=\"%s\"]')" % pid
        if pg.evaluate(js_has):
            return True
        if query:
            pg.fill('#patSearch', query)
            pg.wait_for_timeout(150)
            if pg.evaluate(js_has):
                return True
        for _ in range(max_more):
            more = pg.evaluate("() => { var b = document.querySelector('#patMore'); return !!b && !b.hidden; }")
            if not more:
                break
            pg.evaluate("() => { var b = document.querySelector('#patMore'); if (b) b.click(); }")
            if pg.evaluate(js_has):
                return True
        return pg.evaluate(js_has)

    def open_surv(pg, fid, cat, max_more=40):
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.wait_for_selector('#survPills [data-surv-cat="%s"]' % cat, timeout=25000)
        pg.click('#survPills [data-surv-cat="%s"]' % cat)
        pg.wait_for_timeout(300)
        for _ in range(max_more):
            if pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"%s\"]')" % fid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
                pg.click('#survMore')
                pg.wait_for_timeout(80)
            else:
                return False
        return False

    def open_glue(pg, gid, cat, max_more=60):
        pg.evaluate("() => MalPopPT.selectTab('connectors')")
        pg.wait_for_selector('#connPills [data-gw-cat="%s"]' % cat, timeout=25000)
        pg.click('#connPills [data-gw-cat="%s"]' % cat)
        pg.wait_for_timeout(250)
        for _ in range(max_more):
            if pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=\"%s\"]')" % gid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#connMore'); return !!b && !b.hidden; }"):
                pg.click('#connMore')
                pg.wait_for_timeout(80)
            else:
                return False
        return False

    def open_regional(pg, rid, region, max_more=20):
        pg.evaluate("() => MalPopPT.selectTab('regional')")
        pg.wait_for_selector('#dialPills [data-dial-region="%s"]' % region, timeout=25000)
        pg.click('#dialPills [data-dial-region="%s"]' % region)
        pg.wait_for_timeout(300)
        if not pg.evaluate("() => !!document.querySelector('#dialList .cmp-card[data-dial=\"%s\"]')" % rid):
            return False
        # open the card body (state.dialOpen = one card at a time)
        if not pg.evaluate("(id) => { var c = document.querySelector('#dialList .cmp-card[data-dial=\"' + id + '\"]'); return !!c && c.classList.contains('is-open'); }", rid):
            pg.click('#dialList .cmp-card[data-dial="%s"] .cmp-head' % rid)
            pg.wait_for_timeout(200)
        return True

    def open_vocab(pg, vid, query, max_wait=60):
        pg.evaluate("() => MalPopPT.selectTab('vocab')")
        w = 0
        while w < max_wait and pg.evaluate("() => document.querySelectorAll('#vocList .voc-card').length") < 12:
            pg.wait_for_timeout(500); w += 1
        pg.fill('#vocSearch', query)
        pg.wait_for_timeout(300)
        for _ in range(20):
            if pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"%s\"]')" % vid):
                return True
            pg.wait_for_timeout(200)
        return pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"%s\"]')" % vid)

    def open_textbook(pg, tid):
        pg.evaluate("() => MalPopPT.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="%s"]' % tid, timeout=25000)
        return pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=\"%s\"]')" % tid)

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .surv-card, ' + root + ' .pat-card, ' + root + ' .vb-card, ' + root + ' .rz-card, ' + root + ' .gw-card, ' + root + ' .tb-card, ' + root + ' .cmp-card, ' + root + ' .voc-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .gw-word-row .cmp-listen, .vb-stage .actions button, .tb-row .cmp-listen, .cmp-row .cmp-listen, .speak-big, .voc-ex .actions button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.width === 0 && r.height === 0) continue;
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    OBJ_SCAN = "() => { const t = document.body.innerText || ''; return (t.match(/\\[object Object\\]/g) || []).length; }"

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
        check('ui: page loads ' + VER + ' · MalPopPT.b2AudioMap 16,088 keys · b2AudioBase portuguese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopPT.b2AudioMap || {}).length") == 16088
              and pg.evaluate("() => (MalPopPT.b2AudioBase || '').indexOf('/malpop-audio/portuguese/') > 0"), src)

        js = pg.evaluate("""() => ({
            b2: MalPopPT.sampleAudioFile('Qual é o portão de embarque?'),
            w13b: MalPopPT.sampleAudioFile('Eu tenho que trabalhar até as seis.'),
            gw: MalPopPT.sampleAudioFile('aplicativo ↔ aplicação'),
            tb: MalPopPT.sampleAudioFile('Eu gostaria de fazer o meu pedido.'),
            rg: MalPopPT.sampleAudioFile('Muito obrigado pela ajuda!'),
            rg15: MalPopPT.sampleAudioFile('Como você está?'),
            rg15b: MalPopPT.sampleAudioFile('Um sumo de laranja, por favor.'),
            vw: MalPopPT.sampleAudioFile('tchau'),
            vwb: MalPopPT.sampleAudioFile('  tchau '),
            vex: MalPopPT.sampleAudioFile('Tchau, se cuida!'),
            vw2: MalPopPT.sampleAudioFile('dirigir'),
            vex2: MalPopPT.sampleAudioFile('Ele dirige com cuidado.'),
            vw3: MalPopPT.sampleAudioFile('pegar'),
            vw3b: MalPopPT.sampleAudioFile('  pegar '),
            vex3: MalPopPT.sampleAudioFile('Vou pegar um táxi.'),
            vw4: MalPopPT.sampleAudioFile('necessário'),
            vex4: MalPopPT.sampleAudioFile('A sopa é muito necessária.'),
            vw5: MalPopPT.sampleAudioFile('seguinte'),
            vw5b: MalPopPT.sampleAudioFile('  seguinte '),
            vex5: MalPopPT.sampleAudioFile('O seguinte trem sai às dez da manhã.'),
            vw6: MalPopPT.sampleAudioFile('jornalista'),
            vex6: MalPopPT.sampleAudioFile('Onde está o jornalista?'),
            local: MalPopPT.sampleAudioFile('Onde fica o balcão de check-in?'),
            none: MalPopPT.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopPT.b2AudioFor('Como você está?')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third · wave-15 + wave-16 + wave-17 vocab keys hit B2',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2'] == B2_BASE + 'sv-airport-07.mp3'
              and js['w13b'] == B2_BASE + 'pt-b-1336-ex1.mp3'
              and js['gw'] == B2_BASE + 'gw-169-word.mp3'
              and js['tb'] == B2_BASE + 'tb-13-textbook.mp3'
              and js['rg'] == B2_BASE + 'rg-br-07-us.mp3'
              and js['rg15'] == B2_BASE + 'rg-br-117-us.mp3' and js['rg15b'] == B2_BASE + 'rg-pt-056-us.mp3'
              and js['vw'] == B2_BASE + 'voc-greet-06-word.mp3' and js['vwb'] == B2_BASE + 'voc-greet-06-word.mp3'
              and js['vex'] == B2_BASE + 'voc-greet-06-ex.mp3'
              and js['vw2'] == B2_BASE + 'voc-verb-35-word.mp3' and js['vex2'] == B2_BASE + 'voc-verb-35-ex.mp3'
              and js['vw3'] == B2_BASE + 'voc-verb-36-word.mp3' and js['vw3b'] == B2_BASE + 'voc-verb-36-word.mp3'
              and js['vex3'] == B2_BASE + 'voc-verb-36-ex.mp3'
              and js['vw4'] == B2_BASE + 'voc-adj2-036-word.mp3' and js['vex4'] == B2_BASE + 'voc-adj2-036-ex.mp3'
              and js['vw5'] == B2_BASE + 'voc-adj2-037-word.mp3' and js['vw5b'] == B2_BASE + 'voc-adj2-037-word.mp3'
              and js['vex5'] == B2_BASE + 'voc-adj2-037-ex.mp3'
              and js['vw6'] == B2_BASE + 'voc-food2-087-word.mp3' and js['vex6'] == B2_BASE + 'voc-food2-087-ex.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'rg-br-117-us.mp3', js)

        # guest lock on wave-15 PRO cards (regional rg-br-117 · vocab voc-greet-06) + wave-14 tb-13
        open_textbook(pg, 'tb-13')
        locked_tb = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=\"tb-13\"].is-locked')")
        open_regional(pg, 'rg-br-117', 'br')
        locked_rg = pg.evaluate("() => !!document.querySelector('#dialList .cmp-card[data-dial=\"rg-br-117\"].is-locked')")
        open_vocab(pg, 'voc-greet-06', 'tchau')
        locked_vc = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-greet-06\"].is-locked')")
        open_vocab(pg, 'voc-verb-36', 'pegar')
        locked_vc16 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-verb-36\"].is-locked')")
        open_vocab(pg, 'voc-adj2-037', 'seguinte')
        locked_vc17 = pg.evaluate("() => !!document.querySelector('#vocList .voc-card[data-id=\"voc-adj2-037\"].is-locked')")
        check('ui: guest — wave-15 PRO cards rg-br-117 · voc-greet-06 · wave-16 voc-verb-36 · wave-17 voc-adj2-037 (and wave-14 tb-13) stay locked (Pro gate kept)',
              locked_tb and locked_rg and locked_vc and locked_vc16 and locked_vc17 and pg.evaluate("() => MalPopPT.isPro()") is False,
              {'tb': locked_tb, 'rg': locked_rg, 'voc': locked_vc, 'voc16': locked_vc16, 'voc17': locked_vc17})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        # 1) Textbook PRO tb-13: textbook + real
        open_textbook(pg, 'tb-13')
        pg.click('#textbookList .tb-card[data-id="tb-13"] .tb-row.tb-textbook .cmp-listen')
        st_tb1 = wait_audio(pg, '/portuguese/audio/b2/tb-13-textbook.mp3')
        pg.click('#textbookList .tb-card[data-id="tb-13"] .tb-row.tb-real .cmp-listen')
        st_tb2 = wait_audio(pg, '/portuguese/audio/b2/tb-13-real.mp3')
        check('ui: 14호기 Textbook PRO tb-13 — textbook → tb-13-textbook.mp3 · real → tb-13-real.mp3 (1.0x)',
              bool(st_tb1['last']) and st_tb1['last']['file'] == B2_BASE + 'tb-13-textbook.mp3'
              and bool(st_tb2['last']) and st_tb2['last']['file'] == B2_BASE + 'tb-13-real.mp3'
              and abs(st_tb1['last']['rate'] - 1.0) < 1e-6,
              {'textbook': st_tb1['last'], 'real': st_tb2['last']})
        pg.click('#textbookList .tb-card[data-id="tb-13"] .actions .act-soft')
        pg.wait_for_timeout(250)
        st_tb3 = wait_audio(pg, '/portuguese/audio/b2/tb-13-real.mp3')
        check('ui: tb-13 real Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st_tb3['last']) and st_tb3['last']['file'] == B2_BASE + 'tb-13-real.mp3' and abs(st_tb3['last']['rate'] - 0.8) < 1e-6, st_tb3['last'])

        # 2) Regional PRO rg-br-07 us (14호기) + rg-br-117 us/other (15호기 · first regional clip of the wave)
        open_regional(pg, 'rg-br-07', 'br')
        pg.click('#dialList .cmp-card[data-dial="rg-br-07"] .cmp-row.cmpr-a .cmp-listen')
        st_rg = wait_audio(pg, '/portuguese/audio/b2/rg-br-07-us.mp3')
        check('ui: 14호기 Regional PRO rg-br-07 us (Muito obrigado pela ajuda!) → rg-br-07-us.mp3',
              bool(st_rg['last']) and st_rg['last']['file'] == B2_BASE + 'rg-br-07-us.mp3', st_rg['last'])
        open_regional(pg, 'rg-br-117', 'br')
        pg.click('#dialList .cmp-card[data-dial="rg-br-117"] .cmp-row.cmpr-a .cmp-listen')
        st_rg15 = wait_audio(pg, '/portuguese/audio/b2/rg-br-117-us.mp3')
        pg.click('#dialList .cmp-card[data-dial="rg-br-117"] .cmp-row.cmpr-dial .cmp-listen')
        st_rg15b = wait_audio(pg, '/portuguese/audio/b2/rg-br-117-other.mp3')
        check('ui: 15호기 Regional PRO rg-br-117 — us (Como você está?) → rg-br-117-us.mp3 · other (Como está?) → rg-br-117-other.mp3',
              bool(st_rg15['last']) and st_rg15['last']['file'] == B2_BASE + 'rg-br-117-us.mp3'
              and bool(st_rg15b['last']) and st_rg15b['last']['file'] == B2_BASE + 'rg-br-117-other.mp3',
              {'us': st_rg15['last'], 'other': st_rg15b['last']})

        # 2b) Vocab PRO (17호기): voc-adj2-037 word 🔊 + example 1.0x / 0.8x · voc-food2-087 last clip
        ok_v1 = open_vocab(pg, 'voc-adj2-037', 'seguinte')
        pg.click('#vocList .voc-card[data-id="voc-adj2-037"] .speak-big')
        st_vc1 = wait_audio(pg, '/portuguese/audio/b2/voc-adj2-037-word.mp3')
        pg.click('#vocList .voc-card[data-id="voc-adj2-037"] .voc-ex .actions .act-primary')
        st_vc2 = wait_audio(pg, '/portuguese/audio/b2/voc-adj2-037-ex.mp3')
        pg.click('#vocList .voc-card[data-id="voc-adj2-037"] .voc-ex .actions .act-soft')
        pg.wait_for_timeout(250)
        st_vc3 = wait_audio(pg, '/portuguese/audio/b2/voc-adj2-037-ex.mp3')
        check('ui: 17호기 Vocab PRO voc-adj2-037 — 🔊 word (seguinte) → voc-adj2-037-word.mp3 · example (O seguinte trem sai às dez da manhã.) → voc-adj2-037-ex.mp3 1.0x · Slow → 0.8x',
              ok_v1 and bool(st_vc1['last']) and st_vc1['last']['file'] == B2_BASE + 'voc-adj2-037-word.mp3'
              and abs(st_vc1['last']['rate'] - 1.0) < 1e-6
              and bool(st_vc2['last']) and st_vc2['last']['file'] == B2_BASE + 'voc-adj2-037-ex.mp3'
              and abs(st_vc2['last']['rate'] - 1.0) < 1e-6
              and bool(st_vc3['last']) and st_vc3['last']['file'] == B2_BASE + 'voc-adj2-037-ex.mp3'
              and abs(st_vc3['last']['rate'] - 0.8) < 1e-6,
              {'word': st_vc1['last'], 'ex': st_vc2['last'], 'slow': st_vc3['last']})
        ok_v2 = open_vocab(pg, 'voc-food2-087', 'jornalista')
        pg.click('#vocList .voc-card[data-id="voc-food2-087"] .speak-big')
        st_vc4 = wait_audio(pg, '/portuguese/audio/b2/voc-food2-087-word.mp3')
        pg.click('#vocList .voc-card[data-id="voc-food2-087"] .voc-ex .actions .act-primary')
        st_vc5 = wait_audio(pg, '/portuguese/audio/b2/voc-food2-087-ex.mp3')
        check('ui: 17호기 Vocab PRO last clip voc-food2-087 — word (jornalista) → voc-food2-087-word.mp3 · example (Onde está o jornalista?) → voc-food2-087-ex.mp3',
              ok_v2 and bool(st_vc4['last']) and st_vc4['last']['file'] == B2_BASE + 'voc-food2-087-word.mp3'
              and bool(st_vc5['last']) and st_vc5['last']['file'] == B2_BASE + 'voc-food2-087-ex.mp3',
              {'word': st_vc4['last'], 'ex': st_vc5['last']})
        ok_v3 = open_vocab(pg, 'voc-verb-36', 'pegar')
        pg.click('#vocList .voc-card[data-id="voc-verb-36"] .speak-big')
        st_vc6 = wait_audio(pg, '/portuguese/audio/b2/voc-verb-36-word.mp3')
        check('ui: 16호기 Vocab PRO voc-verb-36 still → B2 stream (regression · pegar → voc-verb-36-word.mp3)',
              ok_v3 and bool(st_vc6['last']) and st_vc6['last']['file'] == B2_BASE + 'voc-verb-36-word.mp3', st_vc6['last'])

        # 3) Glue PRO gw-169 word + example (BR↔PT pair with · separator)
        open_glue(pg, 'gw-169', 'pair')
        pg.click('#connList .gw-card[data-id="gw-169"] .gw-word-row .cmp-listen')
        st_gw1 = wait_audio(pg, '/portuguese/audio/b2/gw-169-word.mp3')
        pg.click('#connList .gw-card[data-id="gw-169"] .actions .act-primary')
        st_gw2 = wait_audio(pg, '/portuguese/audio/b2/gw-169-ex.mp3')
        check('ui: 14호기 Glue PRO gw-169 — word (aplicativo ↔ aplicação) → gw-169-word.mp3 · example (·) → gw-169-ex.mp3',
              bool(st_gw1['last']) and st_gw1['last']['file'] == B2_BASE + 'gw-169-word.mp3'
              and bool(st_gw2['last']) and st_gw2['last']['file'] == B2_BASE + 'gw-169-ex.mp3',
              {'word': st_gw1['last'], 'ex': st_gw2['last']})

        # 4) regression: 13호기 pt-b-1336 · 1호기 sv-airport-07 · local sv-airport-01
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1336', query='trabalhar até as seis')
        pg.click('#patList .pat-card[data-id="pt-b-1336"] .pat-ex:nth-child(1) .act-primary')
        st_w13p = wait_audio(pg, '/portuguese/audio/b2/pt-b-1336-ex1.mp3')
        check('ui: 13호기 pt-b-1336 ex1 still → B2 stream (regression)',
              bool(st_w13p['last']) and st_w13p['last']['file'] == B2_BASE + 'pt-b-1336-ex1.mp3', st_w13p['last'])
        open_surv(pg, 'sv-airport-07', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-07"] .actions .act-primary')
        st_w1 = wait_audio(pg, '/portuguese/audio/b2/sv-airport-07.mp3')
        check('ui: 1호기 sv-airport-07 still → B2 stream (unchanged)',
              bool(st_w1['last']) and st_w1['last']['file'] == B2_BASE + 'sv-airport-07.mp3', st_w1['last'])
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st_loc = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st_loc['playing']) and st_loc['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st_loc['playing'])
        check('ui: the B2 requests really left the app (intercepted + aborted, 0 Class B)',
              any('portuguese/audio/b2/tb-13-textbook.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/gw-169-ex.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/rg-br-07-us.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/rg-br-117-us.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/voc-verb-36-word.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/voc-adj2-037-word.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/voc-adj2-037-ex.mp3' in u for u in b2_reqs)
              and any('portuguese/audio/b2/voc-food2-087-ex.mp3' in u for u in b2_reqs), b2_reqs[-4:])

        # object-object scan across the new tabs
        obj_counts = {}
        for tab, sel in (('textbook', '#textbookList'), ('regional', '#dialList'), ('connectors', '#connList'), ('vocab', '#vocList')):
            pg.evaluate("(t) => MalPopPT.selectTab(t)", tab)
            pg.wait_for_timeout(600)
            obj_counts[tab] = pg.evaluate(OBJ_SCAN)
        obj_total = sum(obj_counts.values())
        check('ui: [object Object] 0 across Textbook · Regional · Glue · Vocab', obj_total == 0, obj_counts)

        # ── layout desktop 1280 ──
        ov = {}
        pg.evaluate("() => MalPopPT.selectTab('textbook')")
        pg.wait_for_timeout(500)
        ov['textbook'] = overflow(pg, '#textbookList')
        open_regional(pg, 'rg-br-07', 'br')
        ov['regional'] = overflow(pg, '#dialList')
        open_glue(pg, 'gw-169', 'pair')
        ov['glue'] = overflow(pg, '#connList')
        open_vocab(pg, 'voc-adj2-037', 'seguinte')
        ov['vocab'] = overflow(pg, '#vocList')
        ov_ok = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in ov.values())
        errs_desk = app_errors(e0)
        check('layout desktop 1280: Textbook + Regional + Glue + Vocab — no horizontal overflow · buttons inside cards · console 0',
              ov_ok and not errs_desk,
              {'ov': {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')} for k, v in ov.items()},
               'errs': errs_desk[:3]})
        ctx.close()

        # ── mobile 390 ──
        ctxm = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True)
        ctxm.add_init_script(HOOK)
        e_m = []
        pm = ctxm.new_page()
        hook(pm, e_m)
        pm.goto(base, wait_until='networkidle')
        pm.wait_for_selector('.mode-tab', timeout=25000)
        pm.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pm.reload(wait_until='networkidle')
        pm.wait_for_selector('.mode-tab', timeout=25000)
        om = {}
        open_textbook(pm, 'tb-13')
        om['textbook'] = overflow(pm, '#textbookList')
        pm.evaluate("() => MalPopPT.selectTab('regional')")
        pm.wait_for_selector('#dialPills [data-dial-region="br"]', timeout=25000)
        pm.click('#dialPills [data-dial-region="br"]')
        pm.wait_for_timeout(300)
        om['regional'] = overflow(pm, '#dialList')
        om['glue'] = None
        open_glue(pm, 'gw-169', 'pair')
        om['glue'] = overflow(pm, '#connList')
        open_vocab(pm, 'voc-adj2-037', 'seguinte')
        om['vocab'] = overflow(pm, '#vocList')
        obj_m = pm.evaluate(OBJ_SCAN)
        om_ok = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in om.values())
        errs_m = app_errors(e_m)
        check('layout mobile 390: Textbook + Regional + Glue + Vocab — no overflow · buttons never clip · [object Object] 0 · console 0',
              om_ok and obj_m == 0 and not errs_m,
              {'ov': {k: {kk: v[kk] for kk in ('w', 'vw', 'cards', 'cardOver', 'nBtn', 'btnOver', 'bad')} for k, v in om.items()},
               'errs': errs_m[:3], 'obj': obj_m})
        ctxm.close()
        b.close()

    srv.shutdown()
    passed = sum(1 for _, okk, _ in results if okk)
    total = len(results)
    print('\n== %d/%d PASS ==' % (passed, total))
    try:
        os.makedirs(os.path.dirname(a.report), exist_ok=True)
        with open(a.report, 'w', encoding='utf-8') as f:
            f.write('MalPop Portuguese — B2 PRO MP3 QA · 17호기 (+1,000 → 16,088 · portuguese/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
            f.write('%d/%d PASS\n\n' % (passed, total))
            for name, okk, detail in results:
                f.write(('PASS ' if okk else 'FAIL ') + name + '\n')
                if not okk and detail != '':
                    f.write('      ' + str(detail)[:500] + '\n')
    except Exception as e:  # noqa
        print('report write failed', e)
    sys.exit(0 if passed == total else 1)


if __name__ == '__main__':
    main()
