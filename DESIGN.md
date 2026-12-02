---
# gstack: design-md-format=spec
name: Nutribalance
description: Una balanza honesta en una app limpia. Fondo blanco, tarjetas suaves y un número grande que dice la verdad sin retar.
colors:
  primary: "#1F6B4A"
  on-primary: "#FFFFFF"
  danger: "#C2372A"
  on-danger: "#FFFFFF"
  background: "#FFFFFF"
  surface: "#FFFFFF"
  field: "#F4F7F5"
  text: "#17201C"
  text-muted: "#5B6862"
  rule: "#E3E8E5"
  success: "#1E7A4C"
  warning: "#8A6008"
  error: "#B8382A"
  dark-primary: "#4FB585"
  dark-on-primary: "#0B1410"
  dark-danger: "#E5574A"
  dark-background: "#0F1412"
  dark-surface: "#171E1B"
  dark-field: "#1E2723"
  dark-text: "#E3EAE6"
  dark-text-muted: "#8C9993"
  dark-rule: "#2A3430"
  dark-success: "#5CCB8E"
  dark-warning: "#E2B23F"
  dark-error: "#F0705C"
typography:
  display:
    fontFamily: Bricolage Grotesque
    fontWeight: 700
    fontSize: 1.25rem
    letterSpacing: -0.01em
  score:
    fontFamily: Bricolage Grotesque
    fontWeight: 800
    fontSize: 5.5rem
    letterSpacing: -0.03em
    fontFeature: tnum
  body:
    fontFamily: Atkinson Hyperlegible Next
    fontSize: 1rem
    lineHeight: 1.5
  label:
    fontFamily: Atkinson Hyperlegible Next
    fontWeight: 700
    fontSize: 0.8125rem
  numbers:
    fontFamily: Atkinson Hyperlegible Next
    fontWeight: 700
    fontFeature: tnum
rounded:
  sm: 12px
  md: 14px
  lg: 16px
  xl: 20px
  sheet: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-danger}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.md}"
  button-ghost:
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.field}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    borderColor: "{colors.rule}"
    rounded: "{rounded.lg}"
  score-card:
    rounded: "{rounded.xl}"
  score-badge:
    rounded: "{rounded.sm}"
  nav-link:
    textColor: "{colors.text-muted}"
  nav-link-active:
    textColor: "{colors.primary}"
---

# Nutribalance

## Overview

**Creative North Star:** "La balanza". Una balanza no te adula: te muestra el número. El puntaje se presenta como una medición, en una tarjeta teñida con su veredicto, con una frase que dice qué pasó y la cuenta a un toque. Sirve a lo que la app promete: te dice la verdad sobre lo que comés, en segundos y sin retarte.
**Product context:** registro de comidas con puntaje 0-100 para adultos que quieren comer mejor sin contar calorías; voz rioplatense. Compite con apps de calorías (Lifesum, Foodnoms, Cronometer) y diarios sin números (AteMate, Moderation). App web pensada para el celular, un solo archivo, corre en claude.ai.
**Mode per surface:** Operate en registro, día y cocina; Read en la explicación del puntaje y la lectura semanal.
**Reference sites:** lifesum.com, foodnoms.com, cronometer.com, youate.com (revisadas el 2026-11-30).
**Key characteristics:**
- Limpia y moderna: fondo blanco, tarjetas con borde fino y sombra suave, bordes redondeados.
- El número aparece primero, grande y en el color de su veredicto, con "de 100" y la etiqueta del veredicto escritos; debajo, una sola frase.
- Nada festeja: sin anillos para llenar, sin confeti, sin "¡vas bien!" después de un puntaje bajo.
- Se entiende sin leer: íconos en pestañas y botones, y el color del botón dice qué hace.

## Colors

**Strategy:** Restrained, con significado fijo. Cada color tiene un solo trabajo:
- **Verde esmalte (`primary`):** guardar, aceptar, seguir; pestaña activa; foco.
- **Rojo (`danger`):** eliminar o descartar. Nunca para otra cosa.
- **Verde, ámbar y rojo de veredicto (`success`, `warning`, `error`):** solo en puntajes y avisos. Verde de 80 a 100, ámbar de 65 a 79, rojo por debajo de 65: los mismos cortes que ya usa la app (`cls()`), con las etiquetas de `verdict()`: "Excelente" (90+), "Muy buena", "Aceptable", "Para mejorar".
- **Neutros:** fondo y tarjetas blancos; campos en `field`; bordes en `rule`.

**Light or dark:** sigue al dispositivo. La app se usa de día en la mesa y de noche en la cama, así que los dos modos son de primera. En oscuro la jerarquía se mantiene con tres niveles (fondo, superficie, campo) en lugar de invertir grises, y los colores suben de luminosidad para mantener el contraste.

Tarjetas de puntaje y avisos: fondo teñido con el color del veredicto (11-16 %) y borde del mismo tono (22 %). Nunca un borde de color a un costado.

## Typography

Dos familias, de Google Fonts (licencia OFL), cargadas con `display=swap`:
- **Bricolage Grotesque** (500/700/800, eje opsz 12-96): títulos de pantalla (500/700), frase de veredicto (700) y el número grande del puntaje (800, opsz 96, tracking -0.03em).
- **Atkinson Hyperlegible Next** (400/500/700): texto, etiquetas, botones, formularios y todos los números chicos con cifras tabulares. Elegida por legibilidad con poca luz. Muestra el cero con barra para distinguirlo de la O.

Escala: puntaje de comida 88 px, puntaje del día 56 px, títulos de pestaña 20-22 px, títulos de sección y panel 18 px (Bricolage 700, color texto), plegados 15 px (Atkinson 700), veredicto 20 px (17 px en la tarjeta del día), texto 16 px, secundario 13-14 px, pestañas 11 px. La mayúscula chica solo para datos ("Repetir"), nunca como título. En listas el número va en Atkinson 700 dentro de una etiqueta de color, nunca en Bricolage chica.

Reemplaza a Figtree e IBM Plex Mono de la versión 0.34.

## Layout

Una columna pensada para 360-430 px, máximo 720 px en pantallas grandes, márgenes laterales de 16 px. Base de 4 px; separación entre bloques de 16 px, entre secciones de 24 px. Toda zona tocable mide al menos 48 px de alto; donde el dibujo es más chico (⋯, chips, links), un área invisible lo completa. Pestañas fijas abajo (70 px, ícono más texto). El botón "+" cuadrado flota abajo a la derecha solo en Historial: en el Día cada franja tiene su propio "Registrar". Registrar y editar ocurren en un panel que sube desde abajo.

Pantalla de resultado: tarjeta de puntaje, regla, "Ver la cuenta" plegado, acciones. Pantalla del día: tarjeta compacta (número, "parcial · N de M" mientras falten comidas, una línea con el dato concreto y la regla con un punto por comida; el resto en "Detalle del día"), el aviso de lo que falta, las comidas por franja como filas separadas por una línea fina, y al final "Cerrar el día". La próxima comida a cargar se ve sin scroll a 375 px.

## Elevation & Depth

Una sola sombra suave para lo que flota sobre el fondo blanco (paneles, tarjeta del día, botones con fondo, etiqueta del veredicto; las comidas dentro de una franja son filas, sin sombra): `0 1px 2px rgba(16,32,24,.06), 0 6px 16px rgba(16,32,24,.06)`. Las pestañas llevan una sombra hacia arriba muy leve, y el botón "+" una más marcada (`0 6px 16px rgba(20,40,30,.25)`). En oscuro no hay sombras: la profundidad sale del tono de la superficie. Sin brillos ni halos.

## Shapes

Radios: 12 px etiquetas de puntaje, 14 px botones y campos, 16 px tarjetas, 20 px tarjeta de puntaje y botón "+", 24 px arriba de los paneles inferiores, círculo completo para la etiqueta de veredicto y la aguja de la regla. Una tarjeta nunca va dentro de otra.

## Components

- **Botones (el color dice qué hace):** principal verde para guardar, aceptar o seguir; peligro rojo solo para eliminar o descartar; secundario blanco con borde para alternativas; fantasma sin fondo para cancelar o volver. Llevan ícono cuando la acción lo tiene (✓ guardar, papelera eliminar, flecha seguir). Mínimo 48 px de alto. Foco visible: contorno de 2 px en `primary` separado 2 px. Deshabilitado: 50 % de opacidad. Eliminar siempre pide confirmación con "Eliminar" en rojo junto a "Cancelar".
- **Tarjeta de puntaje:** fondo teñido con el veredicto, número grande en su color, "de 100" al lado y la etiqueta del veredicto ("Aceptable") en una píldora blanca; debajo, la frase y una línea de datos. Sin dato: "–" en `text-muted` y la frase explica qué falta.
- **Frase de veredicto:** una sola oración que dice qué pasó y qué pesó ("Floja de proteína. El pan pesó más que el resto."). Sin culpa y sin festejo.
- **Regla 0-100:** pista de 8 px redondeada en tres tramos de color de veredicto, aguja circular blanca con borde de 3 px, números 0, 50 y 100 debajo. En el día, un punto por cada comida.
- **Ver la cuenta:** plegado por defecto. Al abrir: alimentos con su cantidad, separador punteado, reglas con signo (+ en verde, − en rojo), separador y TOTAL.
- **Etiqueta de puntaje (listas):** 48 × 40 px, Atkinson 700 cifras tabulares sobre el color del veredicto; texto blanco en claro y casi negro en oscuro.
- **Pestañas:** ícono de 22 px más texto; la activa en `primary`.
- **Avisos:** ícono más texto sobre fondo teñido, sin borde de color.
- **Estados vacíos:** dicen la verdad del dato ("Un día vacío queda sin puntaje: no se asume ayuno").

## Do's and Don'ts

- Do: mostrar primero el número, después una frase, después la cuenta.
- Do: usar el verde solo para guardar o aceptar y el rojo solo para eliminar; los colores de veredicto solo en puntajes.
- Do: escribir las frases con el dato concreto ("la cena tardía restó 5"), no con adjetivos.
- Do: diseñar los estados vacío, cargando, error y sin evaluar de cada pantalla.
- Don't: anillos o donas de progreso, confeti, rachas, insignias.
- Don't: suavizar un puntaje bajo con "¡pero vas bien!" o retar con "evitá".
- Don't: fondos grises de relleno, fotos de comida de stock, degradés, brillos, tarjetas dentro de tarjetas, bordes de color a un costado.
- Don't: contar el número desde cero al mostrarlo (lo vuelve un premio).

## Motion

- **Approach:** minimal-functional.
- **Easing:** enter(ease-out) exit(ease-out) move(ease-in-out)
- **Duration:** micro(50-100ms) short(150-250ms) medium(250-400ms)
- **The one authored moment:** el número del puntaje "se asienta" en 350 ms al aparecer, como una balanza que se estabiliza. Con `prefers-reduced-motion` aparece directo. "Ver la cuenta" gira su flecha en 200 ms.

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-11-30 | Sistema de diseño "La balanza" | Creado con /design-consultation a partir de la promesa "te dice la verdad sin retarte", la revisión de cuatro apps del rubro y una propuesta independiente. |
| 2026-11-30 | Sin anillos: regla 0-100 | Un anillo pide que lo llenes (juego); una regla mide. |
| 2026-11-30 | Puntaje en Bricolage 800, no en tipografía de puntos | El dueño descartó la tipografía de puntos (Doto); así la app usa dos familias. |
| 2026-11-30 | Atkinson Hyperlegible Next reemplaza a Figtree e IBM Plex Mono | Legibilidad con poca luz y cifras tabulares en una sola familia. |
| 2026-11-30 | Tarjeta teñida en vez de visor hundido; íconos; 48 px | El dueño pidió un aspecto más moderno e intuitivo. |
| 2026-11-30 | Cortes de color 80/65, como el puntaje | La primera versión del documento decía 75/40 por error; manda lo que ya usa la app. |
| 2026-11-30 | Fondo blanco, sombra suave, botones por color de acción | El dueño no quería el fondo grisáceo y pidió que el color del botón diga qué hace (verde guardar, rojo eliminar). |
| 2026-12-02 | Comidas como filas, una escala de títulos, 48 px con área invisible, sin sombras en oscuro, "+" solo en Historial | Revisión de diseño de la app completa (`docs/design/revision-ux.md`). |
| 2026-12-02 | Ámbar de veredicto `#8A6008` en claro (antes `#B07D12`) | El anterior daba 3,2:1 sobre su tinte y 3,6:1 con texto blanco; el nuevo da 4,8:1 y 5,6:1. |
