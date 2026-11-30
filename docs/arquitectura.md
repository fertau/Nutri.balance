# Arquitectura

## Resumen

Un solo archivo HTML (`app/nutribalance.html`) publicado como artifact de claude.ai. No hay servidor propio ni API key: la plataforma le da a la página tres capacidades.

- `db`: base de documentos con reglas de acceso. Cada usuario guarda sus datos en `data/users/<id>/`, privado incluso para el dueño.
- `sample`: pedidos a Claude (estimar comidas, ideas, recetas, lectura semanal). Corre con la cuenta de quien usa la app, con su consentimiento.
- `user`: identifica al usuario y si es el dueño.

El archivo del repo es el cuerpo de la página: sin doctype ni `<html>`, porque la plataforma los agrega al publicar.

## Datos por usuario

- `data/users/<id>/profile`: configuración del puntaje (`cfg`), guía (`guide`), respuestas del perfil inicial (`intake`), aceptación del aviso (`consent`), contexto, exclusiones, suplementos.
- `.../profile/meals`: comidas registradas, con la estimación y la versión de configuración con la que se puntuaron.
- `.../profile/foods`: comidas y recetas guardadas.
- `.../profile/days`: datos del día (actividad, check-in, hábitos).
- `.../profile/kitchen/{pantry, shopping, catalog}`: despensa, lista de compras, alias y duplicados de alimentos.
- `data/users/<id>/whoop`: datos de Whoop importados.

## Feedback

- `feedback/<id>`: última actividad de cada tester.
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

`GUIDES` define los estilos disponibles. Cada uno trae las tres listas, un resumen para Claude, pautas para la lectura semanal, textos de sugerencias y ajustes de configuración. `guideFromIntake()` combina el estilo con el perfil inicial. Todo lo específico de una persona sale de `guide`, no del código.

## Versión sin Claude (pendiente)

Para usuarios sin cuenta de Claude, la idea es publicar la misma app en GitHub Pages reemplazando las dos dependencias de la plataforma por adaptadores con la misma interfaz:

- `db` → almacenamiento local del navegador (con exportar e importar backup).
- `sample` → el usuario copia el pedido, lo pega en la IA que use y pega la respuesta.

El puntaje, la interfaz y la guía no cambian.

## Pruebas

`node tests/qa.js` corre las pruebas de la lógica pura (puntaje, porciones, correcciones, comidas guardadas, cocina, duplicados, selector, guías). Se corren antes de cada publicación.

## Publicación

Claude publica cada versión en el artifact y sube el mismo archivo a este repo, con una entrada en `CHANGELOG.md`.
