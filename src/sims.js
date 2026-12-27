/* ══ umh8792 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;

/* 1 · parto pretérmino */
SIM.prematuro = {pinta(box) {
  const Sm = ini(lab('prematuro').sim, {s: 30, mm: 20});
  box.innerHTML = `<h3>${ico('route')} ${esc(t('Edad gestacional y cérvix'))}</h3><div class="fa-ctl">${sl('prematuro', 's', Sm.s, 22, 41, 1, t('Semanas al nacer'))}</div><div class="fa-ctl">${sl('prematuro', 'mm', Sm.mm, 5, 45, 1, t('Longitud cervical a las 20 semanas'), 'mm')}</div><div id="pm-out" aria-live="polite"></div>`;
  const pinta = () => { const P = LABS.prematuro, k = catPretermino(Sm.s), W = 460, H = 60, X = esc1(22, 41, 20, W - 20), C = {extremo: CL.rojo, muy: '#865300', moderado: CL.azul, termino: CL.verde};
    const dib = [[22, 28, 'extremo'], [28, 32, 'muy'], [32, 37, 'moderado'], [37, 41, 'termino']].map(([a, b, c]) => `<rect x="${X(a)}" y="14" width="${X(b) - X(a)}" height="18" fill="${C[c]}" opacity="${c === k ? 1 : 0.3}"/>`).join('') + [28, 32, 37].map(v => `<text x="${X(v)}" y="48" font-size="11" text-anchor="middle" fill="${CL.gris}">${v}</text>`).join('') + `<path d="M${X(Sm.s)} 6 v34" stroke="${CL.tinta}" stroke-width="2"/>`;
    $('pm-out').innerHTML = `<div class="fa-fig">${svgT(W, H, t('Categorías de la OMS por semanas'), dib)}</div>${big(C[k], L(P.cat[k]))}<div class="fa-fb ${cervixCorto(Sm.mm) ? '' : 'ok'}">${esc(cervixCorto(Sm.mm) ? t('Cérvix corto: progesterona vaginal') : t('Cérvix no corto: sin indicación de progesterona por la longitud'))}</div>`; };
  enlaza('prematuro', box, () => { salida('prematuro', 's', Sm.s); salida('prematuro', 'mm', Sm.mm, 'mm'); pinta(); }); pinta();
}};

/* 2 · crecimiento fetal restringido */
SIM.rciu = {pinta(box) {
  const R = LABS.rciu, Sm = ini(lab('rciu').sim, {sem: 34, pc: 8, aedf: 0, uta95: 0, ua95: 0, cruce: 0, cpr5: 1});
  const dops = Sm.sem < 32 ? ['aedf', 'uta95', 'ua95'] : ['cruce', 'cpr5', 'ua95'];
  box.innerHTML = `<h3>${ico('chart')} ${esc(t('Biometría y Doppler'))}</h3><div class="fa-ctl">${sl('rciu', 'sem', Sm.sem, 24, 40, 1, t('Semanas'))}</div><div class="fa-ctl">${sl('rciu', 'pc', Sm.pc, 1, 50, 1, t('Percentil de peso o circunferencia abdominal'))}</div>
    ${dops.map(k => fila(Sm, cap(L(R.dop[k])), k, sn())).join('')}<p class="help">${esc(t('Los Doppler que cuentan cambian a partir de las 32 semanas: mueve las semanas y pulsa cualquier botón para verlos.'))}</p><div id="rc-out" aria-live="polite"></div>`;
  const pinta = () => { const k = fgr({...Sm, aedf: !!Sm.aedf, uta95: !!Sm.uta95, ua95: !!Sm.ua95, cruce: !!Sm.cruce, cpr5: !!Sm.cpr5});
    $('rc-out').innerHTML = big(k === 'no' ? CL.verde : CL.rojo, L(R.tipo[k])); };
  enlaza('rciu', box, () => { salida('rciu', 'sem', Sm.sem); salida('rciu', 'pc', Sm.pc); pinta(); }); pinta();
}};

/* 3 · preeclampsia */
SIM.preeclampsia = {pinta(box) {
  const P = LABS.preeclampsia, Sm = ini(lab('preeclampsia').sim, {sem: 32, pas: 148, pad: 94, prot: 0.4, plaq: 180, creat: 0, transam2: 0, cefalea: 0, sflt: 3000, plgf: 150});
  box.innerHTML = `<h3>${ico('scale')} ${esc(t('Tensión, proteinuria y analítica'))}</h3><div class="fa-ctl">${sl('preeclampsia', 'sem', Sm.sem, 14, 40, 1, t('Semanas'))}</div><div class="fa-ctl">${sl('preeclampsia', 'pas', Sm.pas, 100, 190, 1, t('Sistólica'), 'mmHg')}</div><div class="fa-ctl">${sl('preeclampsia', 'pad', Sm.pad, 60, 130, 1, t('Diastólica'), 'mmHg')}</div>
    <div class="fa-ctl">${sl('preeclampsia', 'prot', Sm.prot, 0, 3, 0.05, t('Cociente proteínas/creatinina'))}</div><div class="fa-ctl">${sl('preeclampsia', 'plaq', Sm.plaq, 30, 400, 5, t('Plaquetas'), '× 10⁹/L')}</div>
    ${fila(Sm, t('Creatinina > 1,1 mg/dL'), 'creat', sn())}${fila(Sm, t('Transaminasas al doble'), 'transam2', sn())}${fila(Sm, t('Cefalea o alteraciones visuales'), 'cefalea', sn())}<div id="pe-out" aria-live="polite"></div>
    <h3>${esc(t('Cociente sFlt-1/PlGF'))}</h3><div class="fa-ctl">${sl('preeclampsia', 'sflt', Sm.sflt, 500, 15000, 100, 'sFlt-1', 'pg/mL')}</div><div class="fa-ctl">${sl('preeclampsia', 'plgf', Sm.plgf, 10, 600, 5, 'PlGF', 'pg/mL')}</div><div id="pe-rat" aria-live="polite"></div>`;
  const pinta = () => { const k = preeclampsia({sem: Sm.sem, pas: Sm.pas, pad: Sm.pad, protC: Sm.prot, plaq: Sm.plaq, creat: Sm.creat ? 1.5 : 0.7, transam2: !!Sm.transam2, cefalea: !!Sm.cefalea}), c = cocienteSflt(Sm.sflt, Sm.plgf);
    $('pe-out').innerHTML = big(k === 'no' ? CL.verde : k === 'hta' ? '#865300' : CL.rojo, L(P.dx[k])) + (Sm.sem < 20 && (Sm.pas >= 140 || Sm.pad >= 90) ? `<p class="help">${esc(t('Antes de la semana 20, la hipertensión se considera crónica.'))}</p>` : '');
    $('pe-rat').innerHTML = big(descartaPE(c) ? CL.verde : CL.rojo, t('Cociente {0}', dec(c, 1)) + ' · ' + (descartaPE(c) ? t('≤ 38: descarta preeclampsia en la semana siguiente') : t('> 38: riesgo aumentado, vigilar'))); };
  enlaza('preeclampsia', box, () => { ['sem', 'pas', 'pad', 'prot', 'plaq', 'sflt', 'plgf'].forEach(k => salida('preeclampsia', k, Sm[k], {pas: 'mmHg', pad: 'mmHg', plaq: '× 10⁹/L', sflt: 'pg/mL', plgf: 'pg/mL'}[k] || '')); pinta(); }); pinta();
}};

/* 4 · ensayo */
SIM.ensayo = {pinta(box) {
  const Sm = ini(lab('ensayo').sim, {pc: 4.3, pt: 1.6});
  box.innerHTML = `<h3>${ico('users')} ${esc(t('Grupo control y grupo tratado'))}</h3><div class="fa-ctl">${sl('ensayo', 'pc', Sm.pc, 0.5, 40, 0.1, t('Riesgo sin tratamiento'), '%')}</div><div class="fa-ctl">${sl('ensayo', 'pt', Sm.pt, 0.1, 40, 0.1, t('Riesgo con tratamiento'), '%')}</div><div id="en-out" aria-live="polite"></div>`;
  const pinta = () => { const a = rar(Sm.pc / 100, Sm.pt / 100), n = nnt(Sm.pc / 100, Sm.pt / 100);
    $('en-out').innerHTML = `${lectura([[t('Reducción absoluta'), dec(a * 100, 1) + ' ' + t('puntos')], [t('Reducción relativa'), por(rrr(Sm.pc, Sm.pt), 0)], ['NNT', isFinite(n) ? String(n) : '—']])}${big(a > 0 ? CL.verde : CL.rojo, a > 0 ? t('Hay que tratar a {0} para evitar un evento', n) : t('El tratamiento no reduce el riesgo'))}<p class="help">${esc(t('Valores de partida: ensayo ASPRE (Rolnik et al., 2017), preeclampsia pretérmino con placebo y con aspirina.'))}</p>`; };
  enlaza('ensayo', box, () => { salida('ensayo', 'pc', Sm.pc, '%'); salida('ensayo', 'pt', Sm.pt, '%'); pinta(); }); pinta();
}};

/* 5 · seminograma */
SIM.seminograma = {pinta(box) {
  const M = LABS.seminograma, Sm = ini(lab('seminograma').sim, {vol: 3, conc: 40, prog: 18, morf: 6});
  box.innerHTML = `<h3>${ico('flask')} ${esc(t('Muestra de semen'))}</h3><div class="fa-ctl">${sl('seminograma', 'vol', Sm.vol, 0.5, 6, 0.1, t('Volumen'), 'mL')}</div><div class="fa-ctl">${sl('seminograma', 'conc', Sm.conc, 0, 150, 1, t('Concentración'), t('millones/mL'))}</div>
    <div class="fa-ctl">${sl('seminograma', 'prog', Sm.prog, 0, 80, 1, t('Movilidad progresiva'), '%')}</div><div class="fa-ctl">${sl('seminograma', 'morf', Sm.morf, 0, 20, 1, t('Formas normales'), '%')}</div><div id="se-out" aria-live="polite"></div>`;
  const pinta = () => { const a = seminograma(Sm), Lm = LIM_SEMEN, f = (v, l) => v < l ? CL.rojo : CL.verde;
    $('se-out').innerHTML = `${lectura([[t('Total'), dec(Sm.vol * Sm.conc, 0) + ' M'], [t('Límite total'), Lm.total + ' M'], [t('Límites'), `${dec(Lm.vol, 1)} mL · ${Lm.conc} M/mL · ${Lm.prog} % · ${Lm.morf} %`]])}${big(a[0] === 'normozoospermia' ? CL.verde : CL.rojo, a.map(k => L(M.alt[k])).join(' · '))}`; };
  enlaza('seminograma', box, () => { salida('seminograma', 'vol', Sm.vol, 'mL'); salida('seminograma', 'conc', Sm.conc, t('millones/mL')); salida('seminograma', 'prog', Sm.prog, '%'); salida('seminograma', 'morf', Sm.morf, '%'); pinta(); }); pinta();
}};

/* 6 · Bolonia */
SIM.bolonia = {pinta(box) {
  const B = LABS.bolonia, Sm = ini(lab('bolonia').sim, {edad: 41, previo: 0, ovocitos: 3, rfa: 5, amh: 0.7});
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Paciente de FIV'))}</h3><div class="fa-ctl">${sl('bolonia', 'edad', Sm.edad, 25, 45, 1, t('Edad'), t('años'))}</div>${fila(Sm, t('Ciclo previo convencional'), 'previo', sn())}
    ${Sm.previo ? `<div class="fa-ctl">${sl('bolonia', 'ovocitos', Sm.ovocitos, 0, 15, 1, t('Ovocitos obtenidos'))}</div>` : ''}<div class="fa-ctl">${sl('bolonia', 'rfa', Sm.rfa, 0, 25, 1, t('Recuento de folículos antrales'))}</div><div class="fa-ctl">${sl('bolonia', 'amh', Sm.amh, 0.1, 5, 0.1, 'AMH', 'ng/mL')}</div><div id="bo-out" aria-live="polite"></div>`;
  const pinta = () => { const x = bolonia({edad: Sm.edad, ovocitos: Sm.previo ? Sm.ovocitos : 99, rfa: Sm.rfa, amh: Sm.amh}), ck = (b, txt) => `<li class="${b ? 'v-bien' : ''}">${b ? '✓' : '○'} ${esc(txt)}</li>`;
    $('bo-out').innerHTML = `<ul class="fa-tareas">${ck(x.edad, t('Edad de 40 años o más'))}${ck(x.previa, t('3 ovocitos o menos en un ciclo previo'))}${ck(x.reserva, t('Reserva baja: folículos antrales < 7 o AMH < 1,1'))}</ul>${big(x.cumple ? CL.rojo : CL.verde, t('{0} de 3', x.n) + ' · ' + L(x.cumple ? B.cum.si : B.cum.no))}`; };
  enlaza('bolonia', box, () => { salida('bolonia', 'edad', Sm.edad, t('años')); salida('bolonia', 'ovocitos', Sm.ovocitos); salida('bolonia', 'rfa', Sm.rfa); salida('bolonia', 'amh', Sm.amh, 'ng/mL'); pinta(); }); pinta();
}};

/* 7 · útero */
SIM.utero = {pinta(box) {
  const U = LABS.utero, Sm = ini(lab('utero').sim, {ext: 20, int: 70});
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Fondo uterino en la ecografía 3D'))}</h3><div class="fa-ctl">${sl('utero', 'ext', Sm.ext, 0, 100, 5, t('Hendidura externa'), '%')}</div><div class="fa-ctl">${sl('utero', 'int', Sm.int, 0, 100, 5, t('Hendidura interna'), '%')}</div><div id="ut-out" aria-live="polite"></div>`;
  const pinta = () => { const k = eshreFondo(Sm.ext, Sm.int), W = 300, H = 170, e = 40 * Sm.ext / 100, i = 70 * Sm.int / 100;
    const dib = `<path d="M50 30 Q100 30 150 ${30 + e} Q200 30 250 30 Q260 110 175 160 L125 160 Q40 110 50 30Z" fill="#F3D9D9" stroke="${CL.tinta}"/>
      <path d="M90 60 Q120 60 150 ${60 + i} Q180 60 210 60 Q200 110 160 140 L140 140 Q100 110 90 60Z" fill="#fff" stroke="${CL.gris}"/>`;
    $('ut-out').innerHTML = `<div class="fa-fig">${svgT(W, H, t('Corte coronal esquemático del útero'), dib)}</div>${big(k === 'U0' ? CL.verde : CL.morado, L(U.u[k]))}<p class="help">${esc(t('Solo se valora el fondo: las clases U1, U4 y U5 se ven en otros retos.'))}</p>`; };
  enlaza('utero', box, () => { salida('utero', 'ext', Sm.ext, '%'); salida('utero', 'int', Sm.int, '%'); pinta(); }); pinta();
}};

/* 8 · Pearl */
SIM.pearl = {pinta(box) {
  const P = LABS.pearl, Sm = ini(lab('pearl').sim, {e: 3, m: 1200});
  box.innerHTML = `<h3>${ico('check')} ${esc(t('Estudio de un anticonceptivo'))}</h3><div class="fa-ctl">${sl('pearl', 'e', Sm.e, 0, 30, 1, t('Embarazos'))}</div><div class="fa-ctl">${sl('pearl', 'm', Sm.m, 120, 12000, 120, t('Meses de uso'))}</div><div id="pl-out" aria-live="polite"></div>
    <h3>${esc(t('Uso perfecto y uso habitual, primer año'))}</h3><div id="pl-tab"></div><p class="help">${esc(t('Porcentaje de mujeres con un embarazo no deseado en el primer año de uso (Trussell, 2011).'))}</p>`;
  const pinta = () => { $('pl-out').innerHTML = big(CL.azul, t('Índice de Pearl {0}', dec(pearl(Sm.e, Sm.m), 2))); };
  const ks = Object.keys(P.falla), W = 460, H = 24 * ks.length + 10, X = esc1(0, 30, 150, W - 20);
  const dib = ks.map((k, j) => { const [h, p] = P.falla[k], y = 8 + j * 24; return `<text x="144" y="${y + 13}" font-size="11" text-anchor="end" fill="${CL.tinta}">${esc(L(P.met[k]))}</text><rect x="150" y="${y}" width="${Math.max(1, X(h) - 150)}" height="9" fill="${CL.rosa}"/><rect x="150" y="${y + 10}" width="${Math.max(1, X(p) - 150)}" height="7" fill="${CL.verde}"/><text x="${X(h) + 4}" y="${y + 9}" font-size="10" fill="${CL.gris}">${dec(h, h < 1 ? 2 : 0)}</text>`; }).join('');
  $('pl-tab').innerHTML = `<div class="fa-fig">${svgT(W, H, t('Embarazos no deseados el primer año, uso habitual y uso perfecto'), dib)}</div><p class="help"><span class="fa-sem" style="background:${CL.rosa}"></span> ${esc(t('uso habitual'))} · <span class="fa-sem" style="background:${CL.verde}"></span> ${esc(t('uso perfecto'))}</p>`;
  enlaza('pearl', box, () => { salida('pearl', 'e', Sm.e); salida('pearl', 'm', Sm.m); pinta(); }); pinta();
}};
