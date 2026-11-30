# Evaluación: de herramienta personal a app multiusuario

Fecha: 2026-11-30 · versión evaluada: 0.33

## Resumen

El núcleo está bien resuelto: registrar → ajustar porciones → puntaje explicado. El cálculo es transparente, se puede corregir, y los datos de cada usuario ya están aislados (`data/users/<id>`, `feedback/<id>`). Lo que impide abrirla a terceros no es la arquitectura sino tres cosas:

1. **La configuración por defecto es la tuya.** `DEFAULT_CFG` es tu plan (límite de grasa por la vesícula, ventana de 12 h, feculentos en la cena, cafeína 2, ayuno automático, penalidades a gluten y aceites). Las guías públicas pisan solo algunos campos, así que todos heredan el resto.
2. **Hay datos de salud tuyos en el código publicado.** `FT_TX` dice "Con tu prediabetes…" y "este límite es por la vesícula"; `GUIDES.ft` tiene el plan de tu nutricionista. Cualquier tester con permiso de edición puede leerlo.
3. **La interfaz asume tu rutina.** Mate en termos, tus suplementos, tus bebidas y postres, Whoop, síntomas digestivos, "jugaste", Spillt, "le llega a Fernando".

## Lo que vi usando la app como tester nueva (Mediterránea, sin lácteos, 65 kg)

- Excluyó lácteos y las ideas de cada comida le sugieren "yogur natural, queso"; los atajos de postre también.
- Eligió 3 comidas por día: el día muestra 4 franjas y la Semana mide "completos" con 4.
- Registró un almuerzo a las 14:40 y la app marcó el desayuno como ayuno.
- La pantalla del día habla de Whoop y de "feculentos en la cena" aunque su guía no los penaliza.
- Atajos de bebida: vino, cerveza, whisky, fernet (sin agua ni jugo).
- Ajustes: unos 45 campos numéricos de experto ("Tope glucémico: piso (0–1)").
- Semana: 22 indicadores, varios de tu plan (aceite de semillas, cafeína > 2, cenas con feculentos, Whoop vacío).
- Cocina: "Importá la primera desde Spillt".
- Lo bueno: el flujo de registro con estimación, porciones y explicación del puntaje se entiende y es rápido.

## Propuesta

### 1. Configuración neutra y guías como única fuente
- `DEFAULT_CFG` neutro: sin ventana de ingesta, sin penalidad por feculentos en la cena, ayuno automático apagado, cafeína informativa, grasa sin límite clínico, gluten/oliva cocido/grasa animal en 0.
- Tu plan pasa a ser una **guía propia guardada en tu perfil** (no en el código).
- Reglas que hoy son globales pasan a ser de la guía: excepción de masa madre, umbral de cacao, "miel y dátiles no son azúcar", qué grasas son "buenas", clasificador de respaldo (`AVOID_RE`/`LIMIT_RE`).
- Guardar en el perfil la clave de la guía y lo que el usuario cambió, no una copia congelada, para que las mejoras a las guías lleguen a todos.

### 2. Módulos opcionales
Prendidos solo si el usuario los elige (en el perfil inicial y en Ajustes):
- **Síntomas digestivos**: "¿Cómo te cayó?", check-in y cierre del día, sospechosos.
- **Hábitos**: lista propia (agua, café, mate…), sin tus suplementos ni "agua al despertar".
- **Wearable (Whoop)**: importación en Ajustes; la pestaña Cuerpo deja de depender de Whoop.
- **Ventana de ingesta / ayuno** y **feculentos en la cena**: reglas que se activan, no que vienen puestas.

### 3. Interfaz
- Ajustes en dos niveles: "Tu perfil" (guía, exclusiones, objetivos, módulos) y "Avanzado" plegado con los números.
- Semana: 6–8 indicadores núcleo, y los de cada módulo solo si está activo.
- Franjas del día según "comidas por día".
- Atajos (postres, bebidas, despensa, selector) por guía y filtrados por exclusiones.
- Textos neutros: sin "Fernando", "Spillt", "jugaste", "1 mate + 1 café"; nombre del administrador como constante.

### 4. Datos y migración
- Migrar tu perfil a "guía propia" antes de borrar `GUIDES.ft`.
- Migrar la configuración de los testers: los campos que todavía tienen tu valor por defecto pasan al nuevo neutro (versión de esquema, como `wv`).
- `isOwner` solo para la bandeja de feedback. Hoy, quien republique la página hereda tu guía.
- Pruebas: mover tu guía a un fixture y probar con guías neutras.

### 5. Errores pendientes de la revisión
Siguen presentes: Escape descarta el registro sin avisar; "Repetir" copia la reacción; "Cerrar el día" no aparece después de medianoche; "Reintentar" pierde la foto; un día pisa el guardado de hábitos de otro; el check-in guarda valores vacíos; la lectura semanal puede aparecer en otra semana; errores de guardado sin aviso; "hoy tengo" no vence; "null → 72" en mejoras; escrituras del perfil antes de que cargue; unificar duplicados con algo ya elegido lo descarta; "Corregir valores" se pierde al cambiar porciones; guardar en Mis comidas una comida sin evaluar convierte faltantes en cero.

## Orden sugerido

1. Errores pendientes (incluye el de privacidad: sacar tus datos de salud del código).
2. Configuración neutra + tu guía propia + migraciones.
3. Módulos opcionales.
4. Ajustes y Semana simplificados, atajos por guía, textos.
5. (Después) versión sin claude.ai: adaptadores de almacenamiento y de IA, como ya prevé `arquitectura.md`.
