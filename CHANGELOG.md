# Cambios

## 0.46 — 2026-12-10
- Tres formas de cargar, cada una con su pantalla: Elegir, Hablar y Foto (antes «Escribir o foto» las mezclaba).
- Hablar: tocás el micrófono, contás qué comiste como se lo contarías a alguien y, al tocar de nuevo, la app lo analiza sola. El texto queda escrito y se puede corregir. Donde el navegador no ofrece el dictado de Claude (Safari, apps de Claude), la pantalla pide usar el micrófono del teclado.
- Foto: un botón grande para sacar o elegir la foto, con vista previa y un campo opcional para lo que la foto no muestra.
- Se quitaron las filas de postre y bebida rápidas del modo texto: ahora se dicen o se escriben.

## 0.45 — 2026-12-10
- Armar un plato es más claro: el panel se abre justo debajo del buscador y dice «Armando la ensalada», con el nombre que va quedando.
- Mientras armás, lo que escribís en el buscador se suma al plato (remolacha, pollo…). Si coincide con una opción, la marca.
- «Listo, seguir con la comida» cierra el armado, deja el plato en tu comida y vuelve al buscador para agregar otra cosa. Mientras armás no aparece «Siguiente», así no se cierra la comida a medio armar.
- El plato en la bandeja dice «editar» para volver a abrirlo.

## 0.44 — 2026-12-10

- Platos para completar en Elegir: al elegir una ensalada, milanesa, hamburguesa, pasta o tostadas aparece debajo "Completá la ensalada" con opciones (base, con qué, aderezo; de qué y cocción para la milanesa). Es opcional: si no elegís nada queda como antes. Cada cosa elegida se suma como un alimento aparte (rúcula, tomate, aceite de oliva), así la lista guarda ingredientes y no cada combinación. En la milanesa, "de pollo" y "al horno" van al nombre y, si ya existe en tu lista, se usa esa. La comida se llama como el plato armado ("Ensalada de rúcula, tomate y aceite de oliva"). Las opciones que más comés aparecen primero.

## 0.43 — 2026-12-07

- Clasificación fija por alimento: la primera vez que aparece, Claude lo clasifica (dentro de la guía, a limitar, a evitar) y desde ahí se usa siempre igual. Al activarlo se toma, para cada alimento, la clasificación más usada en el historial (si empatan, la más estricta) y se actualizan las comidas guardadas. Se cambia a mano en Ajustes › Cómo se clasifica cada alimento, y eso recalcula las comidas que lo tienen. Antes, la misma morcilla salía "a limitar" un día y "a evitar" otro.
- Tope por harina refinada: si la harina refinada fuera de la guía pasa del 40% de las calorías, la comida no pasa de 50 (baja 5 por cada 10% más). Una pizza de muzzarella de 4 porciones pasa de 54 a 44; comidas con un poco de pan o pasta no cambian. Valores editables en Avanzado.

## 0.42 — 2026-12-03

Del plan para después del 17 (`docs/plans/despues-del-17.md`):

- "Copiar resumen" en Día y en Semana: puntaje, cantidad de comidas (o días con registro) y lo principal a mejorar con una frase neutra ("cenar más temprano", "tomar menos alcohol"). Nunca dice qué comiste, cantidades ni condiciones de salud. Si el navegador no deja copiar, muestra el texto seleccionado para copiar a mano.
- Panel de testers: "abrió hace N días · cargó hace N días" y "Semana 2: N de 7 días". La fecha de inicio queda fija desde el primer registro y la semana 2 (días 8 a 14) se calcula con todas las comidas, así no se pierde con la ventana de 28 días.
- Aviso de privacidad v3: suma qué días abrís la app. Se pide aceptarlo una vez.

## 0.41 — 2026-12-02

Revisión de diseño de toda la app (`docs/design/revision-ux.md`):

- Primera vez: 4 preguntas antes de cargar (aviso, qué buscás, cómo querés comer, qué no comés y cuántas comidas hacés). Después de la 3.ª comida, el Día ofrece "Completá tu perfil" (peso, horarios, reglas, módulos), con "Ahora no" hasta el día siguiente. Los perfiles armados antes no lo ven.
- Día: tarjeta compacta con el número, una línea concreta y la regla; proteína, fibra, descuentos y actividad pasan a "Detalle del día". Mientras faltan comidas dice "parcial · 2 de 4". Las comidas son filas, no tarjetas. "Cerrar el día" va al final, después de las comidas y antes de hábitos y síntomas. Sale el "+" flotante (queda en Historial) y el tutorial apunta a "Registrar".
- Títulos: una sola escala en toda la app (Bricolage 18 px para secciones y paneles). Cocina deja de repetir el nombre de cada sub-pestaña y explica en una línea.
- Semana: "8 puntos menos que la semana anterior"; cada día con su letra arriba y el número abajo.
- Lectura de la semana e Ideas: "Pensando…" con indicador, y si Claude no responde en 30 segundos o falla, el motivo y "Reintentar".
- Recalcular historial pide confirmar y dice cuántos días cambian, también los cerrados.
- Todo lo que se toca mide al menos 48 px (menú ⋯, chips, links, campos, botones de porciones).
- Modo oscuro sin sombras; la barra del navegador toma el color de la app en claro y en oscuro. El ámbar de veredicto en claro pasa a `#8A6008` para llegar a 4,5:1 de contraste.

Antes, en esta misma versión:

Para que cargar sea más rápido y no se olvide:

- Día: un aviso arriba dice qué comida ya pasó y falta cargar ("Te falta cargar el almuerzo"), con "Cargar". Si ayer quedó algo sin cargar y no cerraste el día, lo dice con "Ver ayer". No aparece antes de la primera comida.
- Repetir con un toque: en la comida que toca y en las que faltan aparecen "Lo de ayer" y lo que más comés en esa franja (dos veces o más en 30 días). Abre el resultado listo para guardar. Sale el texto "Idea:" debajo de "Registrar".
- Uso de testers: la app guarda cuántas comidas cargó cada persona por día, solo el número, junto al feedback. Quien administra la app lo ve en Ajustes › Testers: últimos 14 días, días con registro esta semana y la anterior, y comidas por día. El aviso inicial lo dice y se vuelve a pedir una vez.

Resumen primero en el resto de las pantallas:

- Semana: tarjeta con el promedio, la regla con un punto por día, una línea ("4 de 7 días con registro · 2 completos · 5 más que la anterior") y los 7 días. La comparación y la tendencia de 8 semanas quedan plegadas. La tendencia usa los mismos cortes de color que el puntaje (80 y 65).
- Historial: una fila por día con puntaje, cantidad de comidas y qué comiste; al tocarla abre ese día. Muestra 30 días y "Ver más".
- Ajustes: perfil y módulos arriba; objetivos, guía y contexto en secciones plegables; "Mis comidas" y "Tus alimentos" en un solo bloque; "Restaurar valores por defecto" pasa a Avanzado.
- Error al evaluar: dice por qué (por ejemplo "Claude no respondió"), que la comida quedó guardada, y ofrece Reintentar o Editar. Borrar pide confirmación también ahí.

## 0.40 — 2026-11-30

- "¿Cómo te cayó?": con Liviano se guarda y no pregunta nada más. Con Normal se guarda y ofrece "Agregar síntomas" por si querés detallar. Con Pesado pregunta "¿Qué sentiste?" (hinchazón, gases, pesadez, acidez, bajón, dolor). Igual en "Cerrar el día".

## 0.39 — 2026-11-30

Resumen primero, detalle al tocar (Día, comida y resultado):

- Día: los descuentos se resumen en una línea ("−8 en el día: última ingesta 21:00"); la lista completa va a "Detalle del día". Sale el cartel "Día completo" y "Cerrar el día" pasa a ser un botón secundario.
- Cada comida ocupa una fila (puntaje, nombre, hora y kcal). Al tocarla se ven los datos, la frase del veredicto, lo principal a mejorar y "Para la próxima"; lo demás está en "Ver análisis completo".
- Resultado al registrar: lo mismo, y "Guardar" queda fijo abajo, siempre a la vista.
- Con una semana de comidas en un teléfono de 375 px: el Día pasa de 2 a 1,3 pantallas, una comida abierta de 3,2 a 1,9 y el resultado de 2,1 a 1,4.

## 0.38 — 2026-11-30

- Desayuno y merienda son un solo plato: al elegir de la lista no aparecen entrada, principal, postre y bebida, y las sugerencias son de desayuno.

## 0.37 — 2026-11-30

Primer feedback de testers:

- Perfil inicial: elegir una opción ya no lleva la pantalla arriba de todo.
- Peso con decimales, con coma o punto (72,5).
- Tutorial de cuatro pasos la primera vez (cómo registrar, el día por comidas, el puntaje y las pestañas). Se puede volver a ver desde Ajustes › Ver el tutorial.
- Pantalla del día más liviana: arriba solo el puntaje, la regla, proteína y fibra; ingestas, plantas y el desglose quedan en "Detalle del día". Sale el "Faltan registrar…" (ya se ve en las franjas) y la idea de comida aparece solo en la próxima comida a registrar.

## 0.36 — 2026-11-30

- Perfil inicial: se pueden elegir varios objetivos. Se usa el factor de proteína más alto, y "Cuidar la glucosa" o "Bajar grasa" suman sus reglas.
- Campo "Otro" en objetivos y en cómo querés comer. Claude lee lo que escribiste, explica qué entendió y propone una opción nueva que aparece seleccionada (por ejemplo, "vegano" crea "Dieta vegana" con sus listas, exclusiones y sin objetivo de pescado). Si lo que se pide es riesgoso, no propone y sugiere hablarlo con un profesional.
- Los estilos propuestos filtran las sugerencias igual que los de la lista (una guía sin carne no sugiere carne).
- Los perfiles con un solo objetivo siguen funcionando.

## 0.35 — 2026-11-30

Nuevo diseño, según `DESIGN.md` ("La balanza"):

- Fondo blanco, tarjetas con borde fino y sombra suave, bordes más redondeados.
- Tipografías: Bricolage Grotesque para títulos y el número del puntaje; Atkinson Hyperlegible Next para el texto y los números chicos. Salen Figtree e IBM Plex Mono.
- El día y el resultado de cada comida muestran el puntaje en una tarjeta teñida con su color, con "de 100" y la etiqueta del veredicto. El anillo del día pasa a ser una regla de 0 a 100 con un punto por comida.
- "Ver cálculo detallado" pasa a "Ver la cuenta", plegado.
- Botones según lo que hacen: verde para guardar o seguir, rojo para borrar (con confirmación), blanco con borde para alternativas. Íconos en las acciones principales; zonas táctiles de 48 px.
- Sin bordes de color a un costado: los bloques destacados usan un fondo teñido.

## 0.34 — 2026-11-30

Primera versión pensada para terceros: nada del código depende de una persona.

- Perfil inicial nuevo: objetivo, estilo, qué tenés que cuidar (glucosa, vesícula, colesterol, reflujo, presión, colon irritable), alergias e intolerancias, rutina (incluye para cuántas personas cocinás), reglas opcionales (ventana horaria, feculentos de noche solo con actividad, no desayunar) y qué más registrar.
- Valores por defecto neutros. Las reglas de ventana, feculentos en la cena y ayuno solo se activan si el usuario las elige. Las configuraciones de testers con los valores anteriores se migran solas.
- Sin guía personal ni datos de salud en el código. Un perfil guardado antes del perfil inicial conserva su guía y su configuración.
- Módulos opcionales: síntomas digestivos y hábitos. Whoop queda apagado por ahora.
- Ajustes en dos niveles: Tu perfil arriba, los números en Avanzado (plegado). Los pesos del puntaje se pueden editar.
- El día muestra tantas franjas como comidas eligió el usuario. La semana muestra solo los indicadores que aplican.
- Ideas, atajos y sugerencias respetan las exclusiones del perfil. Textos sin nombres propios ni apps puntuales.
- Errores corregidos: Escape y tocar afuera descartaban lo escrito, Repetir copiaba la reacción, Cerrar el día no aparecía después de medianoche, Reintentar perdía la foto, guardados de hábitos que se pisaban, check-in con valores vacíos, lectura semanal en la semana equivocada, errores de guardado sin aviso, perfil escrito antes de cargarse, "hoy tengo" que no vencía, "null" en mejoras, duplicados unificados que se perdían de la selección, y un componente sin carga glucémica que dejaba la comida sin evaluar (regresión de 0.33).
- La página habla con la plataforma por un solo adaptador (`Platform`), base para una versión fuera de claude.ai. `dev/` permite probarla localmente.

## 0.33 — 2026-11-30

Correcciones de la revisión de código (puntaje y perfil):

- Los pesos del puntaje salen de la configuración. Antes estaban fijos en el código y cambiarlos en Ajustes, elegir "Baja en carbohidratos" u objetivo "Cuidar la glucosa" no hacía nada. Los pesos por defecto son los de siempre (50 / 27,5 / 11,25 / 6,75 / 4,5), así que los puntajes no cambian para quien no los tocó. Los pesos guardados antes de esta versión se descartan porque nunca se usaron.
- Exclusiones del perfil inicial: un componente con gluten o azúcar agregada cuenta como "a evitar" si el perfil lo excluye. La lista personal de exclusiones se suma a "a evitar" en el pedido a Claude.
- Aceites de semillas: "a evitar" solo en guías que los excluyen; en las demás, "a limitar".
- La guía Equilibrada ya no aplica el umbral de chocolate por % de cacao.
- Una comida NOVA 4 sin componentes se puntúa (bajo) en vez de quedar "sin evaluar".
- "Restaurar valores por defecto" usa el perfil del usuario (peso, objetivo, estilo) y no los valores del dueño. Ya no cambia la configuración en uso hasta que se guarda.
- Al cargar el perfil, lo que falta en la configuración guardada se completa con los valores del perfil del usuario.
- Guía vegetariana: objetivo de pescado 0.
- Ajustes: un campo vacío o fuera de rango no se guarda (antes se guardaba 0). La hora de dormir tiene que estar entre las 18:00 y las 04:59.
- Porciones: si ningún componente tiene proteína, fibra, grasa o carga glucémica, la comida queda "sin evaluar" en vez de contarlo como cero. Si le falta a uno solo, ese cuenta como cero.
- Ingestas: se agrupan dentro de los 60 minutos de la primera del grupo (antes se encadenaban).
- La configuración cambia de versión. "Recalcular historial" vuelve a puntuar sin cambiar los números si no tocaste los pesos.

## 0.32 — 2026-11-30

- Perfil inicial por usuario: objetivo, estilo de alimentación (Comida real, Mediterránea, Baja en carbohidratos, Vegetariana, Equilibrada), exclusiones, peso, comidas por día, pescado por semana y hora de dormir. Define las listas "dentro de la guía / a limitar / a evitar" que usan Claude y el puntaje.
- Ajustes › Tu guía: las tres listas y el resumen se pueden editar; "Rehacer perfil".
- Aviso inicial (no es consejo médico; privacidad de los datos).
- Botón de feedback dentro de la app. Cada envío guarda tipo, texto, versión y pantalla. Solo el dueño de la app lo lee.
- La pestaña Whoop solo aparece si hay datos de Whoop.
- Textos de sugerencias y pistas de cada comida salen de la guía del usuario, no de una guía fija.
- Reglas de acceso: cada usuario escribe solo su espacio privado y su propio feedback.

## 0.31 y anteriores

Desarrollo para uso personal: puntaje v2 (calidad ponderada por calorías, topes por "a evitar" y por glucosa, porciones discrecionales de 143 kcal), selector de comidas por secciones, graduador de porciones antes del puntaje, corrección de ingredientes, comidas guardadas, módulo Cocina (recetas, despensa, ideas, compras), control de duplicados en la lista de alimentos, integración con Whoop.
