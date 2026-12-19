# Segunda pasada semántica: criterios y métricas (issue #3)

Se revisan los 11 ítems de FL-5.1.3 (K2) y FL-5.3.1 (K1) del banco
en `87806a32`, incluidas sus 44 opciones. Se comprueba cada opción con
su explicación, que haya una sola clave y que no dependa de otra pregunta
ni del orden de opciones. No se afirma una segunda validación de los 400 ítems.

Fuentes primarias: [temario CTFL v4.0.1, §5.1.3, p. 49](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=49)
y [§5.3.1, p. 54](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=54).
Estos ejercicios son propios, no preguntas oficiales.

| ID (prefijo ctfl-) | Estado de esta pasada | Clave y comprobación |
|---|---|---|
| e01-q34 | Verificada (#17) | Tiempo medio hasta el fallo: calidad de producto. Casos ejecutados, defectos y esfuerzo pertenecen a otras categorías en este catálogo. |
| e02-q33 | Verificada | Casos ejecutados: avance de la prueba. Disponibilidad y MTBF son de fiabilidad; el coste total no mide el avance de las pruebas. Aquí no se afirma que el apartado use MTBF como ejemplo literal. |
| e02-q35 | Verificada (#17) | Entorno listo: criterio típico de entrada al nivel. Los otros resultados corresponden al propio nivel después de empezar. |
| e03-q33 | Verificada | Densidad de defectos frente a ejecución, respuesta y esfuerzo. |
| e07-q30 | Reformulada para diversificar | Preparación del entorno: avance antes de ejecutar casos, frente a calidad, esfuerzo del proyecto y coste. Sustituye una variante casi idéntica a e02-q33. |
| e08-q30 | Verificada (#17) | Disponibilidad: calidad de producto. Ejecución, defectos y esfuerzo mantienen sus propias categorías. |
| e08-q36 | Reformulada para diversificar | Riesgo residual frente a ejecución, rendimiento y recuento de defectos. Sustituye una variante casi idéntica a e03-q33. |
| e09-q30 | Verificada | Defectos abiertos: métrica de defectos, no progreso, respuesta ni esfuerzo. |
| e09-q34 | Reformulada para distinguir entrada y salida (#17) | Una prueba de humo previa demuestra calidad inicial; alcanzar cobertura es un resultado de esa ejecución. Elimina dos distractores que repetían la idea de un informe final y evita una segunda pregunta de recursos de entrada. |
| e10-q30 | Verificada | Cobertura de ramas, no defectos abiertos, disponibilidad ni esfuerzo. |
| e10-q36 | Aclaración de explicación y contexto | Alcanzar la cobertura acordada puede ser un criterio de salida. No todos los niveles exigen resolver los mismos defectos. Entorno, datos y base disponibles al inicio son precondiciones. |

No cambian identificadores, objetivo, K, número ni posición de la opción
correcta. Las tres reformulaciones sí cambian el contenido que ve el alumno:
deben considerarse revisiones semánticas en #5 aunque la letra no cambie.
La aclaración de e10-q36 no cambia qué conocimiento se evalúa. No se reevalúan
intentos anteriores, ni se cambian presets o distribución (#4). Dos preguntas
sobre calidad de producto aún prueban ejemplos distintos (fiabilidad y
disponibilidad); no son evidencia de que los simulacros sean material inédito.

