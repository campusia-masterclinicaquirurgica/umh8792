/* ══ Retos de los 8 laboratorios de umh8792: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {prematuro: ['cat', 'cervix', 'afirma'], rciu: ['tipo', 'icp', 'afirma'], preeclampsia: ['dx', 'ratio', 'afirma'], ensayo: ['nnt', 'rrr', 'afirma'],
  seminograma: ['dx', 'total', 'afirma'], bolonia: ['n', 'cumple', 'afirma'], utero: ['clase', 'fondo', 'afirma'], pearl: ['indice', 'metodo', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {prematuro: _T('prematuro', '1.1'), rciu: _T('rciu', '1.2'), preeclampsia: _T('preeclampsia', '1.3'), ensayo: _T('ensayo', '1.4'), seminograma: _T('seminograma', '2.1'), bolonia: _T('bolonia', '2.2'), utero: _T('utero', '2.3'), pearl: _T('pearl', '3.1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== String(x.k)), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
const deDic = (r, dic, k, n = 4) => ({tipo: 'om', ...om(r, dic[k], mezcla(Object.keys(dic).filter(x => String(x) !== String(k)), r).slice(0, n - 1).map(x => dic[x])), clave: [dic[k]]});

const preDe = lab => r => { const O = LABS[lab].preOp; return {tipo: 'om', ...om(r, O[0], O.slice(1)), clave: [O[0]]}; };
const caseRciu = r => { const k = elige(r, ['precoz', 'tardio', 'no']), early = k === 'precoz' || (k === 'no' && r() < 0.5), sem = early ? entre(r, 26, 31) : entre(r, 33, 38);
  const op = early ? (k === 'no' ? [{pc: 7}, {pc: 25}, {pc: 15, uta95: true}] : [{pc: 2}, {pc: 7, uta95: true}, {pc: 8, ua95: true}, {pc: 15, aedf: true}])
    : (k === 'no' ? [{pc: 8}, {pc: 15, cruce: true}, {pc: 30, cpr5: true}] : [{pc: 2}, {pc: 8, cpr5: true}, {pc: 15, cruce: true, ua95: true}, {pc: 6, cruce: true}]);
  return {sem, ...elige(r, op)}; };
const descRciu = o => { const R = LABS.rciu, f = ['aedf', 'uta95', 'ua95', 'cruce', 'cpr5'].filter(k => o[k]); return tpl(R.pac, o.sem, o.pc, f.length ? {j: f.map(k => R.dop[k])} : R.sinDop); };
const casePE = r => { const k = elige(r, ['no', 'hta', 'pe', 'grave']), sem = entre(r, 24, 38);
  if (k === 'no') return {sem, pas: entre(r, 115, 135), pad: entre(r, 70, 85), protC: 0.1, plaq: 230};
  if (k === 'hta') return {sem, pas: entre(r, 142, 155), pad: entre(r, 91, 100), protC: elige(r, [0.1, 0.2]), plaq: 210};
  if (k === 'pe') return {sem, pas: entre(r, 142, 155), pad: entre(r, 91, 100), protC: elige(r, [0.4, 0.8, 1.5]), plaq: 190};
  return elige(r, [{sem, pas: entre(r, 162, 175), pad: entre(r, 111, 118), protC: 0.6, plaq: 170}, {sem, pas: entre(r, 145, 155), pad: entre(r, 92, 100), protC: 0.2, plaq: elige(r, [70, 85, 95])}]); };
const descPE = o => tpl(LABS.preeclampsia.pac, o.sem, o.pas, o.pad, num2(o.protC), o.plaq);
const caseSemen = r => { const o = {vol: elige(r, [2, 2.5, 3, 4]), conc: elige(r, [30, 45, 60, 80]), prog: elige(r, [35, 45, 55]), morf: elige(r, [5, 7, 10])}, k = elige(r, ['normozoospermia', 'hipospermia', 'oligozoospermia', 'astenozoospermia', 'teratozoospermia', 'azoospermia']);
  if (k === 'hipospermia') { o.vol = elige(r, [0.8, 1, 1.2]); o.conc = elige(r, [50, 60, 80]); } if (k === 'oligozoospermia') o.conc = elige(r, [4, 8, 12]);
  if (k === 'astenozoospermia') o.prog = elige(r, [10, 18, 25]); if (k === 'teratozoospermia') o.morf = elige(r, [1, 2, 3]); if (k === 'azoospermia') { o.conc = 0; o.prog = 0; o.morf = 0; } return o; };
const caseBol = r => ({edad: elige(r, [34, 37, 40, 42]), ovocitos: elige(r, [99, 99, 2, 3, 7]), rfa: elige(r, [4, 6, 9, 14]), amh: elige(r, [0.5, 0.9, 1.6, 2.8])});
const descBol = o => { const B = LABS.bolonia; return tpl(B.pac, o.edad, o.ovocitos === 99 ? B.ciclo0 : tpl(B.ciclo1, o.ovocitos), o.rfa, num2(o.amh)); };
const GEN = {
  prematuro: {
    pre: preDe('prematuro'),
    cat: r => { const P = LABS.prematuro, s = elige(r, [24, 26, 27, 28, 29, 31, 32, 34, 36, 37, 39]), k = catPretermino(s);
      return {...deDic(r, P.cat, k, 4), a: [s], solA: [s, P.cat[k]], data: {s}}; },
    cervix: r => { const P = LABS.prematuro, mm = elige(r, [10, 15, 20, 25, 28, 32, 38]), k = cervixCorto(mm) ? 'si' : 'no';
      return {...deDic(r, P.prog, k, 4), a: [mm], solA: [mm, P.prog[k]], data: {mm}}; },
    afirma: r => deAfirma(r, LABS.prematuro.afirma)
  },
  rciu: {
    pre: preDe('rciu'),
    tipo: r => { const R = LABS.rciu, o = caseRciu(r), k = fgr(o), q = descRciu(o);
      return {...deDic(r, R.tipo, k, 3), a: [q], solA: [q, R.tipo[k]], data: o}; },
    icp: r => { const acm = elige(r, [1.2, 1.5, 1.8, 2.1]), au = elige(r, [0.8, 1, 1.2, 1.5]), v = redondea(acm / au, 2);
      return {tipo: 'num', ok: v, tolAbs: 0.015, unidad: '', a: [num2(acm), num2(au)], solA: [num2(acm), num2(au), nfr(v)], numeros: [v], data: {acm, au}}; },
    afirma: r => deAfirma(r, LABS.rciu.afirma)
  },
  preeclampsia: {
    pre: preDe('preeclampsia'),
    dx: r => { const P = LABS.preeclampsia, o = casePE(r), k = preeclampsia(o), q = descPE(o);
      return {...deDic(r, P.dx, k, 4), a: [q, ''], solA: [q, '', P.dx[k]], data: o}; },
    ratio: r => { const sf = elige(r, [1500, 3000, 4800, 8000]), pl = elige(r, [40, 80, 150, 300]), v = redondea(sf / pl, 1);
      return {tipo: 'num', ok: v, tolAbs: 0.15, unidad: '', a: [sf, pl], solA: [sf, pl, nfr(v)], numeros: [v], data: {sf, pl}}; },
    afirma: r => deAfirma(r, LABS.preeclampsia.afirma)
  },
  ensayo: {
    pre: preDe('ensayo'),
    nnt: r => { const pc = elige(r, [4, 8, 10, 20]), d = elige(r, [1, 2, 2.5, 3]), pt = redondea(pc - d, 1), v = nnt(pc / 100, pt / 100);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [num2(pc), num2(pt)], solA: [num2(pc), num2(pt), v], numeros: [v], data: {pc, pt}}; },
    rrr: r => { const pc = elige(r, [4, 8, 10, 20]), d = elige(r, [1, 2, 2.5, 3]), pt = redondea(pc - d, 1), v = redondea(rrr(pc, pt) * 100, 1);
      return {tipo: 'num', ok: v, tolAbs: 0.15, unidad: '%', a: [num2(pc), num2(pt)], solA: [num2(pc), num2(pt), nfr(v)], numeros: [v], data: {pc, pt}}; },
    afirma: r => deAfirma(r, LABS.ensayo.afirma)
  },
  seminograma: {
    pre: preDe('seminograma'),
    dx: r => { const M = LABS.seminograma, o = caseSemen(r), k = seminograma(o)[0], q = tpl(M.pac, num2(o.vol), o.conc, o.prog, o.morf);
      return {...deDic(r, M.alt, k, 4), a: [q], solA: [q, M.alt[k]], data: o}; },
    total: r => { const vol = elige(r, [1.5, 2, 2.5, 3, 4]), conc = elige(r, [10, 15, 20, 40]), v = redondea(vol * conc, 1);
      return {tipo: 'num', ok: v, tolAbs: 0.15, unidad: '', a: [num2(vol), conc], solA: [num2(vol), conc, nfr(v)], numeros: [v], data: {vol, conc}}; },
    afirma: r => deAfirma(r, LABS.seminograma.afirma)
  },
  bolonia: {
    pre: preDe('bolonia'),
    n: r => { const o = caseBol(r), v = bolonia(o).n, q = descBol(o);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [q], solA: [q, v], numeros: [v], data: o}; },
    cumple: r => { const B = LABS.bolonia, o = caseBol(r), k = bolonia(o).cumple ? 'si' : 'no', q = descBol(o);
      return {...deDic(r, B.cum, k, 4), a: [q], solA: [q, B.cum[k]], data: o}; },
    afirma: r => deAfirma(r, LABS.bolonia.afirma)
  },
  utero: {
    pre: preDe('utero'),
    clase: r => deBanco(r, LABS.utero.banco, LABS.utero.u, 4, 'por'),
    fondo: r => { const U = LABS.utero, ext = elige(r, [10, 20, 30, 60, 70, 85]), int = elige(r, [20, 40, 60, 75, 90]), k = eshreFondo(ext, int), q = tpl(U.fondo, ext, int);
      return {...deDic(r, U.u, k, 4), a: [q], solA: [q, U.u[k]], data: {ext, int}}; },
    afirma: r => deAfirma(r, LABS.utero.afirma)
  },
  pearl: {
    pre: preDe('pearl'),
    indice: r => { const e = elige(r, [1, 2, 3, 5, 8]), m = elige(r, [600, 1200, 2400, 3600, 6000]), v = redondea(pearl(e, m), 2);
      return {tipo: 'num', ok: v, tolAbs: 0.011, unidad: '', a: [e, m], solA: [e, m, nfr(v)], numeros: [v], data: {e, m}}; },
    metodo: r => { const P = LABS.pearl, ks = mezcla(Object.keys(P.falla), r).slice(0, 4), best = ks.reduce((a, b) => P.falla[a][0] <= P.falla[b][0] ? a : b);
      return {tipo: 'om', ...om(r, P.met[best], ks.filter(k => k !== best).map(k => P.met[k])), a: [{j: ks.map(k => P.met[k])}], solA: [{j: ks.map(k => P.met[k])}, P.met[best]], clave: [P.met[best]], data: {ks}}; },
    afirma: r => deAfirma(r, LABS.pearl.afirma)
  }
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh8792-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh8792-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh8792)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, casos (descarga de los casos clínicos), simulacro (simulacro de test terminado)'],
  ['eventos[].lab', 'texto', 'Laboratorio (prematuro, rciu, preeclampsia, ensayo, seminograma, bolonia, utero, pearl)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (1.1–3.1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].n', 'entero', 'En «busqueda», resultados que dio PubMed (no se exporta la ecuación); en «informe», ecuaciones incluidas; en «proyecto» e «importa617», apartados'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
