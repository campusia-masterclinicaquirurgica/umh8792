/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Las pacientes y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Las pacientes y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The patients and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. As doentes e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye a las guías clínicas, a la valoración multidisciplinar ni al criterio de tu tutor.', 'For learning: it does not replace clinical guidelines, multidisciplinary assessment or your tutor’s judgement.', 'Para aprender: não substitui as guias clínicas, a avaliação multidisciplinar nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },

  /* ── 1 · Diseños de investigación ── */

  /* ── 1 · Parto pretérmino ── */
  prematuro: {
    ciclo: {
      experimenta: _('Cambia la edad gestacional y la longitud cervical y mira la categoría de la OMS y si está indicada la progesterona vaginal.', 'Change gestational age and cervical length and see the WHO category and whether vaginal progesterone is indicated.', 'Mude a idade gestacional e o comprimento cervical e veja a categoria da OMS e se está indicada a progesterona vaginal.'),
      explica: _('Explica cómo se clasifica el parto pretérmino y por qué se mide el cérvix en el segundo trimestre.', 'Explain how preterm birth is classified and why the cervix is measured in the second trimester.', 'Explique como se classifica o parto pré-termo e porque se mede o colo no segundo trimestre.'),
      conceptos: [
        _c('sem', _('cortes de 28, 32 y 37 semanas', 'cut-offs at 28, 32 and 37 weeks', 'cortes de 28, 32 e 37 semanas'), '28|32|37|extremo|muy prematuro', '28|32|37|extremely|very preterm', '28|32|37|extremo|muito prematuro'),
        _c('cx', _('cérvix corto ≤ 25 mm', 'short cervix ≤ 25 mm', 'colo curto ≤ 25 mm'), '25 mm|cervix corto|longitud cervical|ecografia transvaginal', '25 mm|short cervix|cervical length|transvaginal', '25 mm|colo curto|comprimento cervical|ecografia transvaginal'),
        _c('prog', _('progesterona vaginal', 'vaginal progesterone', 'progesterona vaginal'), 'progesterona', 'progesterone', 'progesterona'),
        _c('morb', _('morbimortalidad', 'morbidity and mortality', 'morbimortalidade'), 'mortalidad|morbilidad|secuelas|neonatal', 'mortality|morbidity|sequelae|neonatal', 'mortalidade|morbilidade|sequelas|neonatal')
      ]
    },
    cat: {extremo: _('Extremadamente prematuro (< 28 semanas)', 'Extremely preterm (< 28 weeks)', 'Extremamente prematuro (< 28 semanas)'), muy: _('Muy prematuro (28 a < 32)', 'Very preterm (28 to < 32)', 'Muito prematuro (28 a < 32)'), moderado: _('Prematuro moderado o tardío (32 a < 37)', 'Moderate or late preterm (32 to < 37)', 'Prematuro moderado ou tardio (32 a < 37)'), termino: _('A término (≥ 37)', 'Term (≥ 37)', 'De termo (≥ 37)')},
    prog: {si: _('Progesterona vaginal', 'Vaginal progesterone', 'Progesterona vaginal'), no: _('No está indicada por la longitud cervical', 'Not indicated by cervical length', 'Não está indicada pelo comprimento cervical'), cerclaje: _('Cerclaje en toda gestante', 'Cerclage for every pregnant woman', 'Cerclage em toda a grávida'), reposo: _('Reposo absoluto en cama', 'Strict bed rest', 'Repouso absoluto no leito')},
    preOp: [_('Sí: un cérvix de 20 mm es corto y la progesterona vaginal reduce el parto pretérmino', 'Yes: a 20 mm cervix is short and vaginal progesterone reduces preterm birth', 'Sim: um colo de 20 mm é curto e a progesterona vaginal reduz o parto pré-termo'), _('No: solo si ya hay contracciones', 'No: only if there are contractions', 'Não: só se já houver contrações'), _('No: el cérvix solo importa en el tercer trimestre', 'No: the cervix only matters in the third trimester', 'Não: o colo só importa no terceiro trimestre'), _('Sí: reposo en cama', 'Yes: bed rest', 'Sim: repouso no leito')],
    afirma: [
      {v: true, txt: _('Un parto a las 30 semanas es muy prematuro según la OMS.', 'A birth at 30 weeks is very preterm according to WHO.', 'Um parto às 30 semanas é muito prematuro segundo a OMS.'), por: _('Muy prematuro: de 28 a menos de 32 semanas.', 'Very preterm: 28 to under 32 weeks.', 'Muito prematuro: de 28 a menos de 32 semanas.')},
      {v: false, txt: _('El parto pretérmino es el que ocurre antes de las 34 semanas.', 'Preterm birth is birth before 34 weeks.', 'O parto pré-termo é o que ocorre antes das 34 semanas.'), por: _('Es antes de las 37 semanas completas.', 'It is before 37 completed weeks.', 'É antes das 37 semanas completas.')},
      {v: true, txt: _('El metaanálisis de datos individuales de Romero (2018) apoya la progesterona vaginal con cérvix ≤ 25 mm en gestación única.', 'Romero’s individual-patient meta-analysis (2018) supports vaginal progesterone with a cervix ≤ 25 mm in singleton pregnancy.', 'A meta-análise de dados individuais de Romero (2018) apoia a progesterona vaginal com colo ≤ 25 mm em gestação única.'), por: _('Redujo el parto antes de las 33 semanas.', 'It reduced birth before 33 weeks.', 'Reduziu o parto antes das 33 semanas.')},
      {v: false, txt: _('El reposo en cama está demostrado para prevenir el parto pretérmino.', 'Bed rest is proven to prevent preterm birth.', 'O repouso no leito está demonstrado para prevenir o parto pré-termo.'), por: _('No hay pruebas de beneficio y tiene riesgos.', 'There is no evidence of benefit and it has risks.', 'Não há provas de benefício e tem riscos.')}
    ],
    retos: {
      pre: {enun: _('Gestante de 21 semanas, sin síntomas, con un cérvix de 20 mm en la ecografía transvaginal. ¿Está indicado un tratamiento?', 'A 21-week pregnant woman without symptoms has a 20 mm cervix on transvaginal ultrasound. Is treatment indicated?', 'Grávida de 21 semanas, sem sintomas, com um colo de 20 mm na ecografia transvaginal. Está indicado um tratamento?'),
        pistas: [_('El corte de cérvix corto es 25 mm.', 'The short-cervix cut-off is 25 mm.', 'O corte de colo curto é 25 mm.')], sol: _('Sí: progesterona vaginal.', 'Yes: vaginal progesterone.', 'Sim: progesterona vaginal.')},
      cat: {enun: _('Nacimiento a las {0} semanas. ¿Qué categoría de la OMS?', 'Birth at {0} weeks. Which WHO category?', 'Nascimento às {0} semanas. Que categoria da OMS?'),
        pistas: [_('Cortes en 28, 32 y 37 semanas.', 'Cut-offs at 28, 32 and 37 weeks.', 'Cortes às 28, 32 e 37 semanas.')], sol: _('{1}.', '{1}.', '{1}.')},
      cervix: {enun: _('Gestación única de 20 semanas, sin síntomas, con un cérvix de {0} mm. ¿Qué propones?', 'Singleton pregnancy at 20 weeks, without symptoms, cervix {0} mm. What do you propose?', 'Gestação única de 20 semanas, sem sintomas, com um colo de {0} mm. O que propõe?'),
        pistas: [_('≤ 25 mm es cérvix corto.', '≤ 25 mm is a short cervix.', '≤ 25 mm é colo curto.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Crecimiento fetal restringido ── */
  rciu: {
    ciclo: {
      experimenta: _('Cambia la edad gestacional, el percentil de peso o de circunferencia abdominal y los Doppler, y mira si cumple el consenso Delphi.', 'Change gestational age, the estimated weight or abdominal circumference centile and the Dopplers, and see whether the Delphi consensus is met.', 'Mude a idade gestacional, o percentil de peso ou de perímetro abdominal e os Doppler, e veja se cumpre o consenso Delphi.'),
      explica: _('Explica en qué se diferencia el feto pequeño del crecimiento restringido y por qué se separan el precoz y el tardío.', 'Explain how a small fetus differs from growth restriction and why early and late are separated.', 'Explique em que se distingue o feto pequeno da restrição de crescimento e porque se separam a precoce e a tardia.'),
      conceptos: [
        _c('p3', _('percentil 3 como criterio único', 'the 3rd centile as a solo criterion', 'percentil 3 como critério único'), 'percentil 3|p3|< 3', '3rd centile|p3|< 3', 'percentil 3|p3|< 3'),
        _c('dop', _('Doppler umbilical y uterino', 'umbilical and uterine Doppler', 'Doppler umbilical e uterino'), 'doppler|umbilical|uterina|flujo diastolico', 'doppler|umbilical|uterine|diastolic flow', 'doppler|umbilical|uterina|fluxo diastolico'),
        _c('32', _('corte de 32 semanas', '32-week cut-off', 'corte das 32 semanas'), '32|precoz|tardio', '32|early|late', '32|precoce|tardia'),
        _c('peq', _('pequeño constitucional', 'constitutionally small', 'pequeno constitucional'), 'pequeno|constitucional|sano|pequeno para la edad', 'small|constitutional|healthy|small for gestational', 'pequeno|constitucional|saudavel|leve para a idade')
      ]
    },
    tipo: {precoz: _('Crecimiento restringido precoz', 'Early growth restriction', 'Restrição de crescimento precoce'), tardio: _('Crecimiento restringido tardío', 'Late growth restriction', 'Restrição de crescimento tardia'), no: _('No cumple los criterios Delphi', 'Does not meet the Delphi criteria', 'Não cumpre os critérios Delphi')},
    pac: _('{0} semanas, percentil {1}; {2}', '{0} weeks, centile {1}; {2}', '{0} semanas, percentil {1}; {2}'),
    sinDop: _('Doppler normales', 'normal Dopplers', 'Doppler normais'),
    dop: {aedf: _('flujo diastólico ausente en la umbilical', 'absent end-diastolic flow in the umbilical artery', 'fluxo diastólico ausente na umbilical'), uta95: _('IP de las uterinas > p95', 'uterine artery PI > 95th centile', 'IP das uterinas > p95'), ua95: _('IP umbilical > p95', 'umbilical PI > 95th centile', 'IP umbilical > p95'), cruce: _('ha caído más de dos cuartiles', 'has crossed more than two quartiles', 'caiu mais de dois quartis'), cpr5: _('índice cerebroplacentario < p5', 'cerebroplacental ratio < 5th centile', 'índice cerebroplacentário < p5')},
    preOp: [_('Sí: un percentil por debajo de 3 basta por sí solo', 'Yes: a centile below 3 is enough on its own', 'Sim: um percentil abaixo de 3 basta por si só'), _('No: hacen falta Doppler alterados', 'No: abnormal Dopplers are needed', 'Não: são precisos Doppler alterados'), _('No: solo si pesa menos de 2500 g al nacer', 'No: only if it weighs under 2,500 g at birth', 'Não: só se pesar menos de 2500 g ao nascer'), _('No: es un feto pequeño constitucional', 'No: it is a constitutionally small fetus', 'Não: é um feto pequeno constitucional')],
    afirma: [
      {v: true, txt: _('En el consenso Delphi, el flujo diastólico ausente en la umbilical basta para el crecimiento restringido precoz.', 'In the Delphi consensus, absent umbilical end-diastolic flow is enough for early growth restriction.', 'No consenso Delphi, o fluxo diastólico ausente na umbilical basta para a restrição de crescimento precoce.'), por: _('Es un criterio único.', 'It is a solo criterion.', 'É um critério único.')},
      {v: false, txt: _('Todo feto por debajo del percentil 10 tiene crecimiento restringido.', 'Every fetus below the 10th centile has growth restriction.', 'Todo o feto abaixo do percentil 10 tem restrição de crescimento.'), por: _('Muchos son pequeños sanos; hacen falta otros criterios.', 'Many are healthy small fetuses; other criteria are needed.', 'Muitos são pequenos saudáveis; são precisos outros critérios.')},
      {v: true, txt: _('El crecimiento restringido tardío se define a partir de las 32 semanas.', 'Late growth restriction is defined from 32 weeks.', 'A restrição de crescimento tardia define-se a partir das 32 semanas.'), por: _('Antes de 32, precoz.', 'Before 32, early.', 'Antes das 32, precoce.')},
      {v: false, txt: _('El índice cerebroplacentario es el IP umbilical dividido por el de la cerebral media.', 'The cerebroplacental ratio is the umbilical PI divided by the middle cerebral PI.', 'O índice cerebroplacentário é o IP umbilical dividido pelo da cerebral média.'), por: _('Es al revés: cerebral media entre umbilical.', 'It is the other way round: middle cerebral over umbilical.', 'É ao contrário: cerebral média sobre umbilical.')}
    ],
    retos: {
      pre: {enun: _('Feto de 34 semanas con peso estimado en el percentil 2 y Doppler normales. ¿Cumple el consenso Delphi de crecimiento restringido?', 'A 34-week fetus with estimated weight at the 2nd centile and normal Dopplers. Does it meet the Delphi consensus for growth restriction?', 'Feto de 34 semanas com peso estimado no percentil 2 e Doppler normais. Cumpre o consenso Delphi de restrição de crescimento?'),
        pistas: [_('Hay un criterio que basta solo.', 'There is a criterion that is enough on its own.', 'Há um critério que basta sozinho.')], sol: _('Sí: percentil < 3.', 'Yes: centile < 3.', 'Sim: percentil < 3.')},
      tipo: {enun: _('{0}. ¿Qué dice el consenso Delphi?', '{0}. What does the Delphi consensus say?', '{0}. O que diz o consenso Delphi?'),
        pistas: [_('Precoz (< 32 s): p < 3, flujo ausente, o p < 10 con Doppler alterado. Tardío: p < 3, o dos de tres (p < 10, caída de cuartiles, ICP < p5 o IP umbilical > p95).', 'Early (< 32 w): c < 3, absent flow, or c < 10 with abnormal Doppler. Late: c < 3, or two of three (c < 10, quartile crossing, CPR < 5th or UA PI > 95th).', 'Precoce (< 32 s): p < 3, fluxo ausente, ou p < 10 com Doppler alterado. Tardia: p < 3, ou dois de três (p < 10, queda de quartis, ICP < p5 ou IP umbilical > p95).')], sol: _('{1}.', '{1}.', '{1}.')},
      icp: {enun: _('IP de la cerebral media {0} e IP de la umbilical {1}. ¿Cuánto vale el índice cerebroplacentario?', 'Middle cerebral PI {0} and umbilical PI {1}. What is the cerebroplacental ratio?', 'IP da cerebral média {0} e IP da umbilical {1}. Quanto vale o índice cerebroplacentário?'),
        pistas: [_('Cerebral media entre umbilical.', 'Middle cerebral divided by umbilical.', 'Cerebral média a dividir pela umbilical.')], sol: _('{2}.', '{2}.', '{2}.')},
      afirma: _VF
    }
  },

  /* ── 3 · Preeclampsia ── */
  preeclampsia: {
    ciclo: {
      experimenta: _('Cambia la tensión, la proteinuria, la analítica y los síntomas y mira el diagnóstico; después, el cociente sFlt-1/PlGF.', 'Change blood pressure, proteinuria, bloods and symptoms and see the diagnosis; then the sFlt-1/PlGF ratio.', 'Mude a tensão, a proteinúria, as análises e os sintomas e veja o diagnóstico; depois, a razão sFlt-1/PlGF.'),
      explica: _('Explica qué distingue la hipertensión gestacional de la preeclampsia y para qué sirve un cociente sFlt-1/PlGF ≤ 38.', 'Explain what distinguishes gestational hypertension from pre-eclampsia and what an sFlt-1/PlGF ratio ≤ 38 is for.', 'Explique o que distingue a hipertensão gestacional da pré-eclâmpsia e para que serve uma razão sFlt-1/PlGF ≤ 38.'),
      conceptos: [
        _c('hta', _('140/90 tras la semana 20', '140/90 after week 20', '140/90 após a semana 20'), '140|90|semana 20|20 semanas', '140|90|week 20|20 weeks', '140|90|semana 20|20 semanas'),
        _c('prot', _('proteinuria o daño de órgano', 'proteinuria or organ damage', 'proteinúria ou lesão de órgão'), 'proteinuria|plaquetas|creatinina|transaminasas|organo', 'proteinuria|platelets|creatinine|transaminases|organ', 'proteinuria|plaquetas|creatinina|transaminases|orgao'),
        _c('grave', _('criterios de gravedad 160/110', 'severe features 160/110', 'critérios de gravidade 160/110'), '160|110|grave|gravedad', '160|110|severe', '160|110|grave|gravidade'),
        _c('ratio', _('cociente ≤ 38 descarta', 'ratio ≤ 38 rules out', 'razão ≤ 38 exclui'), '38|descarta|valor predictivo negativo|sflt', '38|rule out|rules out|negative predictive|sflt', '38|exclui|valor preditivo negativo|sflt')
      ]
    },
    dx: {no: _('Sin trastorno hipertensivo del embarazo', 'No hypertensive disorder of pregnancy', 'Sem perturbação hipertensiva da gravidez'), hta: _('Hipertensión gestacional', 'Gestational hypertension', 'Hipertensão gestacional'), pe: _('Preeclampsia sin criterios de gravedad', 'Pre-eclampsia without severe features', 'Pré-eclâmpsia sem critérios de gravidade'), grave: _('Preeclampsia con criterios de gravedad', 'Pre-eclampsia with severe features', 'Pré-eclâmpsia com critérios de gravidade')},
    pac: _('{0} semanas, tensión {1}/{2} mmHg, proteínas/creatinina {3}, plaquetas {4} × 10⁹/L', '{0} weeks, BP {1}/{2} mmHg, protein/creatinine {3}, platelets {4} × 10⁹/L', '{0} semanas, tensão {1}/{2} mmHg, proteínas/creatinina {3}, plaquetas {4} × 10⁹/L'),
    preOp: [_('Muy poco probable en la semana siguiente: un cociente ≤ 38 tiene un valor predictivo negativo muy alto', 'Very unlikely in the next week: a ratio ≤ 38 has a very high negative predictive value', 'Muito pouco provável na semana seguinte: uma razão ≤ 38 tem um valor preditivo negativo muito alto'), _('Segura: el cociente confirma el diagnóstico', 'Certain: the ratio confirms the diagnosis', 'Certa: a razão confirma o diagnóstico'), _('No se puede decir nada sin proteinuria de 24 horas', 'Nothing can be said without a 24-hour proteinuria', 'Nada se pode dizer sem proteinúria de 24 horas'), _('Probable: cualquier cociente por encima de 10 es patológico', 'Likely: any ratio above 10 is abnormal', 'Provável: qualquer razão acima de 10 é patológica')],
    afirma: [
      {v: true, txt: _('La preeclampsia puede diagnosticarse sin proteinuria si hay daño de órgano.', 'Pre-eclampsia can be diagnosed without proteinuria if there is organ damage.', 'A pré-eclâmpsia pode diagnosticar-se sem proteinúria se houver lesão de órgão.'), por: _('Plaquetas < 100, creatinina > 1,1, transaminasas al doble, edema de pulmón o síntomas neurológicos.', 'Platelets < 100, creatinine > 1.1, doubled transaminases, pulmonary oedema or neurological symptoms.', 'Plaquetas < 100, creatinina > 1,1, transaminases ao dobro, edema pulmonar ou sintomas neurológicos.')},
      {v: false, txt: _('Una tensión de 145/92 en la semana 14 es hipertensión gestacional.', 'A BP of 145/92 at week 14 is gestational hypertension.', 'Uma tensão de 145/92 na semana 14 é hipertensão gestacional.'), por: _('Antes de la semana 20 se considera hipertensión crónica.', 'Before week 20 it is considered chronic hypertension.', 'Antes da semana 20 considera-se hipertensão crónica.')},
      {v: true, txt: _('En el ensayo ASPRE, la aspirina redujo la preeclampsia pretérmino en gestantes de alto riesgo.', 'In the ASPRE trial, aspirin reduced preterm pre-eclampsia in high-risk pregnancies.', 'No ensaio ASPRE, a aspirina reduziu a pré-eclâmpsia pré-termo em grávidas de alto risco.'), por: _('Del 4,3 % al 1,6 %.', 'From 4.3% to 1.6%.', 'De 4,3 % para 1,6 %.')},
      {v: false, txt: _('Un cociente sFlt-1/PlGF alto basta para diagnosticar preeclampsia.', 'A high sFlt-1/PlGF ratio is enough to diagnose pre-eclampsia.', 'Uma razão sFlt-1/PlGF alta basta para diagnosticar pré-eclâmpsia.'), por: _('Ayuda a predecir; el diagnóstico es clínico.', 'It helps predict; the diagnosis is clinical.', 'Ajuda a prever; o diagnóstico é clínico.')}
    ],
    retos: {
      pre: {enun: _('Gestante de 32 semanas con sospecha de preeclampsia y un cociente sFlt-1/PlGF de 20. ¿Qué probabilidad hay de que la desarrolle en la semana siguiente?', 'A 32-week pregnant woman with suspected pre-eclampsia and an sFlt-1/PlGF ratio of 20. How likely is it to develop in the next week?', 'Grávida de 32 semanas com suspeita de pré-eclâmpsia e uma razão sFlt-1/PlGF de 20. Que probabilidade há de a desenvolver na semana seguinte?'),
        pistas: [_('El corte de Zeisler (2016) es 38.', 'Zeisler’s (2016) cut-off is 38.', 'O corte de Zeisler (2016) é 38.')], sol: _('Muy poco probable: ≤ 38 descarta.', 'Very unlikely: ≤ 38 rules out.', 'Muito pouco provável: ≤ 38 exclui.')},
      dx: {enun: _('{0}{1}. ¿Cuál es el diagnóstico?', '{0}{1}. What is the diagnosis?', '{0}{1}. Qual é o diagnóstico?'),
        pistas: [_('≥ 140/90 tras la semana 20; proteinuria (cociente ≥ 0,3) o daño de órgano; gravedad con ≥ 160/110 o daño de órgano.', '≥ 140/90 after week 20; proteinuria (ratio ≥ 0.3) or organ damage; severe with ≥ 160/110 or organ damage.', '≥ 140/90 após a semana 20; proteinúria (razão ≥ 0,3) ou lesão de órgão; gravidade com ≥ 160/110 ou lesão de órgão.')], sol: _('{2}.', '{2}.', '{2}.')},
      ratio: {enun: _('sFlt-1 de {0} pg/mL y PlGF de {1} pg/mL. ¿Cuánto vale el cociente sFlt-1/PlGF?', 'sFlt-1 {0} pg/mL and PlGF {1} pg/mL. What is the sFlt-1/PlGF ratio?', 'sFlt-1 de {0} pg/mL e PlGF de {1} pg/mL. Quanto vale a razão sFlt-1/PlGF?'),
        pistas: [_('Divide y compara con 38.', 'Divide and compare with 38.', 'Divida e compare com 38.')], sol: _('{2}.', '{2}.', '{2}.')},
      afirma: _VF
    }
  },

  /* ── 4 · Leer un ensayo: RAR y NNT ── */
  ensayo: {
    ciclo: {
      experimenta: _('Cambia el riesgo del evento sin tratamiento y con tratamiento y mira la reducción absoluta, la relativa y el número necesario a tratar.', 'Change the event risk without and with treatment and see the absolute and relative reduction and the number needed to treat.', 'Mude o risco do evento sem e com tratamento e veja a redução absoluta, a relativa e o número necessário tratar.'),
      explica: _('Explica por qué la reducción relativa impresiona más que la absoluta y qué te dice el NNT.', 'Explain why relative reduction looks more impressive than absolute and what the NNT tells you.', 'Explique porque a redução relativa impressiona mais do que a absoluta e o que lhe diz o NNT.'),
      conceptos: [
        _c('rar', _('reducción absoluta', 'absolute reduction', 'redução absoluta'), 'absoluta|rar|diferencia de riesgos', 'absolute|arr|risk difference', 'absoluta|rar|diferenca de riscos'),
        _c('rrr', _('reducción relativa', 'relative reduction', 'redução relativa'), 'relativa|rrr', 'relative|rrr', 'relativa|rrr'),
        _c('nnt', _('NNT = 1 / RAR', 'NNT = 1 / ARR', 'NNT = 1 / RAR'), 'nnt|numero necesario|inverso', 'nnt|number needed|inverse', 'nnt|numero necessario|inverso'),
        _c('basal', _('depende del riesgo basal', 'depends on baseline risk', 'depende do risco basal'), 'riesgo basal|alto riesgo|grupo control', 'baseline risk|high risk|control group', 'risco basal|alto risco|grupo de controlo')
      ]
    },
    preOp: [_('Unas 38 gestantes', 'About 38 pregnant women', 'Cerca de 38 grávidas'), _('Unas 3', 'About 3', 'Cerca de 3'), _('Unas 100', 'About 100', 'Cerca de 100'), _('Unas 1000', 'About 1,000', 'Cerca de 1000')],
    afirma: [
      {v: true, txt: _('Con la misma reducción relativa, el NNT es menor cuanto más alto es el riesgo basal.', 'With the same relative reduction, the NNT is lower the higher the baseline risk.', 'Com a mesma redução relativa, o NNT é menor quanto mais alto for o risco basal.'), por: _('La reducción absoluta es mayor.', 'The absolute reduction is larger.', 'A redução absoluta é maior.')},
      {v: false, txt: _('Una reducción relativa del 60 % siempre es clínicamente importante.', 'A 60% relative reduction is always clinically important.', 'Uma redução relativa de 60 % é sempre clinicamente importante.'), por: _('Si el riesgo basal es muy bajo, la reducción absoluta es pequeña.', 'If baseline risk is very low, the absolute reduction is small.', 'Se o risco basal for muito baixo, a redução absoluta é pequena.')},
      {v: true, txt: _('El NNT se redondea hacia arriba.', 'The NNT is rounded up.', 'O NNT arredonda-se para cima.'), por: _('Por convención, a la unidad superior.', 'By convention, to the next whole number.', 'Por convenção, à unidade superior.')},
      {v: false, txt: _('El NNT no depende del tiempo de seguimiento.', 'The NNT does not depend on follow-up time.', 'O NNT não depende do tempo de seguimento.'), por: _('Siempre se da para un periodo concreto.', 'It is always given for a specific period.', 'Dá-se sempre para um período concreto.')}
    ],
    retos: {
      pre: {enun: _('En el ensayo ASPRE, la preeclampsia pretérmino fue del 4,3 % con placebo y del 1,6 % con aspirina. ¿A cuántas gestantes de alto riesgo hay que tratar para evitar un caso?', 'In the ASPRE trial, preterm pre-eclampsia was 4.3% with placebo and 1.6% with aspirin. How many high-risk pregnant women must be treated to prevent one case?', 'No ensaio ASPRE, a pré-eclâmpsia pré-termo foi de 4,3 % com placebo e de 1,6 % com aspirina. Quantas grávidas de alto risco é preciso tratar para evitar um caso?'),
        pistas: [_('1 entre la diferencia de riesgos.', '1 divided by the risk difference.', '1 a dividir pela diferença de riscos.')], sol: _('Unas 38: 1 / 0,027.', 'About 38: 1 / 0.027.', 'Cerca de 38: 1 / 0,027.')},
      nnt: {enun: _('Evento en el {0} % del grupo control y en el {1} % del tratado. ¿Cuál es el NNT?', 'Event in {0}% of the control group and {1}% of the treated group. What is the NNT?', 'Evento em {0} % do grupo de controlo e em {1} % do tratado. Qual é o NNT?'),
        pistas: [_('NNT = 1 / RAR, redondeado hacia arriba.', 'NNT = 1 / ARR, rounded up.', 'NNT = 1 / RAR, arredondado para cima.')], sol: _('{2}.', '{2}.', '{2}.')},
      rrr: {enun: _('Evento en el {0} % del grupo control y en el {1} % del tratado. ¿Cuál es la reducción relativa del riesgo (%)?', 'Event in {0}% of the control group and {1}% of the treated group. What is the relative risk reduction (%)?', 'Evento em {0} % do grupo de controlo e em {1} % do tratado. Qual é a redução relativa do risco (%)?'),
        pistas: [_('(control − tratado) / control.', '(control − treated) / control.', '(controlo − tratado) / controlo.')], sol: _('{2} %.', '{2}%.', '{2} %.')},
      afirma: _VF
    }
  },

  /* ── 5 · Seminograma ── */
  seminograma: {
    ciclo: {
      experimenta: _('Cambia el volumen, la concentración, la movilidad progresiva y la morfología y mira qué valores quedan por debajo de los límites de la OMS.', 'Change volume, concentration, progressive motility and morphology and see which values fall below the WHO limits.', 'Mude o volume, a concentração, a mobilidade progressiva e a morfologia e veja que valores ficam abaixo dos limites da OMS.'),
      explica: _('Explica qué son los límites de referencia de la OMS y por qué un seminograma alterado no equivale a esterilidad.', 'Explain what the WHO reference limits are and why an abnormal semen analysis does not equal sterility.', 'Explique o que são os limites de referência da OMS e porque um espermograma alterado não equivale a esterilidade.'),
      conceptos: [
        _c('p5', _('percentil 5 de hombres fértiles', '5th centile of fertile men', 'percentil 5 de homens férteis'), 'percentil 5|p5|fertiles|limite inferior', '5th centile|p5|fertile|lower limit', 'percentil 5|p5|ferteis|limite inferior'),
        _c('conc', _('16 millones por mL', '16 million per mL', '16 milhões por mL'), '16|concentracion|oligo', '16|concentration|oligo', '16|concentracao|oligo'),
        _c('mov', _('movilidad progresiva 30 %', 'progressive motility 30%', 'mobilidade progressiva 30 %'), '30|movilidad|asteno', '30|motility|astheno', '30|mobilidade|asteno'),
        _c('rep', _('repetir la muestra', 'repeat the sample', 'repetir a amostra'), 'repetir|segunda muestra|abstinencia|variabilidad', 'repeat|second sample|abstinence|variability', 'repetir|segunda amostra|abstinencia|variabilidade')
      ]
    },
    alt: {normozoospermia: _('Normozoospermia', 'Normozoospermia', 'Normozoospermia'), hipospermia: _('Hipospermia', 'Hypospermia', 'Hipospermia'), oligozoospermia: _('Oligozoospermia', 'Oligozoospermia', 'Oligozoospermia'), astenozoospermia: _('Astenozoospermia', 'Asthenozoospermia', 'Astenozoospermia'), teratozoospermia: _('Teratozoospermia', 'Teratozoospermia', 'Teratozoospermia'), azoospermia: _('Azoospermia', 'Azoospermia', 'Azoospermia')},
    pac: _('Volumen {0} mL, concentración {1} millones/mL, movilidad progresiva {2} %, formas normales {3} %', 'Volume {0} mL, concentration {1} million/mL, progressive motility {2}%, normal forms {3}%', 'Volume {0} mL, concentração {1} milhões/mL, mobilidade progressiva {2} %, formas normais {3} %'),
    preOp: [_('Astenozoospermia: la movilidad progresiva está por debajo del 30 %', 'Asthenozoospermia: progressive motility is below 30%', 'Astenozoospermia: a mobilidade progressiva está abaixo de 30 %'), _('Normozoospermia', 'Normozoospermia', 'Normozoospermia'), _('Oligozoospermia', 'Oligozoospermia', 'Oligozoospermia'), _('Esterilidad masculina', 'Male sterility', 'Esterilidade masculina')],
    afirma: [
      {v: true, txt: _('Los límites de la OMS son el percentil 5 de hombres cuyas parejas concibieron en un año.', 'The WHO limits are the 5th centile of men whose partners conceived within a year.', 'Os limites da OMS são o percentil 5 de homens cujas parceiras conceberam num ano.'), por: _('No separan fértiles de estériles.', 'They do not separate fertile from sterile.', 'Não separam férteis de estéreis.')},
      {v: false, txt: _('Un solo seminograma alterado basta para el diagnóstico.', 'A single abnormal semen analysis is enough for diagnosis.', 'Um só espermograma alterado basta para o diagnóstico.'), por: _('Hay mucha variabilidad: se repite.', 'There is a lot of variability: it is repeated.', 'Há muita variabilidade: repete-se.')},
      {v: true, txt: _('El número total de espermatozoides es el volumen por la concentración.', 'Total sperm number is volume times concentration.', 'O número total de espermatozoides é o volume pela concentração.'), por: _('Límite inferior: 39 millones.', 'Lower limit: 39 million.', 'Limite inferior: 39 milhões.')},
      {v: false, txt: _('El límite inferior de formas normales es del 30 %.', 'The lower limit for normal forms is 30%.', 'O limite inferior de formas normais é de 30 %.'), por: _('Es del 4 % con criterios estrictos.', 'It is 4% with strict criteria.', 'É de 4 % com critérios estritos.')}
    ],
    retos: {
      pre: {enun: _('Volumen 3 mL, 40 millones/mL, movilidad progresiva del 18 % y 6 % de formas normales. ¿Qué diagnóstico?', 'Volume 3 mL, 40 million/mL, progressive motility 18% and 6% normal forms. Which diagnosis?', 'Volume 3 mL, 40 milhões/mL, mobilidade progressiva de 18 % e 6 % de formas normais. Que diagnóstico?'),
        pistas: [_('Compara cada valor con su límite.', 'Compare each value with its limit.', 'Compare cada valor com o seu limite.')], sol: _('Astenozoospermia.', 'Asthenozoospermia.', 'Astenozoospermia.')},
      dx: {enun: _('{0}. ¿Qué diagnóstico?', '{0}. Which diagnosis?', '{0}. Que diagnóstico?'),
        pistas: [_('OMS 2021: volumen 1,4 mL, 16 millones/mL (39 en total), progresiva 30 %, formas normales 4 %.', 'WHO 2021: volume 1.4 mL, 16 million/mL (39 in total), progressive 30%, normal forms 4%.', 'OMS 2021: volume 1,4 mL, 16 milhões/mL (39 no total), progressiva 30 %, formas normais 4 %.')], sol: _('{1}.', '{1}.', '{1}.')},
      total: {enun: _('Volumen de {0} mL y concentración de {1} millones/mL. ¿Cuántos millones de espermatozoides hay en total?', 'Volume {0} mL and concentration {1} million/mL. How many million sperm are there in total?', 'Volume de {0} mL e concentração de {1} milhões/mL. Quantos milhões de espermatozoides há no total?'),
        pistas: [_('Volumen × concentración.', 'Volume × concentration.', 'Volume × concentração.')], sol: _('{2} millones.', '{2} million.', '{2} milhões.')},
      afirma: _VF
    }
  },

  /* ── 6 · Baja respuesta ovárica: Bolonia ── */
  bolonia: {
    ciclo: {
      experimenta: _('Cambia la edad, los ovocitos de un ciclo previo, el recuento de folículos antrales y la AMH y mira cuántos criterios de Bolonia se cumplen.', 'Change age, oocytes from a previous cycle, antral follicle count and AMH and see how many Bologna criteria are met.', 'Mude a idade, os ovócitos de um ciclo prévio, a contagem de folículos antrais e a AMH e veja quantos critérios de Bolonha se cumprem.'),
      explica: _('Explica para qué sirven los criterios de Bolonia en la investigación en reproducción y cuál es su principal crítica.', 'Explain what the Bologna criteria are for in reproduction research and their main criticism.', 'Explique para que servem os critérios de Bolonha na investigação em reprodução e qual é a sua principal crítica.'),
      conceptos: [
        _c('dos', _('dos de tres criterios', 'two of three criteria', 'dois de três critérios'), 'dos de tres|al menos dos|2 de 3', 'two of three|at least two|2 of 3', 'dois de tres|pelo menos dois|2 de 3'),
        _c('edad', _('40 años', '40 years', '40 anos'), '40|edad', '40|age', '40|idade'),
        _c('res', _('reserva ovárica: RFA y AMH', 'ovarian reserve: AFC and AMH', 'reserva ovárica: CFA e AMH'), 'amh|recuento|antral|reserva', 'amh|count|antral|reserve', 'amh|contagem|antra|reserva'),
        _c('het', _('población heterogénea', 'heterogeneous population', 'população heterogénea'), 'heterogene|ensayos|comparables|poseidon', 'heterogene|trials|comparable|poseidon', 'heterogene|ensaios|comparaveis|poseidon')
      ]
    },
    cum: {si: _('Cumple los criterios de Bolonia', 'Meets the Bologna criteria', 'Cumpre os critérios de Bolonha'), no: _('No cumple los criterios de Bolonia', 'Does not meet the Bologna criteria', 'Não cumpre os critérios de Bolonha'), edad: _('Basta con tener 40 años o más', 'Being 40 or older is enough', 'Basta ter 40 anos ou mais'), amh: _('Basta con una AMH baja', 'A low AMH is enough', 'Basta uma AMH baixa')},
    pac: _('{0} años; {1}; recuento de folículos antrales {2}; AMH {3} ng/mL', '{0} years; {1}; antral follicle count {2}; AMH {3} ng/mL', '{0} anos; {1}; contagem de folículos antrais {2}; AMH {3} ng/mL'),
    ciclo0: _('sin ciclos previos', 'no previous cycles', 'sem ciclos prévios'),
    ciclo1: _('{0} ovocitos en un ciclo previo convencional', '{0} oocytes in a previous conventional cycle', '{0} ovócitos num ciclo prévio convencional'),
    preOp: [_('Sí: cumple dos de los tres criterios (edad y reserva baja)', 'Yes: she meets two of the three criteria (age and low reserve)', 'Sim: cumpre dois dos três critérios (idade e reserva baixa)'), _('No: hace falta un ciclo previo con pocos ovocitos', 'No: a previous cycle with few oocytes is needed', 'Não: é preciso um ciclo prévio com poucos ovócitos'), _('No: la edad no cuenta', 'No: age does not count', 'Não: a idade não conta'), _('Sí, pero solo por la edad', 'Yes, but only because of age', 'Sim, mas só pela idade')],
    afirma: [
      {v: true, txt: _('Con dos ciclos previos de baja respuesta tras estimulación máxima, Bolonia permite el diagnóstico sin otros criterios.', 'With two previous poor-response cycles after maximal stimulation, Bologna allows the diagnosis without other criteria.', 'Com dois ciclos prévios de baixa resposta após estimulação máxima, Bolonha permite o diagnóstico sem outros critérios.'), por: _('Es la excepción del consenso.', 'It is the consensus exception.', 'É a exceção do consenso.')},
      {v: false, txt: _('Basta con tener más de 40 años para cumplir los criterios de Bolonia.', 'Being over 40 is enough to meet the Bologna criteria.', 'Basta ter mais de 40 anos para cumprir os critérios de Bolonha.'), por: _('Hacen falta al menos dos de tres.', 'At least two of three are needed.', 'São precisos pelo menos dois de três.')},
      {v: true, txt: _('Una crítica a Bolonia es que agrupa mujeres muy distintas, lo que dificulta comparar ensayos.', 'One criticism of Bologna is that it groups very different women, which makes trials hard to compare.', 'Uma crítica a Bolonha é que agrupa mulheres muito diferentes, o que dificulta comparar ensaios.'), por: _('Por eso surgió la clasificación POSEIDON.', 'This is why the POSEIDON classification arose.', 'Por isso surgiu a classificação POSEIDON.')},
      {v: false, txt: _('En Bolonia, la baja respuesta previa se define como 6 ovocitos o menos.', 'In Bologna, previous poor response is defined as 6 oocytes or fewer.', 'Em Bolonha, a baixa resposta prévia define-se como 6 ovócitos ou menos.'), por: _('Son 3 ovocitos o menos.', 'It is 3 oocytes or fewer.', 'São 3 ovócitos ou menos.')}
    ],
    retos: {
      pre: {enun: _('Mujer de 41 años sin ciclos previos, con 5 folículos antrales y AMH de 0,7 ng/mL. ¿Cumple los criterios de Bolonia de baja respuesta?', 'A 41-year-old woman with no previous cycles, 5 antral follicles and AMH 0.7 ng/mL. Does she meet the Bologna criteria for poor response?', 'Mulher de 41 anos sem ciclos prévios, com 5 folículos antrais e AMH de 0,7 ng/mL. Cumpre os critérios de Bolonha de baixa resposta?'),
        pistas: [_('Cuenta los criterios: edad, ciclo previo y reserva.', 'Count the criteria: age, previous cycle and reserve.', 'Conte os critérios: idade, ciclo prévio e reserva.')], sol: _('Sí: edad y reserva baja.', 'Yes: age and low reserve.', 'Sim: idade e reserva baixa.')},
      n: {enun: _('{0}. ¿Cuántos criterios de Bolonia cumple (0 a 3)?', '{0}. How many Bologna criteria does she meet (0 to 3)?', '{0}. Quantos critérios de Bolonha cumpre (0 a 3)?'),
        pistas: [_('≥ 40 años; ≤ 3 ovocitos en un ciclo previo; RFA < 7 o AMH < 1,1 ng/mL.', '≥ 40 years; ≤ 3 oocytes in a previous cycle; AFC < 7 or AMH < 1.1 ng/mL.', '≥ 40 anos; ≤ 3 ovócitos num ciclo prévio; CFA < 7 ou AMH < 1,1 ng/mL.')], sol: _('{1}.', '{1}.', '{1}.')},
      cumple: {enun: _('{0}. ¿Qué dicen los criterios de Bolonia?', '{0}. What do the Bologna criteria say?', '{0}. O que dizem os critérios de Bolonha?'),
        pistas: [_('Hacen falta al menos dos de tres.', 'At least two of three are needed.', 'São precisos pelo menos dois de três.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 7 · Malformaciones uterinas: ESHRE/ESGE ── */
  utero: {
    ciclo: {
      experimenta: _('Cambia la hendidura externa e interna del fondo uterino, en porcentaje del grosor de la pared, y mira la clase ESHRE/ESGE.', 'Change the external and internal fundal indentation, as a percentage of wall thickness, and see the ESHRE/ESGE class.', 'Mude a indentação externa e interna do fundo uterino, em percentagem da espessura da parede, e veja a classe ESHRE/ESGE.'),
      explica: _('Explica cómo distingue la ESHRE/ESGE el útero septo del bicorpóreo y por qué importa para el tratamiento.', 'Explain how ESHRE/ESGE distinguishes a septate from a bicorporeal uterus and why it matters for treatment.', 'Explique como a ESHRE/ESGE distingue o útero septado do bicorpóreo e porque importa para o tratamento.'),
      conceptos: [
        _c('50', _('50 % del grosor de la pared', '50% of wall thickness', '50 % da espessura da parede'), '50|grosor|pared', '50|thickness|wall', '50|espessura|parede'),
        _c('ext', _('contorno externo del fondo', 'external fundal contour', 'contorno externo do fundo'), 'externo|externa|contorno|serosa', 'external|contour|serosa', 'externo|externa|contorno|serosa'),
        _c('eco3d', _('ecografía 3D o resonancia', '3D ultrasound or MRI', 'ecografia 3D ou ressonância'), '3d|tridimensional|resonancia', '3d|three-dimensional|mri', '3d|tridimensional|ressonancia'),
        _c('hist', _('septo: histeroscopia', 'septum: hysteroscopy', 'septo: histeroscopia'), 'histeroscop|metroplastia|resecc', 'hysteroscop|metroplasty|resect', 'histeroscop|metroplastia|resse')
      ]
    },
    u: {U0: _('U0: útero normal', 'U0: normal uterus', 'U0: útero normal'), U1: _('U1: útero dismórfico', 'U1: dysmorphic uterus', 'U1: útero dismórfico'), U2: _('U2: útero septo', 'U2: septate uterus', 'U2: útero septado'), U3: _('U3: útero bicorpóreo', 'U3: bicorporeal uterus', 'U3: útero bicorpóreo'), U4: _('U4: hemiútero', 'U4: hemi-uterus', 'U4: hemiútero'), U5: _('U5: útero aplásico', 'U5: aplastic uterus', 'U5: útero aplásico'), U6: _('U6: no clasificable', 'U6: unclassified', 'U6: não classificável')},
    banco: [
      {k: 'U1', txt: _('Contorno externo normal y cavidad en forma de T, con paredes laterales engrosadas', 'Normal external contour and a T-shaped cavity with thickened lateral walls', 'Contorno externo normal e cavidade em forma de T, com paredes laterais espessadas'), por: _('Forma anormal de la cavidad con contorno normal.', 'Abnormal cavity shape with normal contour.', 'Forma anormal da cavidade com contorno normal.')},
      {k: 'U2', txt: _('Contorno externo normal y una hendidura interna del fondo del 70 % del grosor de la pared', 'Normal external contour and an internal fundal indentation of 70% of wall thickness', 'Contorno externo normal e uma indentação interna do fundo de 70 % da espessura da parede'), por: _('Hendidura interna > 50 % con contorno externo normal.', 'Internal indentation > 50% with normal external contour.', 'Indentação interna > 50 % com contorno externo normal.')},
      {k: 'U3', txt: _('Hendidura externa del fondo del 80 % del grosor de la pared, que divide el cuerpo en dos', 'External fundal indentation of 80% of wall thickness, dividing the body in two', 'Indentação externa do fundo de 80 % da espessura da parede, que divide o corpo em dois'), por: _('Hendidura externa > 50 %.', 'External indentation > 50%.', 'Indentação externa > 50 %.')},
      {k: 'U4', txt: _('Desarrollo de un solo hemiútero, con o sin cuerno rudimentario contralateral', 'Development of a single hemi-uterus, with or without a contralateral rudimentary horn', 'Desenvolvimento de um só hemiútero, com ou sem corno rudimentar contralateral'), por: _('Formación unilateral.', 'Unilateral formation.', 'Formação unilateral.')},
      {k: 'U5', txt: _('Ausencia de cavidad uterina funcional, con o sin cuernos rudimentarios', 'No functional uterine cavity, with or without rudimentary horns', 'Ausência de cavidade uterina funcional, com ou sem cornos rudimentares'), por: _('Útero aplásico.', 'Aplastic uterus.', 'Útero aplásico.')}
    ],
    fondo: _('Hendidura externa del fondo del {0} % y hendidura interna del {1} % del grosor de la pared', 'External fundal indentation {0}% and internal indentation {1}% of wall thickness', 'Indentação externa do fundo de {0} % e indentação interna de {1} % da espessura da parede'),
    preOp: [_('Septo (U2): el contorno externo es casi normal y la hendidura interna supera el 50 %', 'Septate (U2): the external contour is almost normal and the internal indentation exceeds 50%', 'Septado (U2): o contorno externo é quase normal e a indentação interna ultrapassa 50 %'), _('Bicorpóreo (U3)', 'Bicorporeal (U3)', 'Bicorpóreo (U3)'), _('Normal (U0)', 'Normal (U0)', 'Normal (U0)'), _('Hemiútero (U4)', 'Hemi-uterus (U4)', 'Hemiútero (U4)')],
    afirma: [
      {v: true, txt: _('En la ESHRE/ESGE, una hendidura externa del fondo de más del 50 % del grosor de la pared define el útero bicorpóreo.', 'In ESHRE/ESGE, an external fundal indentation of more than 50% of wall thickness defines a bicorporeal uterus.', 'Na ESHRE/ESGE, uma indentação externa do fundo de mais de 50 % da espessura da parede define o útero bicorpóreo.'), por: _('Es la clase U3.', 'It is class U3.', 'É a classe U3.')},
      {v: false, txt: _('El útero septo se trata con metroplastia abdominal.', 'The septate uterus is treated with abdominal metroplasty.', 'O útero septado trata-se com metroplastia abdominal.'), por: _('Si se trata, es por histeroscopia.', 'If treated, it is by hysteroscopy.', 'Se se tratar, é por histeroscopia.')},
      {v: true, txt: _('La ecografía 3D permite ver a la vez el contorno externo y la cavidad.', '3D ultrasound shows the external contour and the cavity at the same time.', 'A ecografia 3D permite ver ao mesmo tempo o contorno externo e a cavidade.'), por: _('Por eso es de elección junto con la resonancia.', 'That is why it is preferred together with MRI.', 'Por isso é de eleição junto com a ressonância.')},
      {v: false, txt: _('La clase U4 corresponde al útero en T.', 'Class U4 is the T-shaped uterus.', 'A classe U4 corresponde ao útero em T.'), por: _('El útero en T es dismórfico (U1); U4 es el hemiútero.', 'The T-shaped uterus is dysmorphic (U1); U4 is the hemi-uterus.', 'O útero em T é dismórfico (U1); U4 é o hemiútero.')}
    ],
    retos: {
      pre: {enun: _('En la ecografía 3D, el fondo uterino tiene un contorno externo casi plano (hendidura del 20 %) y una hendidura interna del 70 % del grosor de la pared. ¿Qué tipo de útero es?', 'On 3D ultrasound, the uterine fundus has an almost flat external contour (20% indentation) and an internal indentation of 70% of wall thickness. Which type of uterus is it?', 'Na ecografia 3D, o fundo uterino tem um contorno externo quase plano (indentação de 20 %) e uma indentação interna de 70 % da espessura da parede. Que tipo de útero é?'),
        pistas: [_('Mira primero el contorno externo.', 'Look at the external contour first.', 'Olhe primeiro para o contorno externo.')], sol: _('Septo (U2).', 'Septate (U2).', 'Septado (U2).')},
      clase: _CL('¿Qué clase ESHRE/ESGE es? {0}', 'Which ESHRE/ESGE class is it? {0}', 'Que classe ESHRE/ESGE é? {0}', 'Normal, dismórfico, septo, bicorpóreo, hemiútero o aplásico.', 'Normal, dysmorphic, septate, bicorporeal, hemi-uterus or aplastic.', 'Normal, dismórfico, septado, bicorpóreo, hemiútero ou aplásico.'),
      fondo: {enun: _('{0}. ¿Qué clase ESHRE/ESGE es?', '{0}. Which ESHRE/ESGE class is it?', '{0}. Que classe ESHRE/ESGE é?'),
        pistas: [_('Externa > 50 %: U3; si no, interna > 50 %: U2.', 'External > 50%: U3; otherwise internal > 50%: U2.', 'Externa > 50 %: U3; senão, interna > 50 %: U2.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Contracepción: índice de Pearl ── */
  pearl: {
    ciclo: {
      experimenta: _('Cambia los embarazos y los meses de uso y mira el índice de Pearl; después compara el uso perfecto con el habitual de cada método.', 'Change pregnancies and months of use and see the Pearl index; then compare perfect with typical use for each method.', 'Mude as gravidezes e os meses de uso e veja o índice de Pearl; depois compare o uso perfeito com o habitual de cada método.'),
      explica: _('Explica qué mide el índice de Pearl, qué diferencia hay entre uso perfecto y uso habitual y por qué los métodos de larga duración destacan.', 'Explain what the Pearl index measures, the difference between perfect and typical use, and why long-acting methods stand out.', 'Explique o que mede o índice de Pearl, que diferença há entre uso perfeito e uso habitual e porque os métodos de longa duração se destacam.'),
      conceptos: [
        _c('def', _('embarazos por 100 mujeres-año', 'pregnancies per 100 woman-years', 'gravidezes por 100 mulheres-ano'), '100 mujeres|1200|mujeres-ano|meses', '100 women|1200|woman-years|months', '100 mulheres|1200|mulheres-ano|meses'),
        _c('uso', _('uso perfecto frente a habitual', 'perfect versus typical use', 'uso perfeito face a habitual'), 'perfecto|habitual|tipico|real', 'perfect|typical|real', 'perfeito|habitual|tipico|real'),
        _c('larc', _('métodos de larga duración', 'long-acting methods', 'métodos de longa duração'), 'larga duracion|implante|diu|larc', 'long-acting|implant|iud|larc', 'longa duracao|implante|diu|larc'),
        _c('sesgo', _('depende del tiempo de uso', 'depends on time of use', 'depende do tempo de uso'), 'tiempo|tabla de vida|abandono|sesgo', 'time|life table|discontinuation|bias', 'tempo|tabela de vida|abandono|vies')
      ]
    },
    met: {implante: _('Implante', 'Implant', 'Implante'), diuLng: _('DIU de levonorgestrel', 'Levonorgestrel IUD', 'DIU de levonorgestrel'), diuCu: _('DIU de cobre', 'Copper IUD', 'DIU de cobre'), inyectable: _('Inyectable', 'Injectable', 'Injetável'), pildora: _('Píldora combinada', 'Combined pill', 'Pílula combinada'), preservativo: _('Preservativo masculino', 'Male condom', 'Preservativo masculino'), diafragma: _('Diafragma', 'Diaphragm', 'Diafragma'), coito: _('Coito interrumpido', 'Withdrawal', 'Coito interrompido'), espermicida: _('Espermicidas', 'Spermicides', 'Espermicidas')},
    /* % de mujeres con un embarazo no deseado en el primer año: uso habitual y uso perfecto (Trussell, 2011) */
    falla: {implante: [0.05, 0.05], diuLng: [0.2, 0.2], diuCu: [0.8, 0.6], inyectable: [6, 0.2], pildora: [9, 0.3], preservativo: [18, 2], diafragma: [12, 6], coito: [22, 4], espermicida: [28, 18]},
    preOp: [_('3 embarazos por 100 mujeres-año', '3 pregnancies per 100 woman-years', '3 gravidezes por 100 mulheres-ano'), _('3 %, porque hubo 3 embarazos', '3%, because there were 3 pregnancies', '3 %, porque houve 3 gravidezes'), _('30 por 100 mujeres-año', '30 per 100 woman-years', '30 por 100 mulheres-ano'), _('0,3 por 100 mujeres-año', '0.3 per 100 woman-years', '0,3 por 100 mulheres-ano')],
    afirma: [
      {v: true, txt: _('En el uso habitual, la píldora falla mucho más que en el uso perfecto.', 'In typical use the pill fails much more than in perfect use.', 'No uso habitual, a pílula falha muito mais do que no uso perfeito.'), por: _('9 % frente a 0,3 % el primer año (Trussell, 2011).', '9% versus 0.3% in the first year (Trussell, 2011).', '9 % face a 0,3 % no primeiro ano (Trussell, 2011).')},
      {v: false, txt: _('El índice de Pearl no depende de cuánto tiempo dure el estudio.', 'The Pearl index does not depend on how long the study lasts.', 'O índice de Pearl não depende da duração do estudo.'), por: _('Tiende a bajar con estudios largos, porque abandonan las más fértiles.', 'It tends to fall in long studies, as the most fertile drop out.', 'Tende a baixar com estudos longos, porque abandonam as mais férteis.')},
      {v: true, txt: _('En el implante y el DIU de levonorgestrel, el uso habitual y el perfecto casi coinciden.', 'For the implant and the levonorgestrel IUD, typical and perfect use almost coincide.', 'No implante e no DIU de levonorgestrel, o uso habitual e o perfeito quase coincidem.'), por: _('No dependen de que la usuaria se acuerde.', 'They do not depend on the user remembering.', 'Não dependem de a utilizadora se lembrar.')},
      {v: false, txt: _('Un índice de Pearl de 1 significa que el 1 % de las usuarias se queda embarazada cada mes.', 'A Pearl index of 1 means 1% of users get pregnant each month.', 'Um índice de Pearl de 1 significa que 1 % das utilizadoras engravida cada mês.'), por: _('Es 1 embarazo por 100 mujeres-año.', 'It is 1 pregnancy per 100 woman-years.', 'É 1 gravidez por 100 mulheres-ano.')}
    ],
    retos: {
      pre: {enun: _('En un estudio de un anticonceptivo hubo 3 embarazos en 1200 meses de uso. ¿Cuál es el índice de Pearl?', 'In a contraceptive study there were 3 pregnancies in 1,200 months of use. What is the Pearl index?', 'Num estudo de um contracetivo houve 3 gravidezes em 1200 meses de uso. Qual é o índice de Pearl?'),
        pistas: [_('Embarazos × 1200 / meses.', 'Pregnancies × 1200 / months.', 'Gravidezes × 1200 / meses.')], sol: _('3 por 100 mujeres-año.', '3 per 100 woman-years.', '3 por 100 mulheres-ano.')},
      indice: {enun: _('{0} embarazos en {1} meses de uso. ¿Cuál es el índice de Pearl?', '{0} pregnancies in {1} months of use. What is the Pearl index?', '{0} gravidezes em {1} meses de uso. Qual é o índice de Pearl?'),
        pistas: [_('Embarazos × 1200 / meses.', 'Pregnancies × 1200 / months.', 'Gravidezes × 1200 / meses.')], sol: _('{2} por 100 mujeres-año.', '{2} per 100 woman-years.', '{2} por 100 mulheres-ano.')},
      metodo: {enun: _('De estos métodos, ¿cuál tiene menos embarazos el primer año de uso habitual? {0}', 'Of these methods, which has the fewest pregnancies in the first year of typical use? {0}', 'Destes métodos, qual tem menos gravidezes no primeiro ano de uso habitual? {0}'),
        pistas: [_('Piensa en cuánto depende de la usuaria.', 'Think about how much it depends on the user.', 'Pense em quanto depende da utilizadora.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  }
};
