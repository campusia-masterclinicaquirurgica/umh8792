/* Pruebas de los retos, de los cálculos del núcleo, de las referencias y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js', 'casos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, esPregunta, validaLabs, agrega, prePost, ESQUEMA, catPretermino, cervixCorto, fgr, cocienteSflt, descartaPE, preeclampsia, rar, rrr, nnt, seminograma, bolonia, eshreFondo, pearl, preguntasSimulacro, notaSimulacro, puntoSim};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 8 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'ocho laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('utero', 'clase', s * 31).ok]++; ok(Math.min(...pos) > 140, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* cálculos del núcleo contra valores hechos a mano */
ok([27, 28, 31, 32, 36, 37].map(X.catPretermino).join() === 'extremo,muy,muy,moderado,moderado,termino' && X.cervixCorto(25) && !X.cervixCorto(26), 'categorías de la OMS y cérvix corto en los límites');
const F = o => X.fgr(o);
ok(F({sem: 30, pc: 2}) === 'precoz' && F({sem: 30, pc: 15, aedf: true}) === 'precoz' && F({sem: 30, pc: 8, uta95: true}) === 'precoz' && F({sem: 30, pc: 8}) === 'no' && F({sem: 34, pc: 2}) === 'tardio' && F({sem: 34, pc: 8, cpr5: true}) === 'tardio' && F({sem: 34, pc: 15, cruce: true, ua95: true}) === 'tardio' && F({sem: 34, pc: 8}) === 'no' && F({sem: 34, pc: 15, cpr5: true, ua95: true}) === 'no', 'consenso Delphi del crecimiento fetal restringido');
const PE = o => X.preeclampsia({sem: 32, pas: 150, pad: 95, ...o});
ok(PE({sem: 18}) === 'no' && PE({pas: 130, pad: 85}) === 'no' && PE({}) === 'hta' && PE({protC: 0.3}) === 'pe' && PE({plaq: 90}) === 'grave' && PE({protC: 0.5, pas: 165}) === 'grave' && PE({pas: 165}) === 'hta' && X.descartaPE(X.cocienteSflt(3000, 150)) && !X.descartaPE(39), 'preeclampsia (ACOG) y cociente sFlt-1/PlGF');
ok(X.nnt(0.043, 0.016) === 38 && X.nnt(0.04, 0.02) === 50 && X.nnt(0.02, 0.03) === Infinity && Math.abs(X.rrr(4.3, 1.6) - 0.6279) < 1e-3 && Math.abs(X.rar(0.043, 0.016) - 0.027) < 1e-12, 'RAR, RRR y NNT del ensayo ASPRE (NNT 38)');
const SM = o => X.seminograma({vol: 3, conc: 40, prog: 40, morf: 6, ...o}).join();
ok(SM({}) === 'normozoospermia' && SM({conc: 0}) === 'azoospermia' && SM({prog: 29}) === 'astenozoospermia' && SM({morf: 3}) === 'teratozoospermia' && SM({conc: 15}) === 'oligozoospermia' && SM({vol: 1.3, conc: 20}) === 'hipospermia,oligozoospermia' && SM({vol: 1.3, conc: 40}) === 'hipospermia', 'seminograma con los límites de la OMS 2021');
ok(X.bolonia({edad: 40, amh: 1}).cumple && !X.bolonia({edad: 40}).cumple && X.bolonia({edad: 35, ovocitos: 3, rfa: 6}).n === 2 && X.bolonia({edad: 35, ovocitos: 4, rfa: 7, amh: 1.1}).n === 0, 'criterios de Bolonia');
ok(X.eshreFondo(60, 90) === 'U3' && X.eshreFondo(20, 70) === 'U2' && X.eshreFondo(20, 40) === 'U0' && X.eshreFondo(50, 50) === 'U0', 'ESHRE/ESGE: septo frente a bicorpóreo');
ok(X.pearl(3, 1200) === 3 && Math.abs(X.pearl(1, 3600) - 1 / 3) < 1e-12, 'índice de Pearl');
const qs = X.preguntasSimulacro(12345), R = {}; qs.forEach((q, i) => { if (i < 15) R[i] = q.ok; else if (i < 18) R[i] = q.tipo === 'vf' ? !q.ok : (q.ok + 1) % q.opc.length; });
const n = X.notaSimulacro(qs, R);
ok(qs.length === 20 && qs.every(q => q.tipo === 'om' || q.tipo === 'vf') && JSON.stringify(X.preguntasSimulacro(12345).map(q => q.id)) === JSON.stringify(qs.map(q => q.id)) && n.ac === 15 && n.fa === 3 && n.bl === 2 && Math.abs(n.nota - 7.5) < 1e-9, 'test: 20 preguntas deterministas; 15 aciertos, 3 fallos y 2 en blanco dan un 7,5 (sin penalización)');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.utero.retos.fondo.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'fuentes', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {'1.1': 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 1 && X.RA.every(r => r.literal) && X.TEMAS.every(t => X.MISIONES.some(m => m.temas.includes(t.id))), 'el objetivo literal y todos los temas tienen laboratorio');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
