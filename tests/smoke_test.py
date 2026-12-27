"""Prueba de la interfaz de umh8792 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['prematuro', 'rciu', 'preeclampsia', 'ensayo', 'seminograma', 'bolonia', 'utero', 'pearl']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'prematuro': 'Los cortes son 28, 32 y 37 semanas; un cérvix corto de 25 mm o menos en la ecografía transvaginal indica progesterona vaginal, que reduce la morbilidad neonatal.',
  'rciu': 'El percentil 3 basta solo; el Doppler umbilical y de la uterina, o el flujo diastólico ausente, cuentan; el corte entre precoz y tardío es 32 semanas; muchos son pequeños constitucionales sanos.',
  'preeclampsia': 'Hace falta 140/90 tras la semana 20 con proteinuria o daño de órgano como plaquetas bajas; hay gravedad con 160/110; un cociente sFlt de 38 o menos la descarta.',
  'ensayo': 'La reducción absoluta es la diferencia de riesgos; la relativa la divide por el control; el NNT es su inverso y depende del riesgo basal del grupo control.',
  'seminograma': 'Los límites son el percentil 5 de hombres fértiles: 16 millones por mL de concentración, 30 % de movilidad progresiva, y conviene repetir la segunda muestra por la variabilidad.',
  'bolonia': 'Hacen falta al menos dos de tres criterios: 40 años, baja respuesta previa y reserva con AMH o recuento antral bajos; la población es heterogénea y por eso surgió POSEIDON.',
  'utero': 'Se mira si la hendidura supera el 50 % del grosor de la pared en el contorno externo; se ve con ecografía 3D o resonancia, y el septo se trata por histeroscopia.',
  'pearl': 'Son embarazos por 100 mujeres-año, embarazos por 1200 entre meses; el uso perfecto difiere del habitual; el implante y el DIU son de larga duración; depende del tiempo de uso.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en la escala. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    for _ in range(40):
        if not await p.evaluate("!!document.querySelector('#toast.on')"): break
        await p.wait_for_timeout(200)
    await p.wait_for_timeout(600)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 7 autores, 2 con ORCID', await p.locator('.fa-autor').count() == 7 and await p.locator('.fa-autor a.fa-orcid').count() == 2 and await p.locator('.fa-orcid-pend').count() == 5); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'prematuro':
                check('prematuro: 30 semanas es muy prematuro', await ev("L(LABS.prematuro.cat.muy)") in await tx()); await rango(p, S + 'input[data-k=s]', 36); check('prematuro: 36 semanas, moderado o tardío', await ev("L(LABS.prematuro.cat.moderado)") in await tx())
                await rango(p, S + 'input[data-k=mm]', 30); check('prematuro: cérvix de 30 mm no es corto', 'no corto' in await tx())
            elif l == 'rciu':
                check('rciu: 34 s, p8 e ICP < p5 es tardío', await ev("L(LABS.rciu.tipo.tardio)") in await tx()); await p.click(S + '[data-k=cpr5][data-v="0"]'); check('rciu: sin Doppler alterado, no cumple', await ev("L(LABS.rciu.tipo.no)") in await tx())
            elif l == 'preeclampsia':
                check('preeclampsia: 148/94 y proteinuria 0,4 es preeclampsia', await ev("L(LABS.preeclampsia.dx.pe)") in await tx()); await p.click(S + '[data-k=transam2][data-v="1"]'); check('preeclampsia: transaminasas al doble, grave', await ev("L(LABS.preeclampsia.dx.grave)") in await tx())
                check('preeclampsia: cociente 20 descarta', 'Cociente 20' in await tx())
            elif l == 'ensayo':
                check('ensayo: ASPRE da NNT 38', 'tratar a 38' in await tx()); await rango(p, S + 'input[data-k=pt]', 10); check('ensayo: si el tratado tiene más riesgo, no reduce', await ev("t('El tratamiento no reduce el riesgo')") in await tx())
            elif l == 'seminograma':
                check('seminograma: movilidad 18 % es astenozoospermia', await ev("L(LABS.seminograma.alt.astenozoospermia)") in await tx()); await rango(p, S + 'input[data-k=conc]', 0); check('seminograma: concentración 0 es azoospermia', await ev("L(LABS.seminograma.alt.azoospermia)") in await tx())
            elif l == 'bolonia':
                check('bolonia: 41 años y AMH 0,7 cumple', '2 de 3' in await tx()); await rango(p, S + 'input[data-k=edad]', 35); check('bolonia: a los 35 no cumple', await ev("L(LABS.bolonia.cum.no)") in await tx())
            elif l == 'utero':
                check('utero: externa 20 % e interna 70 % es septo', await ev("L(LABS.utero.u.U2)") in await tx()); await rango(p, S + 'input[data-k=ext]', 70); check('utero: externa 70 % es bicorpóreo', await ev("L(LABS.utero.u.U3)") in await tx())
            elif l == 'pearl':
                check('pearl: 3 en 1200 meses da 3', 'Pearl 3' in await tx()); await rango(p, S + 'input[data-k=m]', 3600); check('pearl: 3 en 3600 meses da 1', 'Pearl 1' in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # mis casos clínicos (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('casos: el caso ficticio de preeclampsia queda como presentación', 'cefalea' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'Rolnik DL, et al. Aspirin versus placebo in pregnancies at high risk for preterm preeclampsia. N Engl J Med. 2017;377:613-22.\nZeisler H, et al. Predictive value of the sFlt-1:PlGF ratio in women with suspected preeclampsia. N Engl J Med. 2016;374:13-22.')
        ch = await p.inner_text('#csChk'); check('casos: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=est]'); check('casos: cada tipo se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=pre]'); check('casos: al volver, la preeclampsia sigue', 'cefalea' in await p.input_value('#cs-pres'))
        await axe(p, 'casos'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh8792_casos.docx'); x = zipfile.ZipFile('/tmp/umh8792_casos.docx').read('word/document.xml').decode()
        check('casos en Word: los cuatro tipos y sus apartados', all(k in x for k in ('Caso preeclampsia', 'Caso crecimiento fetal restringido', 'Caso esterilidad', 'Caso contracepción', 'Decisión terapéutica')))
        # test: 20 preguntas, +1 / 0
        await p.evaluate('go(HSIM)'); await p.click('#simEmp'); n = await p.locator('#simBox ol.fa-sim > li').count(); check('simulacro: 20 preguntas', n == 20, str(n))
        oks = await p.evaluate("preguntasSimulacro(S.simul.seed).map(q=>q.ok)")
        for i, o in enumerate(oks[:17]): await p.click(f'#simBox [data-q="{i}"][data-v="{str(o).lower()}"]')
        mal = await p.evaluate("(()=>{const q=preguntasSimulacro(S.simul.seed);return q.slice(17,20).map((x,i)=>x.tipo==='vf'?!x.ok:(x.ok+1)%x.opc.length)})()")
        for i, o in enumerate(mal): await p.click(f'#simBox [data-q="{17+i}"][data-v="{str(o).lower()}"]')
        await cap('simulacro'); await axe(p, 'simulacro'); await p.click('#simFin'); tx = await p.inner_text('#simBox')
        check('test: 17 bien y 3 mal dan un 8,5 (sin penalización)', 'Nota: 8,50 sobre 10' in tx, tx[:120]); await cap('simulacro_nota'); await axe(p, 'simulacro corregido')
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('prematuro');L0.cur={reto:nuevoReto('prematuro',Object.keys(GEN.prematuro)[0],77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('prematuro'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('prematuro').cur.reto)") + '.'
        await p.fill('#tin-prematuro', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-prematuro [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.prematuro&&S.tutor.prematuro.msgs.length===2")
        await p.wait_for_selector('#tmsgs-prematuro .fa-msg.a'); tx = await p.inner_text('#tmsgs-prematuro'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'escala' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh8792' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HSIM]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'prematuro', 'estreñimiento'), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'embarazo', 'pacientes')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('preeclampsia'))"); await cap('en_preeclampsia'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
