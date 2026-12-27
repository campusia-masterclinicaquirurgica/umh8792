# umh8792 · Investigación en obstetricia, reproducción humana y contracepción

App de aprendizaje para la asignatura 8792 (Investigación sobre los problemas en obstetricia, reproducción humana y contracepción) del Máster Universitario en Investigación Clínica y Quirúrgica (UMH). Un solo `index.html`, en español, inglés y portugués. Funciona sin red y sin clave de IA. No es una web oficial del máster.

**Abrir la app:** https://campusia-masterclinicaquirurgica.github.io/umh8792/

## Qué contiene
- **Ocho laboratorios** (predecir, experimentar, explicar y practicar): escala de Wexner, escalera de tratamiento de la incontinencia fecal, criterios de Roma IV y escala de Bristol, lectura de una manometría anorrectal, vía del prolapso rectal, celes con el POP-Q, resultados publicados (intervalo de Wilson y pérdidas de seguimiento) y curva de aprendizaje con CUSUM. Los retos se generan y se corrigen por código.
- **Mis casos clínicos**: un caso de incontinencia, uno de estreñimiento, uno de prolapso y uno de celes, con casos ficticios para practicar y descarga en Word.
- **Simulacro de test**: 20 preguntas de los laboratorios, con «3 mal restan 1 bien» como dice la guía.
- **Panel del profesorado** para corregir los textos (`labs.json`) y analizar registros anónimos.

## Autoría
- Fernando Borrás Rocher · Universidad Miguel Hernández de Elche · ORCID [0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)
- María Isabel Acién Sánchez · Universidad Miguel Hernández de Elche · ORCID pendiente
- Rosa María Bermejo de las Heras · Universidad Miguel Hernández de Elche · ORCID pendiente
- María Ángeles Gómez Martínez · Universidad Miguel Hernández de Elche · ORCID pendiente
- Ana María Palacios Marqués · Universidad Miguel Hernández de Elche · ORCID pendiente
- María Josefa García Teruel · Universidad Miguel Hernández de Elche · ORCID pendiente
- Francisco José Quereda Seguí · Universidad Miguel Hernández de Elche · ORCID [0000-0003-4521-9033](https://orcid.org/0000-0003-4521-9033)

Fernando Borrás Rocher desarrolla la app; el profesorado de la asignatura (interno y externo, según la guía) figura como coautor. Antes de publicar hace falta la conformidad de cada coautor con la licencia MIT. Los ORCID pendientes se añadirán en una versión nueva.

## Límites
- El objetivo es literal de la guía. La guía no detalla temario: los temas y el resto de textos docentes (laboratorios, casos y retos) son propuestas pendientes de revisión por el profesorado.
- La guía evalúa casos y trabajos, foro, exposición y test (25 % cada uno). La app solo ayuda a preparar los casos y el test; el foro, el taller, el seminario y la exposición se hacen en clase o en el aula virtual.
- Las pacientes y casos son ficticios. Las reglas de los simuladores (consenso Delphi, criterios del ACOG, límites de la OMS, Bolonia, ESHRE/ESGE) están simplificadas para enseñar y no son recomendaciones clínicas.
- El tutor de IA se ha probado con respuestas simuladas, no con una clave real. No se ha probado con estudiantes: no hay datos de su efecto en el aprendizaje.

## Desarrollo
```bash
python3 build.py                     # monta index.html
node tests/retos_test.cjs            # retos y cálculos del núcleo
AXE=… python3 tests/smoke_test.py    # interfaz, accesibilidad, sin red, idiomas y móvil
```
Licencia MIT.
