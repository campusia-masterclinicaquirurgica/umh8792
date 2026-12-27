/* ══ umh8792 · «Mis casos clínicos» y «Test de respuesta múltiple». La guía evalúa: casos clínicos y trabajos 25 %, foro, talleres y seminarios 25 %,
   exposición y defensa de trabajos 25 % y examen tipo test 25 %. Un caso por tipo (preeclampsia, crecimiento fetal restringido, esterilidad y contracepción).
   Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  pre: {n: _('Preeclampsia', 'Pre-eclampsia', 'Pré-eclâmpsia'),
    fict: _('Primigesta de 36 años, gestación por FIV con ovodonación, que acude a las 31 semanas por cefalea. Tensión 158/104 mmHg en dos tomas, cociente proteínas/creatinina 0,6, plaquetas 112 × 10⁹/L y transaminasas normales. Cociente sFlt-1/PlGF de 140. Sin antecedentes de interés. Caso ficticio.', 'A 36-year-old primigravida, pregnant through IVF with egg donation, attends at 31 weeks with headache. BP 158/104 mmHg on two readings, protein/creatinine ratio 0.6, platelets 112 × 10⁹/L and normal transaminases. sFlt-1/PlGF ratio 140. No relevant history. Fictional case.', 'Primigesta de 36 anos, gravidez por FIV com doação de ovócitos, que recorre às 31 semanas por cefaleia. Tensão 158/104 mmHg em duas medições, razão proteínas/creatinina 0,6, plaquetas 112 × 10⁹/L e transaminases normais. Razão sFlt-1/PlGF de 140. Sem antecedentes relevantes. Caso fictício.')},
  rci: {n: _('Crecimiento fetal restringido', 'Fetal growth restriction', 'Restrição de crescimento fetal'),
    fict: _('Gestante de 29 años, fumadora de 10 cigarrillos al día, en la semana 30. El peso fetal estimado está en el percentil 4, el IP de las uterinas por encima del p95 y el IP umbilical en el p97, con flujo diastólico presente. Líquido amniótico normal. Caso ficticio.', 'A 29-year-old pregnant woman who smokes 10 cigarettes a day, at week 30. Estimated fetal weight is at the 4th centile, uterine artery PI above the 95th centile and umbilical PI at the 97th, with diastolic flow present. Normal amniotic fluid. Fictional case.', 'Grávida de 29 anos, fumadora de 10 cigarros por dia, na semana 30. O peso fetal estimado está no percentil 4, o IP das uterinas acima do p95 e o IP umbilical no p97, com fluxo diastólico presente. Líquido amniótico normal. Caso fictício.')},
  est: {n: _('Esterilidad', 'Infertility', 'Infertilidade'),
    fict: _('Pareja que busca embarazo desde hace 3 años. Ella tiene 39 años, ciclos regulares, 5 folículos antrales y AMH de 0,8 ng/mL; histerosalpingografía normal. Él, 41 años: volumen 2,5 mL, 12 millones/mL, movilidad progresiva del 25 % y 3 % de formas normales. Caso ficticio.', 'A couple trying to conceive for 3 years. She is 39, with regular cycles, 5 antral follicles and AMH 0.8 ng/mL; normal hysterosalpingography. He is 41: volume 2.5 mL, 12 million/mL, progressive motility 25% and 3% normal forms. Fictional case.', 'Casal que procura engravidar há 3 anos. Ela tem 39 anos, ciclos regulares, 5 folículos antrais e AMH de 0,8 ng/mL; histerossalpingografia normal. Ele, 41 anos: volume 2,5 mL, 12 milhões/mL, mobilidade progressiva de 25 % e 3 % de formas normais. Caso fictício.')},
  con: {n: _('Contracepción', 'Contraception', 'Contraceção'),
    fict: _('Mujer de 24 años, estudiante, con migraña con aura desde la adolescencia, que pide un anticonceptivo. Ha olvidado varias veces la píldora de una amiga que probó. No desea embarazo en los próximos 5 años. IMC 22, no fuma, tensión normal. Caso ficticio.', 'A 24-year-old student with migraine with aura since adolescence who asks for contraception. She forgot several times the pill from a friend that she tried. She does not want pregnancy for the next 5 years. BMI 22, non-smoker, normal BP. Fictional case.', 'Mulher de 24 anos, estudante, com enxaqueca com aura desde a adolescência, que pede um contracetivo. Esqueceu várias vezes a pílula de uma amiga que experimentou. Não deseja gravidez nos próximos 5 anos. IMC 22, não fuma, tensão normal. Caso fictício.')}
};
const SECC_CASO = [
  ['pres', 'Presentación del caso', 'Edad, motivo de consulta, antecedentes y hallazgos que importan.', 40],
  ['diag', 'Exploración y pruebas', 'Qué exploras y qué pides (ecografía, Doppler, analítica, seminograma, reserva ovárica) y cómo lo interpretas.', 40],
  ['estadio', 'Clasificación', 'La clasificación que corresponda (ACOG, Delphi, OMS, Bolonia, ESHRE/ESGE…) con los datos que la justifican.', 20],
  ['comite', 'Decisión terapéutica', 'Opciones, la que propones y por qué, con sus riesgos, y qué preferencias de la paciente pesan.', 60],
  ['seg', 'Seguimiento y pregunta de investigación', 'Cómo seguirías a la paciente y qué pregunta de investigación te sugiere el caso, con el diseño de estudio que usarías.', 40],
  ['refs', 'Bibliografía', 'Una referencia por línea: guías y estudios que apoyan tu plan.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'pre', d: {pre: {}, rci: {}, est: {}, con: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
    box.innerHTML = `<p>${esc(t('Los casos clínicos y trabajos son el 25 % de la nota, y su exposición y defensa otro 25 %. Prepara aquí un caso de cada tipo, de la presentación a la decisión.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Tipo de caso'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Tipo de caso'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no tienes caso? Practica con uno ficticio'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar este caso para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p><textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar los cuatro casos en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Los casos ficticios sirven para practicar: la nota la pone el profesorado con los casos que proponga.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('La presentación ya tiene texto: bórrala si quieres usar el caso ficticio.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Caso ficticio puesto como presentación')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${t('Caso')} ${L(TIPOS_CASO[k].n).toLowerCase()}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh8792_casos_clinicos.docx', await wordDeMarkdown(md0, {titulo: t('Casos clínicos'), kicker: 'UMH 8792', pie: 'umh8792 · UMH 8792'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}

/* ── TEST DE RESPUESTA MÚLTIPLE: 20 preguntas de los ocho laboratorios; acierto +1, fallo y en blanco 0 (la guía no prevé penalización); nota sobre 10 ── */
const N_SIM = 20;
function preguntasSimulacro(seed) {
  const r = prng(seed), pool = [];
  MISIONES.forEach(m => ['pre', ...PLANTILLAS[m.id]].forEach(pl => pool.push([m.id, pl])));
  const out = []; let k = 0;
  while (out.length < N_SIM && k < 400) { const [lab, pl] = pool[Math.floor(r() * pool.length)], q = nuevoReto(lab, pl, Math.floor(r() * 1e9)); k++;
    if ((q.tipo === 'om' || q.tipo === 'vf') && !out.some(x => x.pl === q.pl && JSON.stringify(x.a) === JSON.stringify(q.a))) out.push(q); }
  return out;
}
const puntoSim = (q, resp) => resp === undefined || resp === null ? 0 : (q.tipo === 'vf' ? resp === q.ok : resp === q.ok) ? 1 : 0;
function notaSimulacro(qs, R) { const ac = qs.filter((q, i) => puntoSim(q, R[i]) === 1).length, resp = qs.filter((q, i) => R[i] !== undefined && R[i] !== null).length; return {ac, fa: resp - ac, bl: qs.length - resp, nota: ac / qs.length * 10}; }
function pintaSimulacro() {
  const X = S.simul || (S.simul = {seed: 0, R: {}, fin: false}), box = $('simBox');
  if (!X.seed) { box.innerHTML = `<p>${esc(t('20 preguntas de los ocho laboratorios. Cada acierto suma 1; los fallos no restan. Nota sobre 10.'))}</p><p class="help">${esc(t('En la asignatura, el test es el 25 % de la nota; el resto, casos y trabajos (25 %), foro, talleres y seminarios (25 %) y exposición y defensa (25 %).'))}</p><div class="actions"><button class="btn btn-primary" type="button" id="simEmp">${esc(t('Empezar un test'))}</button></div>`;
    $('simEmp').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); }; return; }
  const qs = preguntasSimulacro(X.seed), V = LABS.meta.vf;
  const ops = (q, i) => q.tipo === 'vf' ? [[true, V.v], [false, V.f]] : q.opc.map((o, j) => [j, o]);
  box.innerHTML = `${X.fin ? (() => { const n = notaSimulacro(qs, X.R); return `<div class="fa-big" style="--c:${n.nota >= 5 ? '#2B7157' : '#BD2A34'}" aria-live="polite">${esc(t('Nota: {0} sobre 10', dec(n.nota, 2)))}</div><p class="help">${esc(t('{0} aciertos, {1} fallos y {2} en blanco.', n.ac, n.fa, n.bl))}</p>`; })() : `<p class="help">${esc(t('Contestadas: {0} de {1}', Object.keys(X.R).length, qs.length))}</p>`}
    <ol class="fa-sim">${qs.map((q, i) => `<li><p>${esc(enunciado(q))}</p><div class="fa-opc" role="group" aria-label="${esc(t('Pregunta {0}', i + 1))}">${ops(q, i).map(([v, o], j) => { const sel = X.R[i] === v, bien = X.fin && v === q.ok; return `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${sel}" ${X.fin ? 'disabled' : ''} class="${bien ? 'fa-bien' : X.fin && sel ? 'fa-mal' : ''}"><span class="fa-let">${'ABCDE'[j]}</span><span>${esc(cap(rt(o)))}</span></button>`; }).join('')}</div>${X.fin ? `<p class="help">${esc(solucion(q))}</p>` : ''}</li>`).join('')}</ol>
    <div class="actions">${X.fin ? `<button class="btn btn-primary" type="button" id="simOtro">${esc(t('Hacer otro test'))}</button>` : `<button class="btn btn-primary" type="button" id="simFin">${esc(t('Terminar y corregir'))}</button>`}</div>`;
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { const i = +b.dataset.q, v = b.dataset.v === 'true' ? true : b.dataset.v === 'false' ? false : +b.dataset.v; X.R[i] = X.R[i] === v ? null : v; if (X.R[i] === null) delete X.R[i]; guarda(); pintaSimulacro(); box.querySelector(`[data-q="${i}"][data-v="${b.dataset.v}"]`).focus(); });
  if ($('simFin')) $('simFin').onclick = () => { X.fin = true; guarda(); registro({v: 'simulacro', n: Math.round(notaSimulacro(qs, X.R).nota * 100) / 100}); pintaSimulacro(); window.scrollTo(0, 0); };
  if ($('simOtro')) $('simOtro').onclick = () => { X.seed = Math.floor(Math.random() * 1e9) + 1; X.R = {}; X.fin = false; guarda(); pintaSimulacro(); };
}
