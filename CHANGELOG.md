# Cambios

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
