# Plan: qué sigue después del 17 de diciembre

Borrador para `/plan-ceo-review` (2026-12-02). Parte del memo [registro-honesto.md](../memos/registro-honesto.md): el 17 se decide KILL o CONTINUE según si al menos 2 de 3 testers siguen cargando al menos una comida por día en la segunda semana, sin recordatorios.

## Prioridad (dueño, 2026-12-03)

El objetivo principal sigue siendo una herramienta personal. Llegar a terceros es un plus: la cohorte apunta a 10 personas pero no es requisito, y nada de este plan debe empeorar el uso propio.

## Dónde estamos

- Nutribalance 0.41 corre como artifact privado de claude.ai. Cada persona necesita cuenta de Claude e invitación como editora.
- Datos por persona en la base del artifact; el dueño ve solo el feedback y, desde la 0.41, cuántas comidas carga cada uno por día (sin contenido).
- La estimación nutricional la hace Claude con la cuenta de cada usuario; el puntaje lo calcula la app con reglas fijas.
- Lo que no se puede en claude.ai: notificaciones, compartir con una persona elegida, entrar sin cuenta de Claude.

## Ya, sin esperar al 17 (D10, D19)

Se construye en la próxima versión, pase lo que pase el 17, y se publica antes del 9 de diciembre; del 9 al 15 no se publica nada (D19):

- Botón "Copiar resumen" en Día y en Semana. Arma un texto corto y lo copia al portapapeles; lo manda la persona, por donde quiera. No incluye condiciones de salud, síntomas ni qué comió.
  - Día: puntaje del día, cantidad de comidas cargadas y lo principal a mejorar.
  - Semana: puntaje promedio de la semana (el mismo de la tarjeta de Semana), días con registro y lo principal a mejorar de la semana: el descuento que más puntos restó sumando todos los días; si empatan, el más reciente.
  - Lo principal a mejorar sale de las reglas del puntaje (el descuento o componente que más restó), no de una llamada nueva a Claude. Cada regla tiene una clave y una frase neutra fija (por ejemplo "tomar menos alcohol", "cenar sin feculentos"), nunca la etiqueta interna con cantidades o alimentos. En la semana se suma por clave. Si no restó nada: "Sin nada que mejorar".
  - Sin comidas en el día o la semana: el botón no se muestra (la tarjeta ya dice "Sin registros todavía").
  - Portapapeles: reusar el patrón de "Copiar lista" de Compras (app/nutribalance.html:3917) y, si falla, mostrar el texto seleccionado para copiar a mano. Probarlo en el artifact publicado.

- Panel de testers (D14, D15, D16, D18):
  - La app guarda cuándo abrió la app cada tester ("última apertura"), aparte del conteo, y el panel muestra "abrió hace N días · cargó hace N días". Abrió y no cargó: usó poco. No abrió: abandonó. Ninguna de las dos aunque la persona dice que la usa: falló el envío.
  - El aviso de privacidad suma "cuándo abrís la app" (nueva versión del aviso; los testers lo aceptan una vez, antes del 9).
  - Fecha de inicio fija: la primera vez que la persona carga algo; no se mueve si después carga una comida vieja. Al pasar el día 14 se guarda cuántos días de la semana 2 (días 8 a 14) tuvieron registro, y ya no depende de la ventana de 28 días.
  - El panel muestra "semana 2: N de 7 días", sin marcar "sigue" o "no sigue" (D18).

## La decisión del 17

Datos (Ajustes › Testers): días con registro en la semana del 9 al 15 de diciembre, por tester. El 16, una pregunta a cada uno: "¿Qué harías si mañana la app desapareciera?". La regla de 2 de 3 es una referencia: decide el dueño con su criterio (D7).

### Si es KILL

1. Nutribalance queda como herramienta personal. Se frena todo trabajo para terceros (el botón "Copiar resumen" sigue, porque es para el dueño).
2. Se escribe en el memo qué se aprendió (dónde se trabó cada tester, qué dijeron).
3. Se les quita el acceso de edición a los testers desde Compartir; la base queda (sin borrar sus datos sin preguntarles).

### Si es CONTINUE

#### Fase 1: confirmar con más gente, en claude.ai

1. Segunda cohorte de hasta 10 personas (meta, no requisito; D4). Misma métrica: días con registro en la semana 2 de cada persona, en Ajustes › Testers.
2. Fechas: sin calendario fijo (D12). Cada persona entra cuando puede y se mira su propia semana 2. Meta orientativa: decidir a mediados de enero.
3. Para pasar a la fase 2 decide el dueño mirando "semana 2: N de 7 días" de cada persona (D7, D18). El 40 % queda como orientación, no como cálculo del panel.
4. Qué se construye además: el 17 se listan los pedidos de la primera cohorte y el dueño elige cuáles entran (D11); el resto va a TODOS.md.

#### Fase 2: versión propia fuera de claude.ai

Si el dueño lo decide con el resultado de la fase 1. Condiciones de entrada (TODOS.md): chequear el nombre (D8) y estimar costo por usuario y requisitos para datos de salud (D9).

1. Sitio propio con cuenta (correo), base de datos propia y la API de Claude pagada por el dueño.
2. Habilita: notificaciones, entrar sin cuenta de Claude, compartir con un amigo o un coach.

#### Fase 3: la idea profesional

Sin fecha: nutricionista que ve el diario de sus pacientes, solo con evidencia de las fases 1 y 2.

## Fuera de este plan

- Monetización, alianzas con gimnasios o mercados, venta de datos.
- Integraciones con wearables (Whoop sigue apagado).

## Revisión CEO: registro de decisiones

| ID y dueño | Contrato y evidencia | Actual | Propuesto | Estado | Aprobación y alcance |
|---|---|---|---|---|---|
| D-DOCS (dueño) | 0H | — | plan y resumen CEO | approved | D13 respondida 2026-12-03: "A: Aprobar y seguir". Aprueba estas versiones; no aprueba cambios posteriores. |
| D-APPROACH (dueño) | Memo: si CONTINUE, "decidir el siguiente paso" (registro-honesto.md:30) | A: cohorte de 10 en claude.ai, versión propia si ≥4/10 | B: 5 más sin compromiso de fase 2; C: versión propia primero | approved | D2 respondida 2026-12-02: "A: cohorte de 10". Alcance: fase 1 en claude.ai con hasta 10 personas (D4); fase 2 con ≥40 % de quienes empezaron como referencia; decide el dueño (D7). |
| D-MODE (dueño) | 0E | — | Expansión selectiva | approved | D3 respondida 2026-12-02: "Expansión selectiva"; D5 2026-12-03: "Seguir en selectiva". Solo modo; no aprueba agregados. |
| X1 reclutar usuarios de Claude (dueño) | README.md:40: cuenta de Claude obligatoria | cohorte "fuera del círculo cercano" | elegir la cohorte entre gente que ya usa Claude | declined | D4 respondida 2026-12-03: "La idea es conseguir 10, pero no es vital. El objetivo principal sigue siendo herramienta personal." Sin criterio de reclutamiento; la cohorte es de hasta 10. |
| X2 resumen para compartir (dueño) | evaluacion-multiusuario.md:68 ("un resumen para copiar y mandar") | no existe | botón que copia el resumen del día o la semana | approved | D6 respondida 2026-12-03: "A: Agregar al plan". Alcance ampliado por D10: en la próxima versión, pase lo que pase el 17. |
| X3 criterio de decisión (dueño) | registro-honesto.md:30,36: pregunta sin criterio; umbral 4/10 [estimated] | sin rúbrica | rúbrica escrita para la respuesta y el umbral | declined | D7 respondida 2026-12-03: "C: Descartar". El 17 decide el dueño con su criterio. |
| X4 nombre (dueño) | búsqueda web: otro producto "NutriBalance" | Nutribalance | chequear nombre y dominio antes de la fase 2 | deferred | D8 respondida 2026-12-03: "B: Posponer a TODOS.md". Condición de entrada de la fase 2. |
| X2-KILL (dueño) | Revisor: el botón quedó atado a CONTINUE | solo si CONTINUE | siempre, en la próxima versión | approved | D10 respondida 2026-12-03: "A: Siempre, cuanto antes". |
| D-PEDIDOS (dueño) | Revisor: "lo que pidieron" sin límite | sin límite | el dueño elige el 17 | approved | D11 respondida 2026-12-03: "B: Lo que yo elija". |
| D-FECHAS (dueño) | Revisor: semana 2 cruza las fiestas | sin fechas | sin fechas fijas | approved | D12 respondida 2026-12-03: "C: Sin fechas fijas". |
| S2-FRESCURA (dueño) | app/nutribalance.html:4177: el envío del conteo falla en silencio | panel sin fecha de actualización | mostrar "actualizado hace N días" por tester | approved | D14 respondida 2026-12-03: "A: Mostrar la fecha". Alcance: línea por tester; ámbar si pasan más de 2 días sin actualizar y había registros; misma versión que "Copiar resumen". Reabierta: reemplazada por D15. |
| OV-1..9 (voz externa) | Subagente Plan, 2026-12-03 | — | 3, 4, 8, 9 corregidos sin cambiar lo aprobado; 1, 2, 5, 6, 7 decididos en D15 a D19 | approved | 3, 4, 8, 9: correcciones para cumplir lo aprobado (D6, D10, memo). |
| D15 frescura (dueño) | Voz externa 1: la fecha sola no distingue abandono de error (:4174) | "actualizado hace N días" | registrar última apertura aparte | approved | D15 respondida 2026-12-03: "A: Registrar 'última apertura'". Suma un dato al aviso de privacidad. Reemplaza el alcance de D14. |
| D16 semana 2 (dueño) | Voz externa 2: ventana de 28 días (:4166) | se calcula de la ventana | fecha de inicio fija y semana 2 guardada al día 14 | approved | D16 respondida 2026-12-03: "A: Guardarla al día 14". |
| D17 carga (dueño) | Voz externa 5: la prueba local mide lo que no crece | prueba local con 13 personas | sin prueba | approved | D17 respondida 2026-12-03: "C: Sacar la prueba". |
| D18 definición (dueño) | Voz externa 6: "sigue cargando" sin definir | sin definir | panel muestra "N de 7 días" | approved | D18 respondida 2026-12-03: "C: Solo mostrar los días". El 40 % queda como orientación. |
| D19 cuándo (dueño) | Voz externa 7: publicar del 9 al 15 ensucia el 2 de 3 | "cuanto antes" (D10) | antes del 9 de diciembre | approved | D19 respondida 2026-12-03: "A: Antes del 9". Acota D10. |
| X5 chequeo legal y de costos (dueño) | fase 2: datos de salud en servidor propio | "costo a estimar" | estimar costo por usuario y requisitos de datos de salud antes de la fase 2 | deferred | D9 respondida 2026-12-03: "B: Posponer a TODOS.md". Condición de entrada de la fase 2. |

## Decisión respondida (D-APPROACH) — A: cohorte de 10
Commitment comparison:
Compromiso | Fuente | Actual | A | B | C
Plataforma en fase 1 | borrador | claude.ai | claude.ai | claude.ai | sitio propio
Tamaño de la confirmación | borrador | 10 | 10 | 5 | 10+
Umbral a fase 2 | borrador [estimated] | ≥4/10 | ≥4/10 | sin definir | n/a
Barrera de cuenta Claude | README.md:40 | sí | sí | sí | no
Datos de salud en servidor propio | pendiente | no | recién en fase 2 | no | sí, desde enero

Question: D2 — D-APPROACH: si el 17 da CONTINUE, ¿cómo seguimos?
Header: Camino
A) A: cohorte de 10 (recommended)
Esfuerzo S, riesgo bajo: confirma con 10 personas en claude.ai y recién con ≥4/10 se construye la versión propia. ✅ Reusa todo lo que ya existe, incluido el registro de uso. ✅ No asumís datos de salud de terceros en un servidor propio hasta tener evidencia. ❌ Quien no tiene cuenta de Claude queda afuera o abandona por eso, y la cohorte mide en parte esa barrera.
B) B: 5 más, sin fase 2
Esfuerzo S, riesgo bajo: suma 5 personas más y decide después, sin umbral fijado. ✅ Lo más barato y rápido de organizar. ✅ No te compromete a nada todavía. ❌ Sin umbral escrito, la próxima decisión vuelve a ser a ojo, con muestra chica.
C) C: versión propia primero
Esfuerzo L, riesgo alto: a mediados de diciembre arrancás un sitio propio con cuenta, base y API de Claude, y la cohorte entra ahí. ✅ Saca la barrera de la cuenta de Claude y habilita notificaciones. ✅ La cohorte mide el producto que vas a tener. ❌ Semanas de trabajo, costo de API y responsabilidad legal por datos de salud antes de saber si hay demanda.

## Agregados propuestos (expansión selectiva)

Decisiones: X1 descartado (D4), X2 agregado (D6), X3 descartado (D7), X4 y X5 pospuestos a TODOS.md (D8, D9).

| # | Agregado | Esfuerzo | Riesgo | Qué gana el usuario |
|---|---|---|---|---|
| X1 (descartado, D4) | Reclutar la cohorte entre personas que ya usan Claude | S | bajo | La cohorte mide si la app engancha, no si saben crear una cuenta |
| X2 (agregado, D6) | Botón "Copiar resumen" del día o la semana para mandar a un amigo o coach | S | bajo | Rendir cuentas a otro sin servidor propio; prueba si compartir sube el uso |
| X3 (descartado, D7) | Rúbrica escrita: qué respuesta a "¿qué harías si desaparece?" cuenta como demanda, y por qué 4/10 | S | bajo | La decisión del 17 y la de enero no se toman a ojo |
| X4 (pospuesto, D8) | Chequear el nombre: ya existe otro producto "NutriBalance" | S | bajo | No construir marca y dominio sobre un nombre ocupado |
| X5 (pospuesto, D9) | Antes de la fase 2: costo de API por usuario y requisitos para guardar datos de salud de terceros | S | bajo | La fase 2 arranca sabiendo cuánto cuesta y qué obligaciones legales tiene |

## Interrogación temporal (0I)

```
HORA 1 (base):        "Copiar resumen" usa scoreDay/weekAgg y los descuentos que ya calcula la app; no hay datos nuevos.
HORA 2-3 (lógica):    elegir el descuento de la semana (suma de puntos, empate: el más reciente); armar el texto sin
                      condiciones de salud ni comidas; portapapeles bloqueado en el iframe del artifact → texto seleccionado.
HORA 4-5 (integración): semana 2 por tester = días 8 a 14 desde use.first; tester sin registros = "sin registros".
HORA 6+ (pulido):     prueba de carga con 13 usuarios en dev/stub.js; tests del texto del resumen y de la semana 2.
```

Esfuerzo: "Copiar resumen" humano ~3 h / CC ~20 min; vista de semana 2 humano ~2 h / CC ~15 min; prueba de carga humano ~1 h / CC ~10 min. Sin bloqueos de factibilidad.

## Decisión respondida (S2-FRESCURA) — A: Mostrar la fecha
Commitment comparison:
Compromiso | Fuente | Actual | A | B | C
Panel muestra antigüedad del dato | :4177 | no | sí | no | no
Respaldo con captura el día 16 | memo :36 | sí | sí | sí | sí
Trabajo | — | 0 | S | 0 | 0

Question: D14 — S2-FRESCURA: ¿El panel de testers muestra cuándo se actualizó el dato de cada uno?
Header: Frescura
A) A: Mostrar la fecha (recommended)
B) B: Alcanza la captura
C) C: Dejarlo así

## Revisión por secciones (profundidad: estrategia)

**1. Arquitectura.** Todo queda dentro de `app/nutribalance.html`; no hay servicios nuevos. Diagrama:

```
Día ── scoreDay() ──┐
Semana ── weekAgg() ┼─► resumenTexto() ─► portapapeles ─┬─ ok: aviso "Copiado"
                    │                                   └─ bloqueado: texto seleccionado
Ajustes › Testers ── feedback/<id>.use (+ apertura, inicio fijo, semana 2 guardada) ─► "abrió/cargó hace N días · semana 2: N de 7"
```
Rollback: republicar la versión anterior del artifact (minutos). Sin hallazgos.

**2. Errores y rescate.**

| Capacidad | Qué falla | Rescate | El usuario ve | Dueño de verificar |
|---|---|---|---|---|
| Copiar resumen | Portapapeles bloqueado en el iframe | Mostrar el texto seleccionado | "Copialo a mano" | Implementación |
| Copiar resumen | Día o semana sin comidas | Botón oculto | La tarjeta vacía | Implementación |
| Conteo de uso (0.41) | Envío falla en silencio (:4177) | D15: "abrió" y "cargó" por separado | Ninguna de las dos fechas avanza | Implementación |
| Semana 2 por tester | Ventana de 28 días borra los días 8 a 14 | D16: guardar al día 14 con inicio fijo | "semana 2: N de 7" | Implementación |
| Semana 2 por tester | Sin primer registro | "Sin registros" | Fila sin semana 2 | Implementación |
| Cohorte 2 | Persona sin cuenta de Claude | Ninguno (D4: aceptado) | No entra | Dueño |

**3. Seguridad.** El resumen excluye condiciones, síntomas y qué comió; lo manda la persona. Los conteos de uso ya están avisados (aviso v2). Los datos de salud en un servidor propio quedan como condición de la fase 2 (TODOS.md). Sin hallazgos nuevos.

**4. Datos y casos límite.** Doble toque en "Copiar": idempotente. Semana en curso: el resumen usa los días cargados hasta hoy. Tester que entra y no carga: "sin registros". Sin hallazgos.

**5. Calidad.** Reusar `scoreDay`, `weekAgg`, `ds.mods` y `usageStats`; el armado del texto va en una función pura testeable. Sin hallazgos.

**6. Tests.** Unitarios en `tests/qa.js`: texto del día (con y sin descuentos, sin comidas), texto de la semana (empate de descuentos → el más reciente), semana 2 desde `first` (días 8 a 14, tester sin registros), "abrió/cargó hace N días", inicio fijo que no se mueve con una comida vieja, y semana 2 guardada al día 14. `no_claim`: que el portapapeles funcione en claude.ai (se prueba a mano en el artifact publicado).

**7. Rendimiento.** El panel de testers hace una consulta por persona (:4193); con hasta 13 personas no se mide (D17). Hallazgo aceptado sin acción.

**8. Observabilidad.** D15 resuelve la falla silenciosa del conteo. El feedback dentro de la app sigue siendo el canal de errores. Sin más hallazgos.

**9. Despliegue.** La versión sale antes del 9 de diciembre y no se publica nada del 9 al 15 (D19). Verificación posterior: abrir el artifact publicado, copiar un resumen del día y de la semana, mirar el panel. Rollback: republicar la versión anterior.

**10. Trayectoria.** Fase 1: reversibilidad 5/5. Fase 2: 2/5 (custodia de datos de salud de terceros), por eso queda condicionada a TODOS.md. Deuda: ninguna nueva. Potencial: el texto del resumen es la base del "compartir" de la fase 2.

**11. Diseño.** Cambios chicos de interfaz: botón en Día y Semana, y dos líneas en el panel. Siguen DESIGN.md (botón secundario, 48 px, sin color de veredicto en el botón). Flujo:

```
Día/Semana ──[Copiar resumen]──► "Copiado" (2 s)
                    └─ portapapeles bloqueado ─► hoja con el texto seleccionado ─► [Listo]
```
No hace falta una /plan-design-review aparte por el tamaño del cambio.

## Approval readiness: PASS

Filas verificadas y respuestas: D-APPROACH (D2), D-MODE (D3, D5), X1 (D4, descartado), X2 (D6, ampliado por D10 y acotado por D19), X3 (D7, descartado), X4 (D8, pospuesto), X5 (D9, pospuesto), X2-KILL (D10), D-PEDIDOS (D11), D-FECHAS (D12), D-DOCS (D13), S2-FRESCURA (D14, reemplazada por D15), D15, D16, D17, D18, D19, OV (correcciones 3, 4, 8, 9 sin cambiar lo aprobado). Ninguna fila sin respuesta.

## Chequeos de realidad

```
REALITY: premise-table finding 4 premisas, unverified=2 (sin notificaciones en claude.ai; costo de API por usuario) README.md:40, app/nutribalance.html:4171
REALITY: already-done pass sin commits en docs/plans desde el 2026-12-02 docs/plans/despues-del-17.md:1
REALITY: surface-check pass no nombra comandos; "Ajustes › Testers" existe app/nutribalance.html:4180
REALITY: binding-decisions pass respeta "lo profesional en pausa" (fase 3) docs/memos/registro-honesto.md:15
REALITY: numbers finding 40 % [estimated], solo orientación por D18; el dato externo de abandono no se usa en ninguna decisión docs/plans/despues-del-17.md:49
REALITY: deferred-asks pass sin issue vinculado docs/memos/registro-honesto.md:26
REALITY: pr-count pass sin ship-policy; plan de documentos docs/plans/despues-del-17.md:1
```

## Fuera de alcance

- Pospuesto a TODOS.md: chequeo del nombre (D8); costo por usuario y requisitos para datos de salud (D9).
- Descartado: reclutar solo usuarios de Claude (D4); rúbrica escrita de decisión (D7); prueba de carga (D17); regla "sigue / no sigue" en el panel (D18).
- Fuera del plan desde el borrador: monetización, alianzas, venta de datos, wearables.

## Lo que ya existe

- Conteo de uso por tester y panel (0.41, app/nutribalance.html:4163-4215): se extiende, no se reescribe.
- `scoreDay`, `weekAgg`, `ds.mods`: fuente de "lo principal a mejorar".
- Patrón de copiar al portapapeles de Compras (:3917).
- Adaptador `NB_PLATFORM` y `dev/stub.js`: base de la versión propia de la fase 2.

## Delta respecto del ideal

Este plan deja una app personal con un canal para rendir cuentas (copiar resumen) y una medición confiable de terceros. Falta para el ideal a 12 meses: carga casi sin fricción (foto y un toque), notificaciones y uso sin cuenta de Claude, que dependen de la fase 2.

## Registro de fallas

```
CAPACIDAD          | FALLA                          | RESCATE  | TEST     | USUARIO VE              | REGISTRO
-------------------|--------------------------------|----------|----------|-------------------------|---------
Copiar resumen     | portapapeles bloqueado         | Sí       | a mano   | texto para copiar       | no
Copiar resumen     | etiqueta con comida            | Sí (frase neutra) | unit | frase neutra       | no
Conteo de uso      | envío falla en silencio        | Sí (D15) | unit     | ninguna fecha avanza    | panel
Semana 2           | ventana borra días 8 a 14      | Sí (D16) | unit     | "semana 2: N de 7"      | panel
Cohorte 2          | sin cuenta de Claude           | No (D4)  | —        | no entra                | dueño
```
Sin filas con rescate N, test N y usuario silencioso: 0 brechas críticas.

## Implementation Tasks

Sintetizadas de las decisiones de esta revisión. Relación de esfuerzo ~30x (funciones) y ~50x (tests).

- [x] **T1 (P1, human: ~3h / CC: ~20min)** — Día y Semana — Botón "Copiar resumen" con frase neutra por regla y texto seleccionable si falla el portapapeles
  - Surfaced by: X2 (D6, D10), voz externa 3, 4 y 8
  - Files: app/nutribalance.html, tests/qa.js
  - Verify: `node tests/qa.js` (texto del día y la semana, sin comidas, empate por clave, sin alimentos en el texto); copiar a mano en el artifact publicado
- [x] **T2 (P1, human: ~2h / CC: ~20min)** — Panel de testers — Última apertura, inicio fijo y semana 2 guardada al día 14; mostrar "abrió/cargó hace N días · semana 2: N de 7"
  - Surfaced by: D15, D16, D18
  - Files: app/nutribalance.html, tests/qa.js
  - Verify: `node tests/qa.js` (inicio que no se mueve, semana 2 de un tester que empezó hace 20 días); panel con dos usuarios en dev/stub.js
- [x] **T3 (P1, human: ~30min / CC: ~10min)** — Privacidad — Aviso v3 con "cuándo abrís la app"; actualizar README y guía de instalación
  - Surfaced by: D15
  - Files: app/nutribalance.html, README.md, docs/instalacion.html
  - Verify: un tester existente ve el aviso una vez y la app sigue
- [ ] **T4 (P1, human: ~15min / CC: ~5min)** — Publicación — Publicar T1 a T3 antes del 9 de diciembre y no publicar del 9 al 15
  - Surfaced by: D19
  - Files: to be determined
  - Verify: fecha de la versión publicada anotada en el memo

## Completion Summary

```
  +====================================================================+
  |            MEGA PLAN REVIEW — COMPLETION SUMMARY                   |
  +====================================================================+
  | Mode selected        | SELECTIVE EXPANSION                         |
  | System Audit         | main limpio (0.41); memo sin doc de diseño; |
  |                      | otro producto usa el nombre "NutriBalance"  |
  | Step 0               | camino A (D2); prioridad personal (D4);     |
  |                      | 19 decisiones del dueño                     |
  | Section 1  (Arch)    | 0 issues found                              |
  | Section 2  (Errors)  | 6 error paths mapped, 0 GAPS (D15, D16)     |
  | Section 3  (Security)| 1 issue found (comida en el resumen), 0 High|
  | Section 4  (Data/UX) | 4 edge cases mapped, 0 unhandled            |
  | Section 5  (Quality) | 0 issues found                              |
  | Section 6  (Tests)   | Diagram produced, 0 gaps                    |
  | Section 7  (Perf)    | 1 issue found (aceptado sin acción, D17)    |
  | Section 8  (Observ)  | 1 gap found, resuelto (D15)                 |
  | Section 9  (Deploy)  | 1 risk flagged, resuelto (D19)              |
  | Section 10 (Future)  | Reversibility: 5/5 fase 1, debt items: 0    |
  | Section 11 (Design)  | 0 issues                                    |
  +--------------------------------------------------------------------+
  | NOT in scope         | written (8 items)                           |
  | What already exists  | written                                     |
  | Dream state delta    | written                                     |
  | Error/rescue registry| 6 rows, 0 CRITICAL GAPS                     |
  | Failure modes        | 5 total, 0 CRITICAL GAPS                    |
  | TODOS.md updates     | 2 items proposed (ambos agregados)          |
  | Scope proposals      | 5 proposed, 1 accepted (EXP + SEL)          |
  | CEO plan             | written                                     |
  | Outside voice        | codex unavailable (no instalado); native    |
  |                      | Plan subagent completed, 9 findings         |
  | Lake Score           | 1/1 recommendations chose complete option   |
  | Diagrams produced    | 3 (arquitectura, flujo de UI, fallas)       |
  | Stale diagrams found | 0                                           |
  | Unresolved decisions | 0                                           |
  | Reality rows         | 7/7 rows (PLAN_REALITY complete), 2 unverified |
  +====================================================================+
```

### Unresolved Decisions

Ninguna.

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 1 | clean | 5 proposals, 1 accepted, 2 deferred |
| Outside Review | Codex (no instalado) → subagente Plan nativo | Independent 2nd opinion | 1 | unavailable (externo); nativo completo | 9 findings (nativo); 9 resolved; 0 unresolved; no completed external review |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 0 | — | — |
| Design Review | `/plan-design-review` | UI/UX gaps | 1 | clean | score: 5/10 → 8/10, 11 decisions (otro plan: revision-ux.md) |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | — |

- **OUTSIDE COVERAGE:** Codex, fase plan-review: unavailable (CLI no instalado). Reemplazo nativo (subagente Plan, misma sesión): completo, 9 hallazgos, los 9 resueltos (4 como corrección, 5 por D15 a D19). Sin cobertura de otro modelo.
- **VERDICT:** CEO CLEARED; eng review required.

NO UNRESOLVED DECISIONS
