# Arquitectura

## Resumen

Un solo archivo HTML (`app/nutribalance.html`) publicado como artifact de claude.ai. No hay servidor propio ni API key: la plataforma le da a la página tres capacidades. La página las pide siempre a través de `Platform.use(nombre)`; otro host puede dárselas definiendo `window.NB_PLATFORM = {use: async nombre => capacidad}` con la misma forma (así funciona `dev/stub.js`).

- `db`: base de documentos con reglas de acceso. Cada usuario guarda sus datos en `data/users/<id>/`, privado incluso para el dueño.
- `sample`: pedidos a Claude (estimar comidas, ideas, recetas, lectura semanal). Corre con la cuenta de quien usa la app, con su consentimiento.
- `user`: identifica al usuario. Ser dueño del artifact solo habilita la bandeja de feedback; no cambia la guía ni saltea el aviso.

El archivo del repo es el cuerpo de la página: sin doctype ni `<html>`, porque la plataforma los agrega al publicar.

## Datos por usuario

- `data/users/<id>/profile`: configuración del puntaje (`cfg`), guía (`guide`), respuestas del perfil inicial (`intake`), módulos activos (`mods`), aceptación del aviso (`consent`), contexto, exclusiones, suplementos.
- `.../profile/meals`: comidas registradas, con la estimación y la versión de configuración con la que se puntuaron.
- `.../profile/foods`: comidas y recetas guardadas.
- `.../profile/days`: datos del día (actividad, check-in, hábitos).
- `.../profile/kitchen/{pantry, shopping, catalog}`: despensa, lista de compras, alias y duplicados de alimentos.
- `data/users/<id>/whoop`: datos de Whoop importados. La integración está apagada (`WEARABLES = false`): los datos se conservan pero no se leen.

## Feedback

- `feedback/<id>`: última actividad de cada tester y `use`: comidas cargadas por día en las últimas 4 semanas (solo cantidades, sin contenido); fecha de inicio fija (`usageStart` en el perfil, la del primer registro), último día con registro, último día en que abrió la app (`seen`) y la semana 2 (días 8 a 14 desde el inicio) calculada con todas las comidas. Se actualiza unos segundos después de cada cambio en las comidas, si la persona aceptó el aviso v3 (antes, v2).
- `feedback/<id>/items/<auto>`: cada envío (tipo, texto, versión, pantalla, guía, navegador, fecha).

## Reglas de acceso publicadas

```
{ path: "",                  write: "owner" }
{ path: "data/users/{self}", write: "interact" }
{ path: "feedback",          read: "owner", write: "owner" }
{ path: "feedback/{self}",   read: "interact", write: "interact" }
```

Nadie más que el dueño escribe fuera de su propio espacio. Cada tester escribe su feedback; solo el dueño lo lee. Los invitados de fuera de la organización necesitan permiso de editor para poder guardar datos.

## La guía

`GUIDES` define los estilos públicos. Cada uno trae las tres listas, un resumen para Claude, pautas para la lectura semanal, textos de sugerencias y ajustes de configuración. `guideFromIntake()` combina el estilo con el perfil inicial: objetivo, condiciones a cuidar, exclusiones, rutina y reglas opcionales. Todo lo específico de una persona sale de su perfil, no del código.

El perfil admite varios objetivos (`intake.goals`) y opciones propias: si la persona escribe algo en "Otro", Claude propone un objetivo (`intake.customGoal`) o un estilo (`intake.customStyle`, que se arma sobre la guía "Comida real" con sus propias listas y exclusiones). `cleanProposal()` limita la respuesta a campos y tamaños conocidos.

`DEFAULT_CFG` es neutro: sin ventana de ingesta, sin regla de feculentos en la cena y sin ayuno automático. Esas reglas se activan desde el perfil inicial.

Versiones de configuración: `wv` (los pesos se usan desde v2) y `cv` (desde v3 los valores por defecto son neutros; las configuraciones creadas por el perfil inicial que todavía tienen un valor por defecto anterior, listado en `LEGACY_V2`, pasan al nuevo al cargar).

Un perfil guardado antes de que existiera el perfil inicial conserva su guía, su configuración y todos los módulos.

## Módulos

`mods` en el perfil: `sintomas` (reacción a cada comida, check-in, sospechosos) y `habitos` (agua, café, mate, suplementos). Apagados no aparecen en el día, el cierre, Cuerpo, la semana ni los pedidos a Claude.

## Versión sin Claude (pendiente)

Para usuarios sin cuenta de Claude, la idea es publicar la misma app en GitHub Pages reemplazando las dos dependencias de la plataforma por adaptadores con la misma interfaz:

- `db` → almacenamiento local del navegador (con exportar e importar backup).
- `sample` → el usuario copia el pedido, lo pega en la IA que use y pega la respuesta.

El puntaje, la interfaz y la guía no cambian.

## Pruebas

`node tests/qa.js` corre las pruebas de la lógica pura (puntaje, porciones, correcciones, comidas guardadas, cocina, duplicados, selector, guías, perfil inicial, módulos, valores neutros). La mayor parte usa una guía estricta de prueba definida en el propio test; un bloque final verifica los valores por defecto reales de la app. Se corren antes de cada publicación.

`dev/` levanta la app con una plataforma simulada (almacenamiento en el navegador, respuestas fijas de Claude) para recorrerla sin claude.ai.

## Publicación

Claude publica cada versión en el artifact y sube el mismo archivo a este repo, con una entrada en `CHANGELOG.md`.
