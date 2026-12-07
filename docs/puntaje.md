# Cómo se calcula el puntaje

## Principio

Claude estima la composición de cada comida: calorías, macros, fibra, carga glucémica, qué parte es comida de un solo ingrediente, grasa agregada, gluten, harinas, azúcar, ultraprocesados y plantas. También clasifica cada componente como "dentro de la guía", "a limitar" o "a evitar", usando las listas del perfil del usuario.

El número lo calcula la app con reglas fijas y visibles. Claude no decide el puntaje. La estimación se puede corregir antes de guardar, y cada corrección recalcula.

## Comida (0 a 100)

- Calidad de ingredientes: 50%. Promedio de los componentes ponderado por sus calorías. Dentro de la guía vale 1, a limitar 0,6, a evitar 0,15 (valores por defecto, editables).
- Carga glucémica: 27,5%.
- Proteína, fibra y grasa: 22,5% (11,25 + 6,75 + 4,5). Proteína y fibra se miden por densidad (gramos cada 100 kcal), así una comida chica y una grande se miden igual.

Son los pesos por defecto. Se pueden cambiar en Ajustes y la guía "Baja en carbohidratos" y el objetivo "Cuidar la glucosa" le dan más peso a la carga glucémica. Se normalizan a 100.

Cuando la comida tiene componentes, la calidad sale de la clasificación de cada uno. Esa clasificación queda fija por alimento: la primera vez que aparece, Claude la decide según la guía y después se usa siempre la misma (al activarlo se toma, para cada alimento, la más usada en el historial; si empatan, la más estricta). Se puede cambiar en Ajustes › Cómo se clasifica cada alimento, y eso recalcula las comidas que lo tienen. Cuando no los tiene, sale de la parte de alimentos naturales (o NOVA) menos las penalidades del perfil: gluten, harinas, azúcar, aceites de semillas, oliva cocido y exclusiones personales.

Cuatro topes, para que los buenos macros no escondan un problema:

- El puntaje nunca supera la calidad.
- Si lo que está "a evitar" pasa del 10% de las calorías, la comida no pasa de 55 y baja 5 puntos por cada 10% adicional.
- Si la harina refinada fuera de la guía (masa de pizza, pasta, pan, rebozado) pasa del 40% de las calorías, la comida no pasa de 50 y baja 5 puntos por cada 10% adicional. Así una pizza grande no queda por encima de un asado con una morcilla.
- Con carga glucémica alta, la comida tiene un máximo (60 con CG 40 o más). No se aplica a comidas de menos de 300 kcal: una fruta sola no es una comida de glucosa alta.

En comidas de menos de 300 kcal los macros pesan la mitad. Las de menos de 80 kcal son neutras. Si falta un dato, la comida queda "sin evaluar", nunca en cero. Al ajustar porciones, un componente sin valor cuenta como cero (un bife no tiene carga glucémica); si no lo tiene ningún componente, la comida queda "sin evaluar".

## Porciones

Las porciones se ajustan antes de puntuar. Lo que está fuera de la guía se cuenta en porciones discrecionales de 143 kcal (600 kJ, la medida de las guías alimentarias australianas). Cada usuario tiene un presupuesto diario (1 por defecto); cada porción de más resta puntos al día. Un puñado de papas fritas es cerca de una porción; un paquete grande, cinco.

## Día (0 a 100)

Promedio de las comidas ponderado por calorías, menos modificadores:

- alcohol, por unidad estándar de 10 g;
- última ingesta demasiado cerca de la hora de dormir;
- porciones discrecionales por encima del presupuesto;
- ventana de ingesta mayor a la elegida, solo si el usuario eligió esa regla;
- feculentos en la cena sin actividad física, solo si el usuario eligió esa regla o su guía la trae.

La cantidad de ingestas se informa pero no resta. Lo que se come dentro de los 60 minutos de la primera ingesta de un grupo cuenta como una sola.

El día lógico termina a las 05:00: lo que se come antes cuenta para el día anterior.

## Qué cambia según el perfil

- Las listas "dentro de la guía / a limitar / a evitar" que recibe Claude. La lista personal de exclusiones se suma a "a evitar".
- Exclusiones del perfil inicial: un componente con gluten o azúcar agregada cuenta como "a evitar" si el perfil los excluye. Los aceites de semillas cuentan como "a evitar" solo en guías que los excluyen; en las demás, "a limitar".
- Condiciones a cuidar: glucosa (más peso a la carga glucémica), vesícula (límite de grasa más bajo), colesterol (grasa animal y frituras restan), reflujo (cena tardía resta más), presión (lo muy salado pasa a "a limitar"), colon irritable (activa el registro de síntomas).
- Penalidades específicas: gluten, harinas refinadas, aceites de semillas, oliva cocido, ultraprocesados. Por defecto gluten y oliva cocido no penalizan.
- El pan de masa madre solo queda exento si la guía lo lista como "dentro de la guía".
- Umbral de chocolate según el porcentaje de cacao (la guía Equilibrada no lo usa).
- Objetivos informativos: proteína diaria (peso × factor según objetivo), fibra, pescado (0 en la guía vegetariana) y plantas por semana.
- "Restaurar valores por defecto" vuelve a los valores que salen del perfil inicial, no a los de otra persona.

## Referencias

- HEI-2020 (USDA): medición por densidad cada 1000 kcal.
- Food Compass (Nature Communications, 2022): puntaje de calidad por alimento asociado a mortalidad.
- Australian Dietary Guidelines: porción discrecional de 600 kJ.

Son la base conceptual, no una implementación de esos índices.
