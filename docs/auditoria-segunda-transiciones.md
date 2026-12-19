# Segunda pasada semántica: transiciones de estado (#3)

Revisados los siete ítems FL-4.2.4 (K3), sus 28 opciones y los modelos del
banco en el borrador #20. Fuente primaria: [CTFL v4.0.1, §4.2.4, pp. 41–42](https://istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf#page=41).
Las preguntas del banco son originales. Las ambigüedades históricas de #3
ya se resolvieron en el borrador previo: estado inicial, transiciones y
origen de la reapertura están explícitos. No se repiten esas correcciones.

| ID sin prefijo ctfl- | Segunda pasada |
|---|---|
| e01-q28 | Verificada: 4/5 válidas únicas; solo queda sin cubrir cancelar desde MonedaInsertada. |
| e04-q24 | Verificada: 4/5 es la mejor opción; solo se puede llegar a Fin por una de dos aristas en el caso. |
| e05-q24 | Verificada: 3/3 estados, pero 2/3 transiciones; no se ejecuta Ámbar → Rojo. |
| e06-q24 | Reformulada para distinguir las coberturas: 4/4 válidas, 6/9 en toda la tabla, con dos intentos inválidos distintos y uno repetido. El modelo comprueba origen y evento y reinicia cada caso. |
| e07-q24 | Verificada: solo reproducir, pausar, reanudar, detener satisface validez y estado terminal. |
| e08-q24 | Explicaciones aclaradas: Abierta → Cerrada añade la arista sin probar; no hay una creación implícita. |
| e10-q24 | Verificada: 4/4 válidas; la reapertura solo parte de Resuelto y las repeticiones no suman. |

La reformulación de e06-q24 es una revisión semántica para #5; la aclaración
de e08-q24 es editorial. IDs, LO, K y posición de la clave se conservan.
No cambia la distribución de los simulacros ni el historial.
