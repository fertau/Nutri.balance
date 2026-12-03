# Nutribalance

Registro de comidas con puntaje. Anotás lo que comiste, ajustás las porciones y la app puntúa cada comida y cada día según la guía alimentaria que elegiste. Está en prueba con un grupo chico.

## Qué necesitás

- Una cuenta de Claude (claude.ai). Alcanza con la gratuita para entrar; todavía no está confirmado si las funciones que usan Claude (reconocer comidas por texto o foto, ideas de recetas) andan en el plan gratuito.
- La invitación por email a la app. Sin invitación el link no abre.

La app no está en este repositorio para usarse desde acá: corre dentro de claude.ai, que le da el almacenamiento y el acceso a Claude. Este repo es el código, la documentación y el lugar para reportar problemas.

## Primeros pasos

1. Abrí el link de la invitación con tu cuenta de Claude.
2. Completá el perfil inicial: qué buscás, cómo querés comer, lo que no comés y cuántas comidas hacés por día. Lleva un minuto. Después de la tercera comida, la app te ofrece completar el resto (peso, horarios, reglas, qué más registrar); también está en Ajustes.
3. Registrá una comida con "Registrar" en la franja que toca (desayuno, almuerzo…). Podés elegir de una lista o escribirla (o mandar una foto). Después ajustás las porciones y recién ahí se puntúa.
4. La primera vez que la app use Claude te va a pedir permiso. Eso corre con tu cuenta, no con la de quien administra la app.

## Qué conviene probar

- Registrar comidas reales durante una semana, incluidas las "malas".
- Corregir ingredientes mal reconocidos y cambiar porciones.
- Mirar si el puntaje te parece justo. Si no, contá por qué.
- La pestaña Semana y la lectura semanal.
- Cocina: despensa, ideas y recetas.

## Cómo mandar feedback

Dos caminos, el que te quede más cómodo:

- Dentro de la app: el ícono de globo de diálogo arriba, al lado del nombre, o "Enviar feedback" al final de Ajustes. Le llega a quien administra la app, con la versión y la pantalla en la que estabas.
- Acá en GitHub: pestaña Issues › New issue, y elegí "Algo falla", "Idea" o "No entiendo".

Lo más útil: qué hiciste, qué esperabas y qué pasó. Una captura ayuda mucho.

## Privacidad

- Tus comidas, tu perfil y tu historial quedan en tu espacio privado dentro de la app. Nadie más los ve, tampoco quien la administra.
- Lo que mandás como feedback sí lo lee quien administra la app. También ve cuántas comidas cargás por día y qué días abrís la app (solo eso, no qué comiste).
- La invitación te da permiso de edición sobre la app (es la única forma de que alguien de afuera pueda guardar datos). No la uses para modificar o republicar la página.

## Aviso

Nutribalance no es consejo médico ni nutricional. Los valores son estimaciones y el puntaje es un criterio de la app. Si tenés una condición de salud, seguí las indicaciones de tu profesional.

## Para quien quiera ver el código

- `app/nutribalance.html`: la app completa, un solo archivo.
- `tests/qa.js`: pruebas de la lógica de puntaje (`node tests/qa.js`).
- `dev/`: la app con una plataforma simulada para probarla en el navegador sin claude.ai (`node dev/build.js` y `python3 -m http.server 8765 --directory dev`).
- `docs/puntaje.md`: cómo se calcula el puntaje.
- `docs/arquitectura.md`: cómo está armada y cómo se publica.
- `docs/evaluacion-multiusuario.md`: evaluación para abrirla a terceros y qué se hizo.
- `CHANGELOG.md`: qué cambió en cada versión.
