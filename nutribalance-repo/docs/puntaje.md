# Cómo se calcula el puntaje

## Principio

Claude estima la composición de cada comida: calorías, macros, fibra, carga glucémica, qué parte es comida de un solo ingrediente, grasa agregada, gluten, harinas, azúcar, ultraprocesados y plantas. También clasifica cada componente como "dentro de la guía", "a limitar" o "a evitar", usando las listas del perfil del usuario.

El número lo calcula la app con reglas fijas y visibles. Claude no decide el puntaje. La estimación se puede corregir antes de guardar, y cada corrección recalcula.

## Comida (0 a 100)

- Calidad de ingredientes: 50%. Promedio de los componentes ponderado por sus calorías. Dentro de la guía vale 1, a limitar 0,6, a evitar 0,15 (valores por defecto, editables).
- Carga glucémica: 27,5%.
- Proteína, fibra y grasa: 22,5%. Proteína y fibra se miden por densidad (gramos cada 100 kcal), así una comida chica y una grande se miden igual.

Tres topes, para que los buenos macros no escondan un problema:

- El puntaje nunca supera la calidad.
- Si lo que está "a evitar" pasa del 10% de las calorías, la comida no pasa de 55 y baja 5 puntos por cada 10% adicional.
- Con carga glucémica alta, la comida tiene un máximo (60 con CG 40 o más).

En comidas de menos de 300 kcal los macros pesan la mitad. Las de menos de 80 kcal son neutras. Si falta un dato, la comida queda "sin evaluar", nunca en cero.

## Porciones

Las porciones se ajustan antes de puntuar. Lo que está fuera de la guía se cuenta en porciones discrecionales de 143 kcal (600 kJ, la medida de las guías alimentarias australianas). Cada usuario tiene un presupuesto diario (1 por defecto); cada porción de más resta puntos al día. Un puñado de papas fritas es cerca de una porción; un paquete grande, cinco.

## Día (0 a 100)

Promedio de las comidas ponderado por calorías, menos modificadores:

- alcohol, por unidad estándar de 10 g;
- última ingesta demasiado cerca de la hora de dormir;
- ventana de ingesta mayor a la configurada;
- porciones discrecionales por encima del presupuesto;
- feculentos en la cena sin actividad física, solo en las guías que lo penalizan.

La cantidad de ingestas se informa pero no resta. Lo que se come dentro de 60 minutos cuenta como una sola ingesta.

## Qué cambia según el perfil

- Las listas "dentro de la guía / a limitar / a evitar" que recibe Claude.
- Penalidades específicas: gluten, harinas refinadas, aceites de semillas, oliva cocido, ultraprocesados.
- Umbral de chocolate según el porcentaje de cacao.
- Objetivos informativos: proteína diaria (peso × factor según objetivo), fibra, pescado y plantas por semana.

## Referencias

- HEI-2020 (USDA): medición por densidad cada 1000 kcal.
- Food Compass (Nature Communications, 2022): puntaje de calidad por alimento asociado a mortalidad.
- Australian Dietary Guidelines: porción discrecional de 600 kJ.

Son la base conceptual, no una implementación de esos índices.
