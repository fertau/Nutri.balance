# Revisión de diseño de la app completa (0.41)

Plan de mejoras de UX/UI sobre Nutribalance 0.41 (todavía sin publicar), antes del test con 3 personas (2 y 3 de diciembre; decisión el 17). Describe cómo es cada pantalla hoy y, a medida que se aprueban, los cambios decididos. Sistema de diseño: [DESIGN.md](../../DESIGN.md) ("La balanza").

## Contexto

- App web de un solo archivo (`app/nutribalance.html`), pensada para el teléfono (360 a 430 px), que corre como artifact de claude.ai. Voz rioplatense.
- Usuario: adulto que quiere comer mejor sin contar calorías y "no mentirse". Cada comida recibe un puntaje de 0 a 100; el día también.
- Métrica que importa: que 2 de 3 testers sigan cargando todos los días en la segunda semana.

## Pantallas hoy

### Navegación
Pestañas fijas abajo (70 px, ícono + texto): Día, Semana, Historial, Cocina, Ajustes. Botón "+" cuadrado verde flotando abajo a la derecha en Día e Historial. Arriba: ícono, "Nutribalance", globo de feedback y, en Día, selector de fecha "‹ Hoy ›".

### Día
1. Tarjeta del día teñida con el color del veredicto: número grande (Bricolage 800), "de 100 hoy", regla 0-100 con aguja y un punto por comida, barras de Proteína y Fibra, plegado "Detalle del día" (ingestas, plantas, notas por componente, descuentos), una línea de resumen de descuentos y "Cerrar el día" (secundario) cuando corresponde.
2. Aviso de comidas faltantes (0.41): fila teñida ámbar con campana, "Te falta cargar el almuerzo." + link "Cargar" (40 px de alto). Si ayer quedó algo y no se cerró: "Ayer quedó sin cargar la merienda y la cena." + "Ver ayer". No aparece antes de la primera comida.
3. Franjas (Desayuno, Almuerzo, Merienda, Cena; según cuántas comidas dijo el usuario): título de franja (16 px), comidas como filas (puntaje 48x40, nombre, hora · kcal, chevron y menú ⋯). Franja vacía: botón punteado "Registrar X" + botón "Salteé". En la franja que toca y en las faltantes, chips "Repetir": "Lo de ayer: …" y lo frecuente (36 px de alto).
4. Bloques opcionales según módulos: hábitos (agua, café, mate) y check-in de síntomas.
5. "¿Cómo te cayó?" debajo de cada comida (Liviano / Normal / Pesado).

### Registro (hoja que sube)
Título "Registrar comida", "Cerrar". Selector de franja (4 botones), "Hoy · 17:08 · Ajustar día u hora", pasos (Qué comiste · Porciones · Puntaje). Dos modos: "Elegir" (buscador + chips "Lo que más comés"/"Sugerencias"/"Mis comidas"; en almuerzo y cena, barra de secciones Entrada/Principal/Postre/Bebida) y "Escribir o foto" (texto libre, foto, "Mis comidas", "Guardar directo", "Carga manual"). Botón principal "Siguiente: porciones →".

### Resultado (paso 3 de la hoja)
Tarjeta teñida con puntaje grande y etiqueta de veredicto, nombre editable, regla, frase de veredicto, "Lo principal a mejorar", "Para la próxima"; "Ver análisis completo" plegado. Barra fija abajo con "Guardar en almuerzo" (verde) y "Porciones"/"Volver".

### Semana (0.41)
Tarjeta teñida: "‹ Esta semana ›", promedio grande, regla con un punto por día, línea "2 de 7 días con registro · 0 completos · 10 menos que la anterior", siete cuadrados de días con su puntaje (etiquetas "lun 30" que hoy ocupan dos renglones). Panel "Lectura de la semana" con botón "Generar" (Claude). Plegados: "Comparación con la semana anterior" (tabla de 16 indicadores) y "Tendencia de 8 semanas" (barras).

### Historial (0.41)
Título "HISTORIAL" (etiqueta 12 px mayúscula) y "28 comidas · 10 días". Una fila por día: puntaje, "Hoy"/"Dom, 29 nov", "3 comidas · 1 salteada · cerrado", títulos de lo que comió. 30 días y "Ver N días más". Tocar abre ese día.

### Cocina
Sub-pestañas: Recetas, Despensa, Ideas, Compras. Cada una con un panel cuyo título repite el nombre de la sub-pestaña ("RECETAS") y un párrafo de explicación. Recetas vacía: explicación + "Todavía no hay recetas. Importá la primera con '+ Importar'." Ideas: genera recetas con Claude según la despensa.

### Ajustes (0.41)
"TU PERFIL": resumen (objetivos · guía · condiciones · exclusiones), "Rehacer perfil", interruptores de módulos. Plegados: Objetivos y exclusiones, Tu guía, Contexto para la lectura semanal. Bloque "Mis comidas" + "Tus alimentos". Panel del dueño "Testers: uso y feedback". "Avanzado: cómo se calcula el puntaje" plegado (tablas de parámetros). Fila "Guardar configuración" + "Recalcular historial". Pie: versión, "Ver el tutorial", "Enviar feedback".

### Onboarding (primera vez)
Hoja de pantalla completa "Armá tu perfil": aviso de privacidad con "Entendido", 1. Qué buscás (varias opciones + "Otro" con propuesta de Claude), 2. Cómo querés comer (estilos + "Otro"), exclusiones, condiciones a cuidar, comidas por día, peso, pescado por semana, hora de dormir, reglas opcionales, módulos. "Guardar y empezar" fijo abajo con el motivo si falta algo. Después, tutorial de 5 pasos con resaltado.

### Otros
Cerrar el día (hoja con reacciones pendientes), feedback (hoja con tipo y texto), tutorial (globo con resaltado).

## Estados conocidos hoy

- Evaluando con Claude: fila con spinner "Evaluando con Claude…".
- Error al evaluar: motivo + "La comida quedó guardada" + Reintentar / Editar.
- Sin Claude (página fuera de claude.ai): banner arriba; carga manual.
- Sin almacenamiento: banner "lo que registres se pierde al cerrar".
- Día vacío: "Sin registros todavía. Tocá + para empezar."; Semana vacía: "Todavía no hay registros esta semana."; Historial vacío: "Todavía no hay registros. Tocá + para cargar tu primera comida."
- Modo oscuro: definido en tokens; no revisado pantalla por pantalla.

## Hallazgos de la auditoría (resueltos en "Decisiones aprobadas")

- Títulos: los `h2` de panel son etiquetas de 12 px en mayúsculas y gris (`h2{font-size:12px;text-transform:uppercase}`), mientras DESIGN.md pide títulos de pantalla en Bricolage 20-22 px. Los plegados usan 15 px negrita: tres niveles distintos para lo mismo.
- El "+" flotante tapa el botón "Salteé" de las franjas al desplazarse.
- Zonas tocables menores a 48 px: chips (36 px), link "Cargar" del aviso (40 px).
- Cocina repite el nombre de la sub-pestaña como título y explica dos veces cuando está vacía.
- Semana: etiquetas de los días en dos renglones a 375 px.
- Modo oscuro y estados de carga sin revisar pantalla por pantalla.

## Decisiones aprobadas (2026-12-02)

Cada una se decidió por separado en `/plan-design-review`.

| # | Tema | Decisión |
|---|------|----------|
| 1A | Onboarding | Solo 3 preguntas antes de cargar: aviso, qué buscás, estilo y exclusiones, comidas por día. Peso, pescado, hora de dormir, condiciones, reglas y módulos se piden en una tarjeta "Completá tu perfil" después de la 3.ª comida (y siguen en Ajustes). Hasta completarlo, la meta de proteína usa el valor genérico. El tutorial se mantiene. |
| 1B | Día, tarjeta | Tarjeta compacta: número, frase y regla. Barras de proteína y fibra, línea de descuentos, actividad y Whoop pasan a "Detalle del día". "Cerrar el día" va al final de las franjas. La próxima comida a cargar queda visible sin scroll a 375 px. |
| 1C | Día, botón "+" | Se saca el "+" flotante del Día (queda en Historial). Cada franja ya tiene su botón. El paso del tutorial que apunta al "+" pasa a apuntar a "Registrar …" de la próxima franja. |
| 2A | Día parcial | Mientras falten comidas, al lado del número dice "parcial · 1 de 4" en lugar de "hoy". El color del veredicto se mantiene. Con el día completo o cerrado vuelve a "hoy". |
| 2B | Esperas de Claude | "Lectura de la semana" e "Ideas" usan el patrón de las comidas: spinner con "Pensando…"; si a los 30 s no hay respuesta o hay error, motivo + "Reintentar". |
| 3A | "¿Cómo te cayó?" | Se mantiene como está (decisión del dueño). |
| 4A | Comidas como filas | Dentro de cada franja, las comidas son filas separadas por una línea fina (patrón `.hrow` del Historial), sin borde ni sombra propios. Sombra solo en la tarjeta del día, botones, hojas y menús. Se actualiza DESIGN.md. |
| 5A | Títulos | Una escala: títulos de sección y panel en Bricolage 18/700 color texto; plegados en Atkinson 15/700; mayúscula chica solo para datos ("Repetir"). Cocina deja de repetir el nombre de la sub-pestaña y su explicación queda en una línea. |
| 5B | Semana | La línea dice "10 puntos menos que la semana anterior". Cada día: letra arriba ("L") y número abajo ("30"), sin cortes. La tabla de 16 indicadores queda igual, plegada. |
| 6A | 48 px | Todo control tocable llega a 48 px: menú ⋯, chips, "Cargar", "Detalle del día", botones de porciones y campos. Donde el dibujo sigue chico, se agranda el área tocable invisible. |
| 6B | Modo oscuro | Sin sombras en oscuro (profundidad por tono). `theme-color` #1F6B4A en claro y #0F1412 en oscuro. Contraste medido de cada número de veredicto sobre su tinte, objetivo 4,5:1, en ambos modos; si no llega, se ajusta el tono. |
| 7A | Recalcular historial | Recalcula todo, incluidos los días cerrados. Antes pide confirmar: "Cambia el puntaje de N días, también los cerrados". |

## Estructura del Día después de los cambios

```
┌ Nutribalance            ‹ Hoy › ┐
│ ┌ tarjeta del día ─────────────┐│  1.° el número y su veredicto
│ │ 68  de 100 · parcial · 2 de 4││
│ │ Floja de proteína…           ││
│ │ ●──────────○────────         ││
│ │ Detalle del día ⌄            ││  (barras, descuentos, actividad)
│ └──────────────────────────────┘│
│ 🔔 Te falta cargar el almuerzo. Cargar │  2.° lo que falta
│ Desayuno                         │  3.° las franjas, la próxima sin scroll
│  95  Yogur con fruta  09:00 ·300 │  (filas, no tarjetas)
│ Almuerzo                         │
│  [Registrar almuerzo]  [Salteé]  │
│  Repetir  (Lo de ayer: …) (…)    │
│ Merienda / Cena …                │
│ [Cerrar el día]                  │  al final, cuando corresponde
├──────────────────────────────────┤
│ Día  Semana  Historial  Cocina  Ajustes │  sin "+" en Día
└──────────────────────────────────┘
```

## Recorrido (storyboard)

| Paso | El usuario hace | Siente | Qué lo sostiene |
|------|-----------------|--------|-----------------|
| 1 | Abre el link por primera vez | Curiosidad, poca paciencia | Aviso corto + 3 preguntas (1A) |
| 2 | Carga su primera comida | "¿Esto funciona?" | Elegir de sugerencias o escribir; resultado con número grande |
| 3 | Ve el puntaje | Sorpresa, quizás desacuerdo | Frase de veredicto + "parcial" (2A) para no juzgar el día entero |
| 4 | Vuelve al mediodía | Rutina | Aviso "Te falta…" y la próxima franja sin scroll (1B) |
| 5 | Repite lo de ayer | Rapidez | Chip "Lo de ayer" → resultado → Guardar (2 toques) |
| 6 | Tras la 3.ª comida | Ya invirtió algo | Tarjeta "Completá tu perfil" (1A) |
| 7 | A la noche | Cierre | "Cerrar el día" al final, reacciones pendientes |
| 8 | Día 7 | Reflexión | Semana: promedio, "N puntos menos que la semana anterior" (5B) |

5 segundos: el número y su color. 5 minutos: cargar sin pensar. 5 semanas: comparar semanas con el mismo criterio (7A).

## Estados por función

| Función | Cargando | Vacío | Error | Éxito | Parcial |
|---------|----------|-------|-------|-------|---------|
| Día | — | Tarjeta con "–" y "Sin registros todavía"; sin aviso antes de la 1.ª comida | Banner de almacenamiento | Número + veredicto | "parcial · N de M" (2A) |
| Evaluar comida | Fila con spinner "Evaluando con Claude…" | — | Motivo + "quedó guardada" + Reintentar/Editar | Fila con puntaje | "Guardar directo": puntaje pendiente |
| Lectura de la semana | Spinner "Pensando…" (2B) | "Cargá al menos un día para pedirla." | Motivo + Reintentar a los 30 s (2B) | 3 viñetas | — |
| Cocina › Ideas | Spinner "Pensando…" (2B) | "Tu despensa está vacía: cargala primero." | Motivo + Reintentar (2B) | Hasta 5 recetas | — |
| Semana | — | "Todavía no hay registros esta semana." | — | Promedio + días | Barras tenues con menos de 4 días |
| Historial | — | "Todavía no hay registros. Tocá + …" | — | Filas por día | "Ver N días más" |
| Recalcular | Texto de estado | — | Mensaje en la fila de Ajustes | "N días recalculados" | Confirmación previa (7A) |

## Fuera de alcance

- Tabla de Semana reducida a 4 indicadores: se dejó la de 16, plegada (5B).
- Mover "¿Cómo te cayó?" a 1 h o solo a "Cerrar el día": el dueño prefirió dejarlo (3A).
- Prueba con lector de pantalla y teclado: descartada por ahora.
- Mockups visuales: el generador de imágenes no tiene clave configurada.
- Compartir resultados, notificaciones y versión fuera de claude.ai: decididos antes como "después del 17".

## Lo que ya existe y se reusa

- Tokens y componentes de DESIGN.md: `{colors.primary}`, verdict colors, `{rounded.lg}`, tarjeta de puntaje, regla 0-100, botones por color de acción.
- `.hrow` (fila del Historial 0.41) para las comidas como filas (4A).
- `fold()` y `.fold` (0.41) para mover cosas a "Detalle del día".
- Patrón de error de la comida (`ERR`, Reintentar) para 2B.
- `missingNotice`, `quickRepeats`, `slotState`, `canClose` para el Día.
- `.notice` (aviso teñido) para la tarjeta "Completá tu perfil".

## Implementation Tasks

Implementadas el 2026-12-02 en la 0.41 (sin publicar). Verificado en el entorno local a 375 px, claro y oscuro; tests en `tests/qa.js`.

Sintetizadas de las decisiones de arriba. Esfuerzo en horas de una persona y en minutos con Claude Code (relación ~30x para funciones, ~50x para ajustes de CSS).

- [x] **T1 (P1, human: ~3h / CC: ~30min)** — Onboarding — Reducir a 3 preguntas y sumar la tarjeta "Completá tu perfil" tras la 3.ª comida
  - Surfaced by: Pass 1 — 1A
  - Files: app/nutribalance.html (renderGate/intake, renderDay), tests/qa.js
  - Verify: perfil nuevo en el entorno local llega a cargar en 1 minuto; la tarjeta aparece tras la 3.ª comida; guideFromIntake con perfil parcial no rompe (test)
- [x] **T2 (P1, human: ~2h / CC: ~20min)** — Día — Tarjeta compacta, "Cerrar el día" al final, sin "+" en Día y tutorial actualizado
  - Surfaced by: Pass 1 — 1B, 1C
  - Files: app/nutribalance.html (renderDay, setTab/#fab, TOUR)
  - Verify: a 375×812 la próxima franja vacía se ve sin scroll con 2 comidas cargadas; el tutorial no apunta a un "+" invisible
- [x] **T3 (P1, human: ~1h / CC: ~10min)** — Día — Etiqueta "parcial · N de M"
  - Surfaced by: Pass 2 — 2A
  - Files: app/nutribalance.html (scoreBlock, renderDay), tests/qa.js
  - Verify: con 1 de 4 comidas dice "parcial · 1 de 4"; con el día cerrado dice "hoy"
- [x] **T4 (P2, human: ~1h / CC: ~10min)** — Semana y Cocina — Spinner, tiempo máximo de 30 s y Reintentar
  - Surfaced by: Pass 2 — 2B
  - Files: app/nutribalance.html (readWeek, runIdeas)
  - Verify: con el stub forzando error, aparece el motivo y "Reintentar"
- [x] **T5 (P2, human: ~1h / CC: ~15min)** — Día — Comidas como filas
  - Surfaced by: Pass 4 — 4A
  - Files: app/nutribalance.html (CSS .meal), DESIGN.md
  - Verify: captura del Día a 375 px en claro y oscuro
- [x] **T6 (P2, human: ~2h / CC: ~25min)** — Global — Escala de títulos y Cocina sin título repetido
  - Surfaced by: Pass 5 — 5A
  - Files: app/nutribalance.html (CSS h2/h3, renderKitchen, renderHistory, renderScoring, renderWeek)
  - Verify: recorrer las 5 pestañas a 375 px
- [x] **T7 (P2, human: ~30min / CC: ~5min)** — Semana — Texto en puntos y días en dos líneas fijas
  - Surfaced by: Pass 5 — 5B
  - Files: app/nutribalance.html (renderWeek, .week7)
  - Verify: a 375 px ninguna etiqueta de día corta en dos renglones sueltos
- [x] **T8 (P1, human: ~1h / CC: ~15min)** — Global — Áreas tocables de 48 px
  - Surfaced by: Pass 6 — 6A
  - Files: app/nutribalance.html (CSS .more, .chip, .notice .linkbtn, .dayx summary, .step, inputs)
  - Verify: script en el navegador que mide cada [data-action] y input visible ≥ 48 px
- [x] **T9 (P2, human: ~1h / CC: ~15min)** — Modo oscuro — Sin sombras, theme-color por esquema y contraste ≥ 4,5:1
  - Surfaced by: Pass 6 — 6B
  - Files: app/nutribalance.html (head meta, CSS dark)
  - Verify: tabla de contraste de 3 tintes × 2 modos
- [x] **T10 (P2, human: ~1h / CC: ~10min)** — Ajustes — Confirmación antes de recalcular, incluidos días cerrados
  - Surfaced by: Pass 7 — 7A
  - Files: app/nutribalance.html (recalc)
  - Verify: el aviso dice cuántos días cambian

## Design Review Completion Summary

```
  +====================================================================+
  |         DESIGN PLAN REVIEW — COMPLETION SUMMARY                    |
  +====================================================================+
  | System Audit         | DESIGN.md "La balanza"; toda la app (0.41)  |
  | Step 0               | 6/10; foco: las 7 dimensiones               |
  | Pass 1  (Info Arch)  | 5/10 → 8/10 after fixes                     |
  | Pass 2  (States)     | 6/10 → 9/10 after fixes                     |
  | Pass 3  (Journey)    | 6/10 → 8/10 after fixes                     |
  | Pass 4  (AI Slop)    | 7/10 → 9/10 after fixes                     |
  | Pass 5  (Design Sys) | 6/10 → 9/10 after fixes                     |
  | Pass 6  (Responsive) | 5/10 → 9/10 after fixes                     |
  | Pass 7  (Decisions)  | 1 resolved, 0 deferred                      |
  +--------------------------------------------------------------------+
  | NOT in scope         | written (5 items)                           |
  | What already exists  | written                                     |
  | TODOS.md updates     | 1 item proposed, 0 added (declined)         |
  | Approved Mockups     | 0 generated (no image key), 0 approved      |
  | Decisions made       | 11 added to plan (+1 keep-as-is, 3A)        |
  | Decisions deferred   | 0                                           |
  | Overall design score | 5/10 → 8/10                                 |
  +====================================================================+
```

Puntos que quedan por debajo de 10: Pass 1 (onboarding sin probar con personas reales), Pass 3 (3A queda como está por decisión del dueño), Pass 6 (sin prueba con lector de pantalla, descartada).

### Unresolved Decisions

Ninguna.

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 0 | — | — |
| Outside Review | Codex (no instalado) + subagente de Claude en `/plan-design-review` | Independent 2nd opinion | 1 | unavailable (Codex); subagente completo | 12 hallazgos del subagente; 9 llevaron a decisiones, 3 descartados tras verificar |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 0 | — | — |
| Design Review | `/plan-design-review` | UI/UX gaps | 1 | clean | score: 5/10 → 8/10, 11 decisions |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | — | — |

- **OUTSIDE COVERAGE:** Codex, fase design: unavailable (CLI no instalado). Subagente de Claude dentro de la sesión: completo, 12 hallazgos. No hay cobertura de otro modelo.
- **VERDICT:** ninguna revisión CLEAR; eng review required.

NO UNRESOLVED DECISIONS
