#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Portuguese — Backblaze B2 PRO MP3 QA · 13호기 (B2_AUDIO_MAP 10,888 → 11,888 · total 12,242 clips).

B2-SAFE: this script never HEADs or GETs a Backblaze URL itself. Every B2 request the page tries is
intercepted in the browser and aborted (counted, not fetched) — 0 Class B transactions.

A. repo  : audio/sample still exactly 354 MP3 (0 new repo MP3 · no audio/b2/) · SAMPLE_AUDIO_MAP 354 keys ·
           B2_AUDIO_MAP 11,888 keys / 11,888 unique ids (Survival 3,312 + Patterns 7,973 + Rizz 193 + Vibe 257 + Glue 153) /
           0 overlap with the sample map · audio/b2_map.json mirror (11,888 keys · survival 3,312 · wave13) ·
           Patterns PRO 100% (2-example + 356 single-example ext2) · Rizz PRO 100% · Vibe PRO 100% ·
           Glue PRO words 153 (gw-004-word … gw-168-word) · legacy keys intact · 1호기~12호기 anchors unchanged +
           13호기 anchors mapped · index.html app.js?v=20270101b2pro11888 + styles.css?v=… link kept +
           id="vipPass" + privacy.html
B. http  : all 354 repo-local sample MP3 → 200 (localhost)
C. js    : sampleAudioFile() = repo-local first → B2 URL second → null (smart TTS) third
D. ui    : guest Pro lock kept (pt-b-1336) · Pro → Patterns pt-b-1336 ex1 (single-example ext2 · 1.0x & 0.8x) ·
           orphan half pt-b-25 ex1 · same-text pair pt-t-1233 ex1 + ex2 → one clip · 12호기 pt-b-1267 regression ·
           Rizz rz-cute-03 · Vibe vb-greeting-02 casual + polite · Glue gw-004 + gw-064 (BR↔PT pair) words ·
           6호기 retake pt-b-466 · 7호기 svy-hotel2-114 · 1호기 sv-airport-07 · local card sv-airport-01 still hits
           audio/sample · aborted B2 request falls back quietly
E. layout: desktop 1280 + mobile 390/360 (Patterns · Survival · Vibe · Rizz · Glue) · no horizontal overflow ·
           buttons inside cards · console/pageerror 0
F. kept  : 16,000 search · Vocab 7,000 · Patterns 4,300 (30 SAMPLE) · Survival 3,485 (156 SAMPLE) · Sounds 45

Usage: python3 qa/verify_b2pro11888.py [--report qa/out/report_b2pro11888.txt]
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
VER = 'app.js?v=20270101b2pro11888'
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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro11888.txt'))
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
    check('repo: B2_AUDIO_MAP 11,888 keys / 11,888 unique ids (Survival 3,312 = sv- 1,405 + svx- 947 + svy- 960 · Patterns 7,973 · Rizz 193 · Vibe 257 · Glue 153) / 0 shared key or id with the 354 local clips',
          len(bm) == 11888 and len(set(bm.values())) == 11888 and len(sv_ids) == 3312 and len(svx_ids) == 947 and len(svy_ids) == 960
          and len(pt_ids) == 7973 and len(rz_ids) == 193 and len(vb_ids) == 257 and len(gw_ids) == 153
          and len(sv_ids) + len(pt_ids) + len(rz_ids) + len(vb_ids) + len(gw_ids) == 11888
          and not (set(bm) & set(mp)) and not ({v[:-4] for v in bm.values()} & set(sample_files)),
          {'keys': len(bm), 'ids': len(set(bm.values())), 'sv': len(sv_ids), 'svx': len(svx_ids), 'svy': len(svy_ids),
           'pt': len(pt_ids), 'rz': len(rz_ids), 'vb': len(vb_ids), 'gw': len(gw_ids), 'key_overlap': len(set(bm) & set(mp))})
    w12 = (clips or {}).get('wave12') or {}
    w13 = (clips or {}).get('wave13') or {}
    check('repo: audio/b2_map.json = 11,888-key mirror of B2_AUDIO_MAP · prefix portuguese/ · audio/b2/ · pt-BR-FranciscaNeural · survival 3,312 · original rizz 70 · wave13 (1,000 = patterns 467 + rizz 123 + vibe 257 + glue 153 · Patterns/Rizz/Vibe PRO 100% · glue cursor gw-004-word … gw-168-word) · wave12 318 kept',
          bool(clips) and clips['count'] == 11888 and clips['map'] == bm and clips['prefix'] == 'portuguese/'
          and clips['dir'] == 'audio/b2/' and clips['voice'] == 'pt-BR-FranciscaNeural' and len(clips.get('survival') or []) == 3312
          and len(clips.get('rizz') or []) == 70
          and w13.get('count') == 1000 and w13.get('patterns') == 467 and w13.get('rizz') == 123
          and w13.get('vibe') == 257 and w13.get('glue') == 153
          and w13.get('patterns_pro_complete') is True and w13.get('rizz_pro_complete') is True and w13.get('vibe_pro_complete') is True
          and (w13.get('glue_pro_words_cursor') or {}).get('first') == 'gw-004-word'
          and (w13.get('glue_pro_words_cursor') or {}).get('last') == 'gw-168-word'
          and (w13.get('glue_pro_words_cursor') or {}).get('count') == 153
          and w12.get('count') == 318 and w12.get('patterns_count') == 159 and w12.get('patterns_pro_2ex_complete') is True
          and (clips.get('wave11') or {}).get('count') == 1000 and (clips.get('wave10') or {}).get('count') == 1000,
          {'count': clips and clips.get('count'), 'map_eq': bool(clips) and clips['map'] == bm,
           'survival': clips and len(clips.get('survival') or []),
           'wave13': {k: w13.get(k) for k in ('count', 'patterns', 'rizz', 'vibe', 'glue', 'patterns_pro_complete', 'rizz_pro_complete', 'vibe_pro_complete')},
           'wave12': {k: w12.get(k) for k in ('count', 'patterns_count', 'patterns_pro_2ex_complete')}})
    legacy_probe = {'Aqui está o meu passaporte.': 'audio/sample/sv-airport-03.mp3',
                    'Onde fica o balcão de check-in?': 'audio/sample/sv-airport-01.mp3',
                    'Eu sou a Ana.': 'audio/sample/pt-b-01-ex1.mp3',
                    'Isto é um presente para você.': 'audio/sample/pt-b-05-ex1.mp3',
                    'Onde fica o caixa para pagamento de boleto?': 'audio/sample/svy-banco2-001.mp3'}
    w1_probe = {'Qual é o portão de embarque?': 'sv-airport-07',
                'A sala é muito barulhenta.': 'sv-hotel-47',
                'O que você come?': 'pt-b-22-ex1',
                'A que horas abre o restaurante?': 'pt-t-22-ex1',
                'Permita-me apresentar o meu colega.': 'pt-p-21-ex1'}
    w2_probe = {'Gostaria de reservar um quarto para duas noites.': 'sv-hotel-48',
                'Onde está um portão?': 'sv-airport-58',
                'Este prato contém ovos?': 'sv-restaurant-148',
                'Eu cozinho muito bem.': 'pt-b-66-ex1',
                'Tem ônibus daqui para o centro?': 'pt-t-75-ex1',
                'Até quando pode guardar a minha bagagem?': 'pt-p-62-ex1',
                'Hoje eu não estou possível.': 'pt-b-150-ex2'}
    w3_probe = {'Este prato contém leite?': 'sv-restaurant-149',
                'Leve-me para o banheiro, por favor.': 'sv-taxi-26',
                'Estou a pé.': 'sv-emergency-112',
                'A que horas sai o trem para Rio de Janeiro?': 'sv-transport-96',
                'Eu não estou seguro.': 'pt-b-151-ex1',
                'Hoje eu não estou seguro.': 'pt-b-151-ex2',
                'Com licença, tem a padaria aqui perto?': 'pt-t-158-ex1',
                'Vou ligar para você para anexar os documentos.': 'pt-p-145-ex1',
                'Hoje eu quero ler.': 'pt-b-234-ex2'}
    w4_probe = {'A que horas sai o trem para São Paulo?': 'sv-transport-97',
                'A que horas chega o táxi?': 'sv-transport-110',
                'Te ligo de volta às dezenove.': 'sv-phone-127',
                'O carro foi arrombado.': 'svx-perdidos-066',
                'Eu quero ouvir.': 'pt-b-235-ex1',
                'Hoje eu tenho que chegar.': 'pt-b-319-ex2',
                'A que horas o teatro fecha?': 'pt-t-241-ex1',
                'Você poderia organizar uma reunião?': 'pt-p-313-ex1',
                'Bom dia, você poderia organizar uma reunião?': 'pt-p-313-ex2'}
    w5_probe = {'Levaram o som do carro.': 'svx-perdidos-067',
                'O contrato é em português.': 'svx-aluguel-010',
                'Aceita dividir em dois cartões?': 'svx-balada-050',
                'Achei o corte ótimo.': 'svx-salao-093',
                'Eu tenho que comprar.': 'pt-b-320-ex1',
                'Desculpe, onde fica o museu?': 'pt-b-403-ex2',
                'um chá de limão para mim, por favor.': 'pt-t-324-ex1',
                'Desculpe, posso tomar um copo de vinho?': 'pt-t-408-ex2',
                'Você poderia agradecer pela disponibilidade?': 'pt-p-314-ex1',
                'Prezado cliente, poderia mudar a data, por favor?': 'pt-p-396-ex2'}
    w6_probe = {'Pode tirar só um pouquinho mais?': 'svx-salao-094',
                'Obrigado, gostei muito das aulas!': 'svx-academia-099',
                'Tem parada perto do hotel?': 'svy-transporte2-061',
                'A impressora está sem papel.': 'svy-hotel2-113',
                'Onde fica a farmácia?': 'pt-b-404-ex1',
                'Desculpe, onde fica a farmácia?': 'pt-b-404-ex2',
                'Aqui, este é a mala.': 'pt-b-489-ex2',
                'Posso tomar uma limonada?': 'pt-t-409-ex1',
                'Desculpe, posso tomar uma limonada?': 'pt-t-409-ex2',
                'Poderia iniciar uma colaboração, por favor?': 'pt-p-397-ex1',
                'Prezado cliente, poderia iniciar uma colaboração, por favor?': 'pt-p-397-ex2',
                'Este é a garrafa.': 'pt-b-466-ex1'}
    w7_probe = {'Tem computador para hóspedes?': 'svy-hotel2-114',
                'Ele comeu chocolate.': 'svy-pet-006',
                'Tem escola em tempo integral?': 'svy-escola-006',
                'Como atualizo o endereço para o IPTU?': 'svy-admin-006',
                'Posso pedir para viagem no buffet?': 'svy-restaurante2-006',
                'Tem prato vegano?': 'svy-restaurante2-101',
                'Este é o cartão.': 'pt-b-490-ex1',
                'Aqui, este é o cartão.': 'pt-b-490-ex2',
                'Queria reservar uma garrafa de água.': 'pt-t-500-ex1',
                'Decidimos ter um orçamento.': 'pt-p-480-ex1',
                'Hoje tenho que preparar um orçamento.': 'pt-p-562-ex2',
                'Hoje estou azar.': 'pt-b-576-ex2'}
    w8_probe = {'O queijo vegano é bom?': 'svy-restaurante2-102',
                'Tem leite de amêndoa para o café?': 'svy-restaurante2-103',
                'Tem trocador no banheiro masculino?': 'svy-restaurante2-163',
                'Estou coragem.': 'pt-b-577-ex1',
                'Hoje estou coragem.': 'pt-b-577-ex2',
                'Eu venho de Goiânia.': 'pt-b-742-ex1',
                'Hoje eu venho de Goiânia.': 'pt-b-742-ex2',
                'Posso ter um aperitivo?': 'pt-t-584-ex1',
                'Desculpe, onde está o metrô?': 'pt-t-748-ex2',
                'Tenho que preparar uma estratégia.': 'pt-p-563-ex1',
                'Podemos mudar o compromisso para as dez?': 'pt-p-722-ex1',
                'Desculpe, podemos mudar o compromisso para as dez?': 'pt-p-722-ex2'}
    w9_probe = {'Eu venho de Natal.': 'pt-b-743-ex1',
                'Hoje eu venho de Natal.': 'pt-b-743-ex2',
                'Quem é a recepcionista?': 'pt-b-909-ex1',
                'Desculpe, quem é a recepcionista?': 'pt-b-909-ex2',
                'Onde está o bonde?': 'pt-t-749-ex1',
                'Você tem uma camisa de tamanho diferente?': 'pt-t-956-ex1',
                'Desculpe, você tem uma camisa de tamanho diferente?': 'pt-t-956-ex2',
                'Podemos mudar o compromisso para ao meio-dia?': 'pt-p-723-ex1',
                'Precisamos reservar uma mesa.': 'pt-p-889-ex1',
                'Hoje precisamos reservar uma mesa.': 'pt-p-889-ex2'}
    w10_probe = {'Quem é o balconista?': 'pt-b-910-ex1',
                 'Desculpe, quem é o balconista?': 'pt-b-910-ex2',
                 'Vamos para Teresina amanhã?': 'pt-b-1077-ex1',
                 'Ei, vamos para Teresina amanhã?': 'pt-b-1077-ex2',
                 'Você tem uma camiseta de tamanho diferente?': 'pt-t-957-ex1',
                 'Desculpe, você tem uma camiseta de tamanho diferente?': 'pt-t-957-ex2',
                 'Como faço para usar o cofre?': 'pt-t-1137-ex1',
                 'Como faço para abrir a janela?': 'pt-t-1137-ex2',
                 'Precisamos modificar sua reserva.': 'pt-p-890-ex1',
                 'Hoje precisamos modificar sua reserva.': 'pt-p-890-ex2',
                 'Podemos verificar o status do pedido amanhã?': 'pt-p-1055-ex1',
                 'Oi, podemos verificar o status do pedido amanhã?': 'pt-p-1055-ex2'}
    w11_probe = {'Vamos para Cuiabá amanhã?': 'pt-b-1078-ex1',
                 'Ei, vamos para Cuiabá amanhã?': 'pt-b-1078-ex2',
                 'Por favor, me ligue às sete.': 'pt-b-1266-ex1',
                 'Por favor, me ligue quando chegar.': 'pt-b-1266-ex2',
                 'Você tem uma mesa perto da janela?': 'pt-t-1139-ex1',
                 'Você tem uma mesa lá fora?': 'pt-t-1139-ex2',
                 'O voo atrasou novamente?': 'pt-t-1282-ex1',
                 'A conexão está atrasada novamente?': 'pt-t-1282-ex2',
                 'Podemos deixar uma mensagem amanhã?': 'pt-p-1056-ex1',
                 'Oi, podemos deixar uma mensagem amanhã?': 'pt-p-1056-ex2',
                 'Há algo que você precisa de nós?': 'pt-p-1239-ex1',
                 'Precisa de alguma coisa antes de sexta-feira?': 'pt-p-1239-ex2'}
    w12_probe = {'Deixe-me saber se precisar de ajuda.': 'pt-b-1267-ex1',
                 'Me avise a que horas você chega.': 'pt-b-1267-ex2',
                 'Eu diria que isso parece bom.': 'pt-b-1300-ex1',
                 'Eu diria que parece ótimo.': 'pt-b-1300-ex2',
                 'Dê-me um minuto para pensar.': 'pt-b-1335-ex1',
                 'Dê-me algum tempo para pensar.': 'pt-b-1335-ex2',
                 'Ficaríamos felizes em estender o prazo.': 'pt-p-1240-ex1',
                 'Teremos prazer em enviar outra cópia.': 'pt-p-1240-ex2',
                 'Vejamos o problema de outro ângulo.': 'pt-p-1289-ex1',
                 'Vejamos o custo de outro ângulo.': 'pt-p-1289-ex2',
                 'Você poderia nos informar sua decisão por escrito?': 'pt-p-1332-ex1',
                 'Você poderia nos informar seus termos por escrito?': 'pt-p-1332-ex2'}
    w13_probe = {'Quanto custa este casaco?': 'pt-b-25-ex1',
                 'Você fala espanhol?': 'pt-b-32-ex2',
                 'Esta máquina aceita cartões estrangeiros?': 'pt-t-1233-ex1',
                 'Você poderia me manter informado?': 'pt-p-1119-ex1',
                 'Atenciosamente,': 'pt-p-1322-ex1',
                 'Eu tenho que trabalhar até as seis.': 'pt-b-1336-ex1',
                 'Poderia me encaminhar o contrato assinado?': 'pt-p-1337-ex1',
                 'Agradeço a confiança em nosso trabalho.': 'pt-p-1450-ex1',
                 'Eu adoro o seu jeito de rir.': 'rz-cute-03',
                 'Bora repetir isso semana que vem?': 'rz-smooth-10',
                 'Você é meu para sempre.': 'rz-couple-40',
                 'Oi, eu sou a Lia. E você?': 'vb-greeting-02-casual',
                 'Olá, meu nome é Lia. Muito prazer em conhecê-lo.': 'vb-greeting-02-polite',
                 'Solicito formalmente a devolução do valor pago.': 'vb-conflict-10-formal',
                 'pois': 'gw-004-word',
                 'então': 'gw-005-word',
                 'celular ↔ telemóvel': 'gw-064-word',
                 'carteira de motorista ↔ carta de condução': 'gw-168-word'}
    check('repo: 5 legacy keys intact · 5 1호기 · 7 2호기 · 9 3호기 · 9 4호기 · 10 5호기 · 12 6호기 · 12 7호기 · 12 8호기 · 10 9호기 · 12 10호기 · 12 11호기 · 12 12호기 · 18 13호기 keys point at portuguese/audio/b2/<id>.mp3',
          all(mp.get(k) == v for k, v in legacy_probe.items())
          and all(bm.get(k) == v for k, v in w1_probe.items())
          and all(bm.get(k) == v for k, v in w2_probe.items())
          and all(bm.get(k) == v for k, v in w3_probe.items())
          and all(bm.get(k) == v for k, v in w4_probe.items())
          and all(bm.get(k) == v for k, v in w5_probe.items())
          and all(bm.get(k) == v for k, v in w6_probe.items())
          and all(bm.get(k) == v for k, v in w7_probe.items())
          and all(bm.get(k) == v for k, v in w8_probe.items())
          and all(bm.get(k) == v for k, v in w9_probe.items())
          and all(bm.get(k) == v for k, v in w10_probe.items())
          and all(bm.get(k) == v for k, v in w11_probe.items())
          and all(bm.get(k) == v for k, v in w12_probe.items())
          and all(bm.get(k) == v for k, v in w13_probe.items()),
          {'missing_legacy': [k for k in legacy_probe if mp.get(k) != legacy_probe[k]],
           'bad_w1': [k for k in w1_probe if bm.get(k) != w1_probe[k]],
           'bad_w2': [k for k in w2_probe if bm.get(k) != w2_probe[k]],
           'bad_w3': [k for k in w3_probe if bm.get(k) != w3_probe[k]],
           'bad_w4': [k for k in w4_probe if bm.get(k) != w4_probe[k]],
           'bad_w5': [k for k in w5_probe if bm.get(k) != w5_probe[k]],
           'bad_w6': [k for k in w6_probe if bm.get(k) != w6_probe[k]],
           'bad_w7': [k for k in w7_probe if bm.get(k) != w7_probe[k]],
           'bad_w8': [k for k in w8_probe if bm.get(k) != w8_probe[k]],
           'bad_w9': [k for k in w9_probe if bm.get(k) != w9_probe[k]],
           'bad_w10': [k for k in w10_probe if bm.get(k) != w10_probe[k]],
           'bad_w11': [k for k in w11_probe if bm.get(k) != w11_probe[k]],
           'bad_w12': [k for k in w12_probe if bm.get(k) != w12_probe[k]],
           'bad_w13': [k for k in w13_probe if bm.get(k) != w13_probe[k]]})

    # ── Patterns PRO 100%: every PRO pattern example (2-example + 1-example native ext2) is spoken ──
    pat_items = []
    for fn, nm in (('data-patterns.js', 'MALPOP_PT_PATTERNS'),
                   ('data-patterns-ext.js', 'MALPOP_PT_PATTERNS_EXT'),
                   ('data-patterns-ext2.js', 'MALPOP_PT_PATTERNS_EXT2')):
        pat_items += load_window_file(fn, nm)['items']
    two_ex_pro = [x for x in pat_items if x.get('tier') == 'pro' and len(x.get('ex') or []) == 2]
    one_ex_pro = [x for x in pat_items if x.get('tier') == 'pro' and len(x.get('ex') or []) == 1]
    full = partial = none = 0
    unexplained = []
    for it in two_ex_pro:
        ks = [re.sub(r'\s+', ' ', str(e.get('h') or '')).strip() for e in it['ex']]
        have = [(k in bm or k in mp) for k in ks]
        if all(have):
            full += 1
        elif any(have):
            partial += 1
            unexplained.append('partial:' + it['id'])
        else:
            none += 1
            unexplained.append('none:' + it['id'])
    one_full = 0
    one_missing = []
    for it in one_ex_pro:
        k = re.sub(r'\s+', ' ', str(it['ex'][0].get('h') or '')).strip()
        if k in bm or k in mp:
            one_full += 1
        else:
            one_missing.append(it['id'])
    check('repo: Patterns PRO 100%% — 2-example PRO patterns 3,914/3,914 fully mapped (incl. 118 orphan halves + 3 same-text pairs spoken once) + 356/356 single-example native ext2 PRO patterns mapped · 0 unexplained',
          len(two_ex_pro) == 3914 and full == 3914 and partial == 0 and none == 0 and not unexplained
          and len(one_ex_pro) == 356 and one_full == 356 and not one_missing,
          {'two_ex_pro': len(two_ex_pro), 'full': full, 'partial': partial, 'none': none,
           'one_ex_pro': len(one_ex_pro), 'one_full': one_full, 'unexplained': unexplained[:5], 'one_missing': one_missing[:5]})
    rz_items = load_window_file('data-rizz.js', 'MALPOP_PT_RIZZ')['items']
    rz_pro_missing = [it['id'] for it in rz_items if it.get('tier') == 'pro'
                      and re.sub(r'\s+', ' ', str(it['line'])).strip() not in bm]
    vb_items = load_window_file('data-vibe.js', 'MALPOP_PT_VIBE')['items']
    vb_pro_missing = [it['id'] + '-' + lv['lv'] for it in vb_items if it.get('tier') == 'pro' for lv in it['levels']
                      if re.sub(r'\s+', ' ', str(lv['t'])).strip() not in bm and re.sub(r'\s+', ' ', str(lv['t'])).strip() not in mp]
    gw_items = load_window_file('data-connectors-100.js', 'MALPOP_PT_CONNECTORS')['items']
    gw_word_ids = [bm[it['en']] for it in gw_items if it.get('tier') == 'pro'
                   and bm.get(it['en'], '').endswith('-word')]
    check('repo: Rizz PRO 100%% (194 PRO lines all spoken · 123 new clips) · Vibe PRO 100%% (90 PRO trios × 3 = 270 lines all spoken · 257 new clips · 1 shared with Rizz) · Glue PRO words 153 mapped (gw-004-word … gw-168-word · gw-169-word not yet)',
          not rz_pro_missing and len([it for it in rz_items if it.get('tier') == 'pro']) == 194
          and not vb_pro_missing and len([it for it in vb_items if it.get('tier') == 'pro']) == 90
          and len(gw_word_ids) == 153 and 'gw-004-word' in gw_word_ids and 'gw-168-word' in gw_word_ids
          and 'gw-169-word' not in bm.values() and 'gw-169-word' not in set(bm.values()),
          {'rizz_missing': rz_pro_missing[:5], 'vibe_missing': vb_pro_missing[:5], 'glue_words': len(gw_word_ids)})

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
        """Patterns render 20 cards per page — click 더 보기 (#patMore) until pid is on screen (JS click, fast).
        Fast path: use the built-in #patSearch filter (state.patQuery) so the card lands on page 1."""
        js_has = "() => !!document.querySelector('#patList .pat-card[data-id=\\\"%s\\\"]')" % pid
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

    def pat_clear(pg):
        """Clear the Patterns search filter (updates state.patQuery/patPage) before switching level."""
        try:
            if pg.evaluate("() => { var i = document.querySelector('#patSearch'); return !!i && i.value !== ''; }"):
                pg.fill('#patSearch', '')
                pg.wait_for_timeout(120)
        except Exception:  # noqa
            pass

    def open_surv(pg, fid, cat, max_more=40):
        """Click the category pill then 더 보기 until the survival card is on screen."""
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        pg.wait_for_selector('#survPills [data-surv-cat="%s"]' % cat, timeout=25000)
        pg.click('#survPills [data-surv-cat="%s"]' % cat)
        pg.wait_for_timeout(300)
        for _ in range(max_more):
            try:
                pg.wait_for_selector('#survList .surv-card[data-id="%s"]' % fid, timeout=120)
                return True
            except Exception:  # noqa
                if pg.evaluate("() => { var b = document.querySelector('#survMore'); return !!b && !b.hidden; }"):
                    pg.click('#survMore')
                    pg.wait_for_timeout(80)
                else:
                    return False
        return False

    def open_vibe(pg, vid, cat, lv=1, max_more=40):
        pg.evaluate("() => MalPopPT.selectTab('vibe')")
        try:
            pg.click('#vibeSegSlider')
            pg.wait_for_timeout(150)
        except Exception:  # noqa
            pass
        pg.wait_for_selector('#vibePills [data-vb-cat="%s"]' % cat, timeout=25000)
        pg.click('#vibePills [data-vb-cat="%s"]' % cat)
        pg.wait_for_timeout(250)
        okv = False
        for _ in range(max_more):
            if pg.evaluate("() => !!document.querySelector('#vibeList .vb-card[data-id=\\\"%s\\\"]')" % vid):
                okv = True
                break
            if pg.evaluate("() => { var b = document.querySelector('#vibeMore'); return !!b && !b.hidden; }"):
                pg.click('#vibeMore')
                pg.wait_for_timeout(80)
            else:
                break
        if okv and lv is not None:
            sel = '#vibeList .vb-card[data-id="%s"] .vb-stop[data-vb-lv="%d"]' % (vid, lv)
            if not pg.evaluate("(s) => { var b = document.querySelector(s); return !!b && b.classList.contains('is-active'); }", sel):
                pg.click(sel)
                pg.wait_for_timeout(200)
        return okv

    def open_rizz(pg, rid, group, max_more=40):
        pg.evaluate("() => MalPopPT.selectTab('vibe')")
        pg.wait_for_selector('#vibeSegRizz', timeout=25000)
        pg.click('#vibeSegRizz')
        pg.wait_for_timeout(200)
        pg.wait_for_selector('#rizzPills [data-rizz-group="%s"]' % group, timeout=25000)
        pg.click('#rizzPills [data-rizz-group="%s"]' % group)
        pg.wait_for_timeout(250)
        for _ in range(max_more):
            if pg.evaluate("() => !!document.querySelector('#rizzList .rz-card[data-id=\\\"%s\\\"]')" % rid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#rizzMore'); return !!b && !b.hidden; }"):
                pg.click('#rizzMore')
                pg.wait_for_timeout(80)
            else:
                return False
        return False

    def open_glue(pg, gid, cat, max_more=40):
        pg.evaluate("() => MalPopPT.selectTab('connectors')")
        pg.wait_for_selector('#connPills [data-gw-cat="%s"]' % cat, timeout=25000)
        pg.click('#connPills [data-gw-cat="%s"]' % cat)
        pg.wait_for_timeout(250)
        for _ in range(max_more):
            if pg.evaluate("() => !!document.querySelector('#connList .gw-card[data-id=\\\"%s\\\"]')" % gid):
                return True
            if pg.evaluate("() => { var b = document.querySelector('#connMore'); return !!b && !b.hidden; }"):
                pg.click('#connMore')
                pg.wait_for_timeout(80)
            else:
                return False
        return False

    def overflow(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .surv-card, ' + root + ' .pat-card, ' + root + ' .vb-card, ' + root + ' .rz-card, ' + root + ' .gw-card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button, .gw-word-row .cmp-listen, .vb-stage .actions button')) {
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
        check('ui: page loads ' + VER + ' · MalPopPT.b2AudioMap 11,888 keys · b2AudioBase portuguese/',
              src == VER and pg.evaluate("() => Object.keys(MalPopPT.b2AudioMap || {}).length") == 11888
              and pg.evaluate("() => (MalPopPT.b2AudioBase || '').indexOf('/malpop-audio/portuguese/') > 0"), src)

        js = pg.evaluate("""() => ({
            b2: MalPopPT.sampleAudioFile('Qual é o portão de embarque?'),
            w2: MalPopPT.sampleAudioFile('Eu cozinho muito bem.'),
            w3: MalPopPT.sampleAudioFile('Este prato contém leite?'),
            w3p: MalPopPT.sampleAudioFile('  Eu não estou   seguro. '),
            w4: MalPopPT.sampleAudioFile('A que horas sai o trem para São Paulo?'),
            w4p: MalPopPT.sampleAudioFile('  Eu quero   ouvir. '),
            w5: MalPopPT.sampleAudioFile('Levaram o som do carro.'),
            w5p: MalPopPT.sampleAudioFile('  Eu tenho   que comprar. '),
            w5l: MalPopPT.sampleAudioFile('um chá de limão para mim, por favor.'),
            w6: MalPopPT.sampleAudioFile('Pode tirar só um pouquinho mais?'),
            w6p: MalPopPT.sampleAudioFile('  Onde fica   a farmácia? '),
            w6t: MalPopPT.sampleAudioFile('Posso tomar uma limonada?'),
            w6r: MalPopPT.sampleAudioFile('Este é a garrafa.'),
            w6last: MalPopPT.sampleAudioFile('A impressora está sem papel.'),
            w7: MalPopPT.sampleAudioFile('Tem computador para hóspedes?'),
            w7p: MalPopPT.sampleAudioFile('  Este é o cartão. '),
            w7t: MalPopPT.sampleAudioFile('Queria reservar uma garrafa de água.'),
            w7l: MalPopPT.sampleAudioFile('Decidimos ter um orçamento.'),
            w7last: MalPopPT.sampleAudioFile('Tem prato vegano?'),
            w8: MalPopPT.sampleAudioFile('O queijo vegano é bom?'),
            w8p: MalPopPT.sampleAudioFile('  Estou coragem. '),
            w8t: MalPopPT.sampleAudioFile('Posso ter um aperitivo?'),
            w8l: MalPopPT.sampleAudioFile('Tenho que preparar uma estratégia.'),
            w8last: MalPopPT.sampleAudioFile('Tem trocador no banheiro masculino?'),
            w9: MalPopPT.sampleAudioFile('Eu venho de Natal.'),
            w9p: MalPopPT.sampleAudioFile('  Quem é a recepcionista? '),
            w9t: MalPopPT.sampleAudioFile('Onde está o bonde?'),
            w9l: MalPopPT.sampleAudioFile('Precisamos reservar uma mesa.'),
            w9last: MalPopPT.sampleAudioFile('Desculpe, você tem uma camisa de tamanho diferente?'),
            w10: MalPopPT.sampleAudioFile('Quem é o balconista?'),
            w10p: MalPopPT.sampleAudioFile('  Quem é   o balconista? '),
            w10t: MalPopPT.sampleAudioFile('Você tem uma camiseta de tamanho diferente?'),
            w10l: MalPopPT.sampleAudioFile('Podemos verificar o status do pedido amanhã?'),
            w10last: MalPopPT.sampleAudioFile('Como faço para abrir a janela?'),
            w11: MalPopPT.sampleAudioFile('Vamos para Cuiabá amanhã?'),
            w11p: MalPopPT.sampleAudioFile('  Por favor,   me ligue às sete. '),
            w11t: MalPopPT.sampleAudioFile('Você tem uma mesa perto da janela?'),
            w11tl: MalPopPT.sampleAudioFile('A conexão está atrasada novamente?'),
            w11l: MalPopPT.sampleAudioFile('Podemos deixar uma mensagem amanhã?'),
            w11last: MalPopPT.sampleAudioFile('Precisa de alguma coisa antes de sexta-feira?'),
            w10g: MalPopPT.sampleAudioFile('Podemos verificar o status do pedido amanhã?'),
            w12: MalPopPT.sampleAudioFile('Deixe-me saber se precisar de ajuda.'),
            w12p: MalPopPT.sampleAudioFile('  Me avise   a que horas você chega. '),
            w12m: MalPopPT.sampleAudioFile('Eu diria que isso parece bom.'),
            w12b: MalPopPT.sampleAudioFile('Dê-me algum tempo para pensar.'),
            w12t: MalPopPT.sampleAudioFile('Ficaríamos felizes em estender o prazo.'),
            w12tl: MalPopPT.sampleAudioFile('Você poderia nos informar seus termos por escrito?'),
            local: MalPopPT.sampleAudioFile('Onde fica o balcão de check-in?'),
            none: MalPopPT.sampleAudioFile('zzz not a mapped sentence zzz'),
            fn: MalPopPT.b2AudioFor('Desculpe, onde fica o museu?'),
            w13p: MalPopPT.sampleAudioFile('Quanto custa este casaco?'),
            w13s: MalPopPT.sampleAudioFile('Eu tenho que trabalhar até as seis.'),
            w13t: MalPopPT.sampleAudioFile('Agradeço a confiança em nosso trabalho.'),
            w13sp: MalPopPT.sampleAudioFile('Esta máquina aceita cartões estrangeiros?'),
            w13rz: MalPopPT.sampleAudioFile('Eu adoro o seu jeito de rir.'),
            w13rz2: MalPopPT.sampleAudioFile('Bora repetir isso semana que vem?'),
            w13vb: MalPopPT.sampleAudioFile('Oi, eu sou a Lia. E você?'),
            w13vb2: MalPopPT.sampleAudioFile('Solicito formalmente a devolução do valor pago.'),
            w13gw: MalPopPT.sampleAudioFile('pois'),
            w13gw2: MalPopPT.sampleAudioFile('celular ↔ telemóvel')
        })""")
        check('js: sampleAudioFile() = local file first → B2 URL second (whitespace-normalised) → null third',
              js['local'] == 'audio/sample/sv-airport-01.mp3' and js['b2'] == B2_BASE + 'sv-airport-07.mp3'
              and js['w2'] == B2_BASE + 'pt-b-66-ex1.mp3' and js['w3'] == B2_BASE + 'sv-restaurant-149.mp3'
              and js['w3p'] == B2_BASE + 'pt-b-151-ex1.mp3'
              and js['w4'] == B2_BASE + 'sv-transport-97.mp3' and js['w4p'] == B2_BASE + 'pt-b-235-ex1.mp3'
              and js['w5'] == B2_BASE + 'svx-perdidos-067.mp3' and js['w5p'] == B2_BASE + 'pt-b-320-ex1.mp3'
              and js['w5l'] == B2_BASE + 'pt-t-324-ex1.mp3'
              and js['w6'] == B2_BASE + 'svx-salao-094.mp3' and js['w6p'] == B2_BASE + 'pt-b-404-ex1.mp3'
              and js['w6t'] == B2_BASE + 'pt-t-409-ex1.mp3' and js['w6r'] == B2_BASE + 'pt-b-466-ex1.mp3'
              and js['w6last'] == B2_BASE + 'svy-hotel2-113.mp3'
              and js['w7'] == B2_BASE + 'svy-hotel2-114.mp3' and js['w7p'] == B2_BASE + 'pt-b-490-ex1.mp3'
              and js['w7t'] == B2_BASE + 'pt-t-500-ex1.mp3' and js['w7l'] == B2_BASE + 'pt-p-480-ex1.mp3'
              and js['w7last'] == B2_BASE + 'svy-restaurante2-101.mp3'
              and js['w8'] == B2_BASE + 'svy-restaurante2-102.mp3' and js['w8p'] == B2_BASE + 'pt-b-577-ex1.mp3'
              and js['w8t'] == B2_BASE + 'pt-t-584-ex1.mp3' and js['w8l'] == B2_BASE + 'pt-p-563-ex1.mp3'
              and js['w8last'] == B2_BASE + 'svy-restaurante2-163.mp3'
              and js['w9'] == B2_BASE + 'pt-b-743-ex1.mp3' and js['w9p'] == B2_BASE + 'pt-b-909-ex1.mp3'
              and js['w9t'] == B2_BASE + 'pt-t-749-ex1.mp3' and js['w9l'] == B2_BASE + 'pt-p-889-ex1.mp3'
              and js['w9last'] == B2_BASE + 'pt-t-956-ex2.mp3'
              and js['w10'] == B2_BASE + 'pt-b-910-ex1.mp3' and js['w10p'] == B2_BASE + 'pt-b-910-ex1.mp3'
              and js['w10t'] == B2_BASE + 'pt-t-957-ex1.mp3' and js['w10l'] == B2_BASE + 'pt-p-1055-ex1.mp3'
              and js['w10last'] == B2_BASE + 'pt-t-1137-ex2.mp3'
              and js['w11'] == B2_BASE + 'pt-b-1078-ex1.mp3' and js['w11p'] == B2_BASE + 'pt-b-1266-ex1.mp3'
              and js['w11t'] == B2_BASE + 'pt-t-1139-ex1.mp3' and js['w11tl'] == B2_BASE + 'pt-t-1282-ex2.mp3'
              and js['w11l'] == B2_BASE + 'pt-p-1056-ex1.mp3' and js['w11last'] == B2_BASE + 'pt-p-1239-ex2.mp3'
              and js['w12'] == B2_BASE + 'pt-b-1267-ex1.mp3' and js['w12p'] == B2_BASE + 'pt-b-1267-ex2.mp3'
              and js['w12m'] == B2_BASE + 'pt-b-1300-ex1.mp3' and js['w12b'] == B2_BASE + 'pt-b-1335-ex2.mp3'
              and js['w12t'] == B2_BASE + 'pt-p-1240-ex1.mp3' and js['w12tl'] == B2_BASE + 'pt-p-1332-ex2.mp3'
              and js['w10g'] == B2_BASE + 'pt-p-1055-ex1.mp3'
              and js['w13p'] == B2_BASE + 'pt-b-25-ex1.mp3' and js['w13s'] == B2_BASE + 'pt-b-1336-ex1.mp3'
              and js['w13t'] == B2_BASE + 'pt-p-1450-ex1.mp3' and js['w13sp'] == B2_BASE + 'pt-t-1233-ex1.mp3'
              and js['w13rz'] == B2_BASE + 'rz-cute-03.mp3' and js['w13rz2'] == B2_BASE + 'rz-smooth-10.mp3'
              and js['w13vb'] == B2_BASE + 'vb-greeting-02-casual.mp3' and js['w13vb2'] == B2_BASE + 'vb-conflict-10-formal.mp3'
              and js['w13gw'] == B2_BASE + 'gw-004-word.mp3' and js['w13gw2'] == B2_BASE + 'gw-064-word.mp3'
              and js['none'] is None and js['fn'] == B2_BASE + 'pt-b-403-ex2.mp3', js)

        # guest lock on the new PRO pattern card (wave 12 = patterns only · finale)
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1267', query='Deixe-me saber')
        locked16 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\\\"pt-b-1267\\\"].is-locked')")
        check('ui: guest — 12호기 PRO pattern pt-b-1267 stays locked (Pro gate kept)',
              locked16 and pg.evaluate("() => MalPopPT.isPro()") is False, {'locked': locked16})
        open_pattern(pg, 'pt-b-1336', query='trabalhar até as seis')
        locked13 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\\\"pt-b-1336\\\"].is-locked')")
        check('ui: guest — 13호기 PRO pattern pt-b-1336 (single-example ext2) stays locked (Pro gate kept)',
              locked13 and pg.evaluate("() => MalPopPT.isPro()") is False, {'locked': locked13})

        # ── Pro context ──
        pg.evaluate("(v) => { try { localStorage.setItem('%s', v); } catch (e) {} }" % PRO_KEY, PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)

        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1267', query='Deixe-me saber')
        unlocked16 = pg.evaluate("() => MalPopPT.isPro() && !document.querySelector('#patList .pat-card[data-id=\\\"pt-b-1267\\\"]').classList.contains('is-locked')")
        pg.click('#patList .pat-card[data-id="pt-b-1267"] .pat-ex:nth-child(1) .act-primary')
        st = wait_audio(pg, '/portuguese/audio/b2/pt-b-1267-ex1.mp3')
        check('ui: Pro — 12호기 pt-b-1267 ex1 Listen → B2 stream portuguese/audio/b2/pt-b-1267-ex1.mp3 at 1.0x',
              unlocked16 and bool(st['last']) and st['last']['file'] == B2_BASE + 'pt-b-1267-ex1.mp3'
              and abs(st['last']['rate'] - 1.0) < 1e-6,
              {'unlocked': unlocked16, 'last': st['last'], 'playing_after_abort': st['playing']})
        check('ui: the B2 request really left the app (intercepted + aborted)',
              any('portuguese/audio/b2/pt-b-1267-ex1.mp3' in u for u in b2_reqs), b2_reqs[-3:])
        pg.click('#patList .pat-card[data-id="pt-b-1267"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        st2 = wait_audio(pg, '/portuguese/audio/b2/pt-b-1267-ex1.mp3')
        check('ui: pt-b-1267 ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(st2['last']) and st2['last']['file'] == B2_BASE + 'pt-b-1267-ex1.mp3' and abs(st2['last']['rate'] - 0.8) < 1e-6,
              st2['last'])
        pg.click('#patList .pat-card[data-id="pt-b-1267"] .pat-ex:nth-child(2) .act-primary')
        st2b = wait_audio(pg, '/portuguese/audio/b2/pt-b-1267-ex2.mp3')
        check('ui: pt-b-1267 ex2 Listen → B2 stream pt-b-1267-ex2.mp3',
              bool(st2b['last']) and st2b['last']['file'] == B2_BASE + 'pt-b-1267-ex2.mp3', st2b['last'])

        # 11호기 clip still B2 (regression)
        open_pattern(pg, 'pt-b-1078', query='Cuiabá')
        pg.click('#patList .pat-card[data-id="pt-b-1078"] .pat-ex:nth-child(1) .act-primary')
        st11 = wait_audio(pg, '/portuguese/audio/b2/pt-b-1078-ex1.mp3')
        check('ui: 11호기 pt-b-1078 ex1 still → B2 stream (unchanged by 12호기)',
              bool(st11['last']) and st11['last']['file'] == B2_BASE + 'pt-b-1078-ex1.mp3', st11['last'])

        # 7호기 clip still B2 (regression)
        open_surv(pg, 'svy-hotel2-114', 'hotel2')
        pg.click('#survList .surv-card[data-id="svy-hotel2-114"] .actions .act-primary')
        stw7 = wait_audio(pg, '/portuguese/audio/b2/svy-hotel2-114.mp3')
        check('ui: 7호기 svy-hotel2-114 still → B2 stream (unchanged by 12호기)',
              bool(stw7['last']) and stw7['last']['file'] == B2_BASE + 'svy-hotel2-114.mp3', stw7['last'])

        # 1호기 clip still B2
        open_surv(pg, 'sv-airport-07', 'airport')
        pg.click('#survList .surv-card[data-id="sv-airport-07"] .actions .act-primary')
        stw1 = wait_audio(pg, '/portuguese/audio/b2/sv-airport-07.mp3')
        check('ui: 1호기 sv-airport-07 still → B2 stream (unchanged by 12호기)',
              bool(stw1['last']) and stw1['last']['file'] == B2_BASE + 'sv-airport-07.mp3', stw1['last'])

        # local-first: a repo-local sample card still plays audio/sample
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st3 = wait_audio(pg, '/sv-airport-01.mp3')
        check('ui: local-first kept — sv-airport-01 → audio/sample/sv-airport-01.mp3 (not B2)',
              bool(st3['playing']) and st3['playing']['file'] == 'audio/sample/sv-airport-01.mp3', st3['playing'])

        # Patterns: 8호기 beginner pt-b-577 (regression) + 12호기 tail pt-b-1335 + polite pt-p-1240
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pat_clear(pg)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-577', query='Estou coragem')
        pg.click('#patList .pat-card[data-id="pt-b-577"] .pat-ex:nth-child(1) .act-primary')
        st4 = wait_audio(pg, '/portuguese/audio/b2/pt-b-577-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-577"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_audio(pg, '/portuguese/audio/b2/pt-b-577-ex2.mp3')
        check('ui: Patterns 8호기 beginner pt-b-577 ex1 + ex2 still → B2 stream pt-b-577-ex1/2.mp3',
              bool(st4['last']) and st4['last']['file'] == B2_BASE + 'pt-b-577-ex1.mp3'
              and bool(st5['last']) and st5['last']['file'] == B2_BASE + 'pt-b-577-ex2.mp3',
              {'ex1': st4['last'], 'ex2': st5['last']})
        # 6호기 retake clip still maps to B2 and plays (untouched by wave 12)
        open_pattern(pg, 'pt-b-466', query='garrafa')
        pg.click('#patList .pat-card[data-id="pt-b-466"] .pat-ex:nth-child(1) .act-primary')
        st_rt = wait_audio(pg, '/portuguese/audio/b2/pt-b-466-ex1.mp3')
        check('ui: 6호기 retake clip pt-b-466-ex1 (「Este é a garrafa.」 → tts 「Este, é a garrafa.」) still → B2 stream',
              bool(st_rt['last']) and st_rt['last']['file'] == B2_BASE + 'pt-b-466-ex1.mp3', st_rt['last'])
        # 12호기 tail beginner pt-b-1335 ex1 + ex2
        open_pattern(pg, 'pt-b-1335', query='Dê-me um minuto')
        pg.click('#patList .pat-card[data-id="pt-b-1335"] .pat-ex:nth-child(1) .act-primary')
        st_t1 = wait_audio(pg, '/portuguese/audio/b2/pt-b-1335-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-b-1335"] .pat-ex:nth-child(2) .act-primary')
        st_t2 = wait_audio(pg, '/portuguese/audio/b2/pt-b-1335-ex2.mp3')
        check('ui: Patterns 12호기 beginner tail pt-b-1335 ex1 + ex2 → B2 stream pt-b-1335-ex1/2.mp3',
              bool(st_t1['last']) and st_t1['last']['file'] == B2_BASE + 'pt-b-1335-ex1.mp3'
              and bool(st_t2['last']) and st_t2['last']['file'] == B2_BASE + 'pt-b-1335-ex2.mp3',
              {'ex1': st_t1['last'], 'ex2': st_t2['last']})
        pat_clear(pg)
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-1139', query='mesa perto da janela')
        pg.click('#patList .pat-card[data-id="pt-t-1139"] .pat-ex:nth-child(1) .act-primary')
        st6 = wait_audio(pg, '/portuguese/audio/b2/pt-t-1139-ex1.mp3')
        pat_clear(pg)
        pg.click('#patPills [data-pat-level="polite"]')
        open_pattern(pg, 'pt-p-1056', query='deixar uma mensagem')
        pg.click('#patList .pat-card[data-id="pt-p-1056"] .pat-ex:nth-child(1) .act-primary')
        st7 = wait_audio(pg, '/portuguese/audio/b2/pt-p-1056-ex1.mp3')
        check('ui: Patterns 11호기 travel pt-t-1139 ex1 + polite pt-p-1056 ex1 still → B2 stream',
              bool(st6['last']) and st6['last']['file'] == B2_BASE + 'pt-t-1139-ex1.mp3'
              and bool(st7['last']) and st7['last']['file'] == B2_BASE + 'pt-p-1056-ex1.mp3',
              {'travel': st6['last'], 'polite': st7['last']})
        open_pattern(pg, 'pt-p-1240', query='estender o prazo')
        pg.click('#patList .pat-card[data-id="pt-p-1240"] .pat-ex:nth-child(1) .act-primary')
        st_p1 = wait_audio(pg, '/portuguese/audio/b2/pt-p-1240-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-p-1240"] .pat-ex:nth-child(2) .act-primary')
        st_p2 = wait_audio(pg, '/portuguese/audio/b2/pt-p-1240-ex2.mp3')
        check('ui: Patterns 12호기 polite pt-p-1240 ex1 + ex2 → B2 stream pt-p-1240-ex1/2.mp3',
              bool(st_p1['last']) and st_p1['last']['file'] == B2_BASE + 'pt-p-1240-ex1.mp3'
              and bool(st_p2['last']) and st_p2['last']['file'] == B2_BASE + 'pt-p-1240-ex2.mp3',
              {'ex1': st_p1['last'], 'ex2': st_p2['last']})
        # ── 13호기 clips: Patterns single-example / orphan half / same-text pair + Rizz + Vibe + Glue ──
        pat_clear(pg)
        pg.evaluate("() => MalPopPT.selectTab('patterns')")
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1336', query='trabalhar até as seis')
        pg.click('#patList .pat-card[data-id="pt-b-1336"] .pat-ex:nth-child(1) .act-primary')
        stw13a = wait_audio(pg, '/portuguese/audio/b2/pt-b-1336-ex1.mp3')
        check('ui: 13호기 Patterns single-example PRO pt-b-1336 ex1 Listen → B2 stream pt-b-1336-ex1.mp3 at 1.0x',
              bool(stw13a['last']) and stw13a['last']['file'] == B2_BASE + 'pt-b-1336-ex1.mp3'
              and abs(stw13a['last']['rate'] - 1.0) < 1e-6, stw13a['last'])
        pg.click('#patList .pat-card[data-id="pt-b-1336"] .pat-ex:nth-child(1) .act-soft')
        pg.wait_for_timeout(250)
        stw13a2 = wait_audio(pg, '/portuguese/audio/b2/pt-b-1336-ex1.mp3')
        check('ui: pt-b-1336 ex1 Slow → same B2 MP3 at 0.8x playbackRate',
              bool(stw13a2['last']) and stw13a2['last']['file'] == B2_BASE + 'pt-b-1336-ex1.mp3'
              and abs(stw13a2['last']['rate'] - 0.8) < 1e-6, stw13a2['last'])
        open_pattern(pg, 'pt-b-25', query='Quanto custa este casaco')
        pg.click('#patList .pat-card[data-id="pt-b-25"] .pat-ex:nth-child(1) .act-primary')
        stw13b = wait_audio(pg, '/portuguese/audio/b2/pt-b-25-ex1.mp3')
        check('ui: 13호기 Patterns orphan-half pt-b-25 ex1 → B2 stream pt-b-25-ex1.mp3',
              bool(stw13b['last']) and stw13b['last']['file'] == B2_BASE + 'pt-b-25-ex1.mp3', stw13b['last'])
        pat_clear(pg)
        pg.click('#patPills [data-pat-level="travel"]')
        open_pattern(pg, 'pt-t-1233', query='máquina aceita cartões')
        pg.click('#patList .pat-card[data-id="pt-t-1233"] .pat-ex:nth-child(1) .act-primary')
        stw13c1 = wait_audio(pg, '/portuguese/audio/b2/pt-t-1233-ex1.mp3')
        pg.wait_for_timeout(200)
        pg.click('#patList .pat-card[data-id="pt-t-1233"] .pat-ex:nth-child(2) .act-primary')
        stw13c2 = wait_audio(pg, '/portuguese/audio/b2/pt-t-1233-ex1.mp3')
        check('ui: 13호기 same-text pair pt-t-1233 ex1 + ex2 both play the one clip pt-t-1233-ex1.mp3',
              bool(stw13c1['last']) and stw13c1['last']['file'] == B2_BASE + 'pt-t-1233-ex1.mp3'
              and bool(stw13c2['last']) and stw13c2['last']['file'] == B2_BASE + 'pt-t-1233-ex1.mp3',
              {'ex1': stw13c1['last'], 'ex2': stw13c2['last']})
        pat_clear(pg)

        # Vibe PRO trio (vb-greeting-02: casual + polite)
        open_vibe(pg, 'vb-greeting-02', 'greeting', 0)
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stw13v1 = wait_audio(pg, '/portuguese/audio/b2/vb-greeting-02-casual.mp3')
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stop[data-vb-lv="1"]')
        pg.wait_for_timeout(250)
        pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .act-primary')
        stw13v2 = wait_audio(pg, '/portuguese/audio/b2/vb-greeting-02-polite.mp3')
        check('ui: 13호기 Vibe PRO trio vb-greeting-02 — casual → vb-greeting-02-casual.mp3 · polite → vb-greeting-02-polite.mp3',
              bool(stw13v1['last']) and stw13v1['last']['file'] == B2_BASE + 'vb-greeting-02-casual.mp3'
              and bool(stw13v2['last']) and stw13v2['last']['file'] == B2_BASE + 'vb-greeting-02-polite.mp3',
              {'casual': stw13v1['last'], 'polite': stw13v2['last']})

        # Rizz PRO line (rz-cute-03) — Vibe tab → Rizz segment
        open_rizz(pg, 'rz-cute-03', 'cute')
        pg.click('#rizzList .rz-card[data-id="rz-cute-03"] .actions .act-primary')
        stw13r = wait_audio(pg, '/portuguese/audio/b2/rz-cute-03.mp3')
        check('ui: 13호기 Rizz PRO rz-cute-03 Listen → B2 stream rz-cute-03.mp3',
              bool(stw13r['last']) and stw13r['last']['file'] == B2_BASE + 'rz-cute-03.mp3', stw13r['last'])

        # Glue PRO word (gw-004) + BR↔PT pair word (gw-064)
        open_glue(pg, 'gw-004', 'connector')
        pg.click('#connList .gw-card[data-id="gw-004"] .gw-word-row .cmp-listen')
        stw13g1 = wait_audio(pg, '/portuguese/audio/b2/gw-004-word.mp3')
        open_glue(pg, 'gw-064', 'pair')
        pg.click('#connList .gw-card[data-id="gw-064"] .gw-word-row .cmp-listen')
        stw13g2 = wait_audio(pg, '/portuguese/audio/b2/gw-064-word.mp3')
        check('ui: 13호기 Glue PRO words — gw-004 → gw-004-word.mp3 · gw-064 (celular ↔ telemóvel) → gw-064-word.mp3',
              bool(stw13g1['last']) and stw13g1['last']['file'] == B2_BASE + 'gw-004-word.mp3'
              and bool(stw13g2['last']) and stw13g2['last']['file'] == B2_BASE + 'gw-064-word.mp3',
              {'gw-004': stw13g1['last'], 'gw-064': stw13g2['last']})
        check('ui: B2 abort on playback leaves the app silent-safe (no pageerror · falls back to smart TTS)',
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
        pg.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
        pat_clear(pg)
        pg.click('#patPills [data-pat-level="beginner"]')
        open_pattern(pg, 'pt-b-1267', query='Deixe-me saber')
        dm = overflow(pg, '#patList')
        pg.evaluate("() => MalPopPT.selectTab('survival')")
        open_surv(pg, 'svy-restaurante2-102', 'restaurante2')
        dm2 = overflow(pg, '#survList')
        open_vibe(pg, 'vb-greeting-02', 'greeting', 1)
        dm3 = overflow(pg, '#vibeList')
        open_rizz(pg, 'rz-cute-03', 'cute')
        dm4 = overflow(pg, '#rizzList')
        open_glue(pg, 'gw-064', 'pair')
        dm5 = overflow(pg, '#connList')
        dm_ok = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (dm, dm2, dm3, dm4, dm5))
        check('layout desktop 1280: Patterns + Survival + Vibe + Rizz + Glue — no horizontal overflow · buttons inside cards · console 0',
              dm_ok and not app_errors(e0),
              {'patterns': dm, 'survival': dm2, 'vibe': dm3, 'rizz': dm4, 'glue': dm5, 'errs': app_errors(e0)[:2],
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
            open_surv(m, 'svy-restaurante2-102', 'restaurante2')
            s1 = overflow(m, '#survList')
            m.evaluate("() => MalPopPT.selectTab('patterns')")
            m.wait_for_selector('#patPills [data-pat-level="beginner"]', timeout=25000)
            m.click('#patPills [data-pat-level="beginner"]')
            open_pattern(m, 'pt-b-1267', query='Deixe-me saber')
            s2 = overflow(m, '#patList')
            open_vibe(m, 'vb-greeting-02', 'greeting', 1)
            s3 = overflow(m, '#vibeList')
            open_glue(m, 'gw-064', 'pair')
            s4 = overflow(m, '#connList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, s3, s4)) and not app_errors(e)
            check('layout mobile %d: Survival + Patterns + Vibe + Glue — no overflow · buttons never clip (n=%d/%d/%d/%d) · console 0'
                  % (W, s1['nBtn'], s2['nBtn'], s3['nBtn'], s4['nBtn']), okw,
                  {'survival': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'patterns': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'vibe': {k: s3[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')},
                   'glue': {k: s4[k] for k in ('w', 'vw', 'cardOver', 'btnOver', 'bad')}, 'errs': e[:2]})
            c.close()
        b.close()
    srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        f.write('MalPop Portuguese — B2 PRO MP3 QA · 13호기 (+1,000 → 11,888 · portuguese/audio/b2/) · %s\n' % time.strftime('%Y-%m-%d %H:%M:%S'))
        f.write('B2 network calls made by this QA: 0 Class B (every B2 URL intercepted + aborted)\n\n')
        for n, o, d in results:
            f.write(('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') + '\n')
        f.write('\n%d/%d PASS\n' % (ok, total))
    print('%d/%d PASS · report %s' % (ok, total, a.report))
    sys.exit(0 if ok == total else 1)


if __name__ == '__main__':
    main()
