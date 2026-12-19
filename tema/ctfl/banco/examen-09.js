/* Banco migrado del examen de práctica 9. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e09-q01",
    "enunciado": "Un equipo de desarrollo consigue que todas las pruebas dinámicas pasen sin encontrar defectos. Sin embargo, el producto no satisface las necesidades del usuario. ¿Qué principio de prueba describe esta situación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Falacia de la ausencia de defectos",
        "correcta": true,
        "explicacion": "Correcto. Aunque las pruebas realizadas no revelen defectos, verificar lo especificado no asegura satisfacer necesidades ni objetivos de negocio. También debe validarse."
      },
      {
        "texto": "Las pruebas se desgastan",
        "correcta": false,
        "explicacion": "No. Esa paradoja habla de las pruebas repetidas que pierden eficacia, no de la validez del producto."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. La agrupación describe la concentración de defectos en pocas áreas."
      },
      {
        "texto": "La prueba exhaustiva es imposible",
        "correcta": false,
        "explicacion": "No. Ese principio trata de la imposibilidad de probar todo, no de la validez del producto."
      }
    ],
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e09-q02",
    "enunciado": "En una revisión de código se detecta una condición lógica errónea en un módulo. ¿Según la terminología ISTQB, qué es la condición lógica errónea?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un error",
        "correcta": false,
        "explicacion": "No. El error es la acción humana; la condición errónea en el código es el defecto."
      },
      {
        "texto": "Un defecto",
        "correcta": true,
        "explicacion": "Correcto. La condición lógica errónea es una anomalía en el producto de trabajo (el código): es un defecto."
      },
      {
        "texto": "Un fallo",
        "correcta": false,
        "explicacion": "No. El fallo es la manifestación observable al ejecutar; aquí aún no se ha ejecutado."
      },
      {
        "texto": "Una causa raíz",
        "correcta": false,
        "explicacion": "No. La causa raíz es la razón fundamental por la que se produjo el problema y no se ha establecido aquí."
      }
    ],
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e09-q03",
    "enunciado": "Dos proyectos usan la misma herramienta de automatización: uno es una aplicación sencilla y otro un sistema crítico con requisitos regulatorios. ¿Qué efecto pueden tener esos contextos sobre el proceso de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.2, pp. 22–23; FL-1.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ninguno: una herramienta impone el mismo proceso",
        "correcta": false,
        "explicacion": "Incorrecto. La disponibilidad de herramientas es sólo un factor contextual."
      },
      {
        "texto": "Únicamente cambian los nombres de las personas",
        "correcta": false,
        "explicacion": "Incorrecto. La criticidad, normativa y restricciones pueden cambiar decisiones de prueba."
      },
      {
        "texto": "Pueden cambiar las técnicas, cobertura, documentación, grado de automatización y forma de informar",
        "correcta": true,
        "explicacion": "Correcto. El syllabus enumera estos efectos del contexto en la estrategia y actividades."
      },
      {
        "texto": "Los requisitos legales nunca influyen",
        "correcta": false,
        "explicacion": "Incorrecto. El dominio y la normativa son factores contextuales."
      }
    ],
    "nota": "El syllabus enumera estos efectos del contexto en la estrategia y actividades.",
    "objetivo": "FL-1.4.2"
  },
  {
    "id": "ctfl-e09-q04",
    "enunciado": "Se han identificado y priorizado condiciones de prueba a partir de requisitos, y se han registrado defectos encontrados en esos requisitos. ¿Qué actividad produce normalmente esos productos de trabajo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.3, p. 23; FL-1.4.3 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-actividad-del-proceso-de-prueb",
    "opciones": [
      {
        "texto": "Análisis de la prueba",
        "correcta": true,
        "explicacion": "Correcto. El análisis identifica condiciones y evalúa base y objetos de prueba para detectar defectos."
      },
      {
        "texto": "Ejecución de la prueba exclusivamente",
        "correcta": false,
        "explicacion": "Incorrecto. También se pueden generar informes de defecto durante análisis de la base."
      },
      {
        "texto": "Compleción de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La compleción archiva y comunica resultados en hitos."
      },
      {
        "texto": "Implementación de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La implementación organiza y prepara productos de ejecución."
      }
    ],
    "nota": "El análisis identifica condiciones y evalúa base y objetos de prueba para detectar defectos.",
    "objetivo": "FL-1.4.3"
  },
  {
    "id": "ctfl-e09-q05",
    "enunciado": "¿Cuál es la diferencia principal entre un error y un defecto según ISTQB?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Son exactamente lo mismo",
        "correcta": false,
        "explicacion": "No. Son conceptos distintos: el error es humano y el defecto está en el producto."
      },
      {
        "texto": "El error es la acción humana que introduce un defecto en el producto de trabajo",
        "correcta": true,
        "explicacion": "Correcto. Un error es la equivocación de una persona que causa un defecto en el código, diseño o especificación."
      },
      {
        "texto": "El defecto es la acción humana; el error es el resultado observable",
        "correcta": false,
        "explicacion": "No. El defecto es la anomalía en el producto; el error es la acción humana."
      },
      {
        "texto": "El defecto se observa al ejecutar; el error es la causa raíz del fallo",
        "correcta": false,
        "explicacion": "No. El fallo es la desviación observable del comportamiento requerido; el error es la equivocación humana y la causa raíz es la razón fundamental."
      }
    ],
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e09-q06",
    "enunciado": "¿Qué ventaja aporta una persona probadora independiente con antecedentes técnicos distintos a los del autor?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Garantiza menor duración de todas las pruebas",
        "correcta": false,
        "explicacion": "Incorrecto. La independencia no garantiza rapidez."
      },
      {
        "texto": "Hace innecesario conocer la especificación",
        "correcta": false,
        "explicacion": "Incorrecto. La familiaridad y la base de prueba siguen siendo útiles."
      },
      {
        "texto": "Puede reconocer tipos de defectos diferentes y cuestionar suposiciones sobre la implementación",
        "correcta": true,
        "explicacion": "Correcto. Las perspectivas y sesgos diferentes pueden aumentar la eficacia de detección."
      },
      {
        "texto": "Elimina la responsabilidad del autor sobre la calidad",
        "correcta": false,
        "explicacion": "Incorrecto. Perder responsabilidad por la calidad es un inconveniente potencial, no una ventaja."
      }
    ],
    "nota": "Las perspectivas y sesgos diferentes pueden aumentar la eficacia de detección.",
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e09-q07",
    "enunciado": "Se mantiene trazabilidad entre riesgos identificados, casos y resultados de prueba. ¿Qué uso respalda específicamente esa relación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.4, p. 24; FL-1.4.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Corregir automáticamente todos los defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La trazabilidad relaciona información, no modifica código."
      },
      {
        "texto": "Evaluar el nivel de riesgo residual considerando los resultados de las pruebas relacionadas",
        "correcta": true,
        "explicacion": "Correcto. El syllabus cita los vínculos resultados–riesgos como ayuda para evaluar riesgo residual."
      },
      {
        "texto": "Demostrar que no quedan riesgos",
        "correcta": false,
        "explicacion": "Incorrecto. No prueba ausencia de riesgos."
      },
      {
        "texto": "Sustituir la evaluación de la cobertura",
        "correcta": false,
        "explicacion": "Incorrecto. La trazabilidad también ayuda a evaluar cobertura mediante criterios medibles."
      }
    ],
    "nota": "El syllabus cita los vínculos resultados–riesgos como ayuda para evaluar riesgo residual.",
    "objetivo": "FL-1.4.4"
  },
  {
    "id": "ctfl-e09-q08",
    "enunciado": "¿Qué nivel se centra en validar necesidades del usuario y demostrar preparación del sistema para su despliegue?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": false,
        "explicacion": "No. La integración de sistemas verifica interfaces entre sistemas, no las necesidades del cliente."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. Sistema se centra principalmente en el comportamiento y capacidades del sistema frente a su especificación."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": true,
        "explicacion": "Correcto. La prueba de aceptación valida que el sistema satisface las necesidades del usuario/negocio y está listo para su despliegue."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La de componente prueba módulos aislados, no cubre las necesidades del cliente."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e09-q09",
    "enunciado": "¿Qué buena práctica de prueba menciona el syllabus respecto a los productos de trabajo de desarrollo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.2, pp. 29–30; FL-2.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Esperar a la aprobación final para que los probadores los vean",
        "correcta": false,
        "explicacion": "Incorrecto. Revisar borradores facilita detección temprana."
      },
      {
        "texto": "Revisar únicamente productos que puedan ejecutarse",
        "correcta": false,
        "explicacion": "Incorrecto. Las revisiones pueden examinar requisitos y diseños."
      },
      {
        "texto": "Involucrar a los probadores en las revisiones tan pronto estén disponibles los borradores",
        "correcta": true,
        "explicacion": "Correcto. El syllabus recomienda participar desde los borradores para apoyar la prueba temprana."
      },
      {
        "texto": "Sustituir todo diseño de prueba por revisiones",
        "correcta": false,
        "explicacion": "Incorrecto. Revisar no elimina el análisis y diseño de pruebas."
      }
    ],
    "nota": "El syllabus recomienda participar desde los borradores para apoyar la prueba temprana.",
    "objetivo": "FL-2.1.2"
  },
  {
    "id": "ctfl-e09-q10",
    "enunciado": "Un responsable propone adelantar análisis de requisitos y pruebas de componente, pero suprimir pruebas de sistema porque ya se ha aplicado shift-left. ¿Qué respuesta se ajusta al enfoque?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.5, pp. 31–32; FL-2.1.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Es correcto: adelantar siempre permite eliminar todos los niveles posteriores",
        "correcta": false,
        "explicacion": "Incorrecto. Los objetivos de niveles posteriores pueden seguir siendo necesarios."
      },
      {
        "texto": "Shift-left obliga a usar únicamente herramientas automáticas",
        "correcta": false,
        "explicacion": "Incorrecto. Pueden realizarse revisiones y otras actividades manuales."
      },
      {
        "texto": "Shift-left sólo se aplica a la documentación",
        "correcta": false,
        "explicacion": "Incorrecto. También incluye actividades dinámicas y no funcionales tempranas cuando es posible."
      },
      {
        "texto": "Es incorrecto: adelantar pruebas no significa descuidar las pruebas posteriores necesarias",
        "correcta": true,
        "explicacion": "Correcto. El enfoque combina detección temprana con las pruebas posteriores pertinentes."
      }
    ],
    "nota": "El enfoque combina detección temprana con las pruebas posteriores pertinentes.",
    "objetivo": "FL-2.1.5"
  },
  {
    "id": "ctfl-e09-q11",
    "enunciado": "Una suite automatizada de regresión aumenta con cada incremento. ¿Qué recomendación de CTFL favorece su uso en integración continua?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Comenzar la automatización de regresión en fases tempranas e incluirla en IC cuando sea apropiado",
        "correcta": true,
        "explicacion": "Correcto. Se ejecuta muchas veces y es una buena candidata a automatización; puede abarcar distintos niveles."
      },
      {
        "texto": "Automatizar sólo después de la retirada del sistema",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus recomienda comenzar temprano."
      },
      {
        "texto": "Ejecutar regresiones una sola vez",
        "correcta": false,
        "explicacion": "Incorrecto. Las suites se ejecutan repetidamente."
      },
      {
        "texto": "No automatizar jamás pruebas en niveles diferentes",
        "correcta": false,
        "explicacion": "Incorrecto. El nivel se elige según el contexto."
      }
    ],
    "nota": "Se ejecuta muchas veces y es una buena candidata a automatización; puede abarcar distintos niveles.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e09-q12",
    "enunciado": "¿Qué enfoque de prueba primero se describe mediante casos comprensibles para negocio escritos normalmente como Dado/Cuando/Entonces, que luego se traducen a pruebas ejecutables?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.3, p. 30; FL-2.1.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de integración de sistemas como nivel",
        "correcta": false,
        "explicacion": "Incorrecto. Un nivel de prueba no define ese método de desarrollo."
      },
      {
        "texto": "Desarrollo guiado por comportamiento (DGC/BDD)",
        "correcta": true,
        "explicacion": "Correcto. La descripción del comportamiento en lenguaje natural y su traducción a pruebas ejecutables caracterizan DGC."
      },
      {
        "texto": "Prueba de mantenimiento",
        "correcta": false,
        "explicacion": "Incorrecto. El mantenimiento se desencadena por cambios o retirada de sistemas."
      },
      {
        "texto": "Monitorización de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Monitorizar consiste en comprobar el avance respecto al plan."
      }
    ],
    "nota": "La descripción del comportamiento en lenguaje natural y su traducción a pruebas ejecutables caracterizan DGC.",
    "objetivo": "FL-2.1.3"
  },
  {
    "id": "ctfl-e09-q13",
    "enunciado": "En un canal de entrega DevOps con regresión automatizada, ¿qué afirmación explica un beneficio y una limitación para la prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.4, pp. 30–31; FL-2.1.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Elimina cualquier necesidad de prueba manual",
        "correcta": false,
        "explicacion": "No. La prueba manual, en particular desde la perspectiva del usuario, sigue siendo necesaria."
      },
      {
        "texto": "Proporciona retroalimentación rápida y reduce pruebas manuales repetitivas, pero no sustituye toda prueba manual",
        "correcta": true,
        "explicacion": "Correcto. La automatización de regresiones favorece retroalimentación rápida y reduce trabajo repetitivo; el enfoque requiere recursos y mantiene necesidades de prueba manual."
      },
      {
        "texto": "Reduce necesariamente el alcance de las pruebas de regresión",
        "correcta": false,
        "explicacion": "No. El syllabus señala que la escala y el alcance de regresiones automatizadas pueden reducir el riesgo."
      },
      {
        "texto": "La colaboración con operaciones es irrelevante",
        "correcta": false,
        "explicacion": "No. DevOps busca colaboración cultural y objetivos comunes de desarrollo, prueba y operaciones."
      }
    ],
    "nota": "Automatización, retroalimentación rápida y colaboración no eliminan toda prueba manual.",
    "objetivo": "FL-2.1.4"
  },
  {
    "id": "ctfl-e09-q14",
    "enunciado": "¿Qué relación existe entre evaluar mantenibilidad sin ejecutar código y medir tiempo de respuesta real?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.3, pp. 39–40; FL-3.1.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La dinámica nunca evalúa calidad.",
        "correcta": false,
        "explicacion": "Incorrecto. Permite evaluar características dependientes de ejecución."
      },
      {
        "texto": "La primera puede apoyarse en prueba estática; la segunda requiere dinámica.",
        "correcta": true,
        "explicacion": "Correcto. La estática evalúa características independientes de ejecución; el rendimiento real depende de ejecutar."
      },
      {
        "texto": "Ambas exigen ejecutar todo el sistema.",
        "correcta": false,
        "explicacion": "Incorrecto. La estática no necesita ejecución."
      },
      {
        "texto": "Ambas se miden exclusivamente revisando documentación.",
        "correcta": false,
        "explicacion": "Incorrecto. El tiempo real requiere ejecución."
      }
    ],
    "nota": "La estática evalúa características independientes de ejecución; el rendimiento real depende de ejecutar.",
    "objetivo": "FL-3.1.3"
  },
  {
    "id": "ctfl-e09-q15",
    "enunciado": "Tras analizar anomalías se crean informes de defecto, se siguen correcciones y al alcanzar criterios de salida se informa del resultado. ¿Qué actividad es?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Corrección y suministro de información.",
        "correcta": true,
        "explicacion": "Correcto. Incluye seguimiento, aceptación al alcanzar criterios e información de resultados."
      },
      {
        "texto": "Inicio.",
        "correcta": false,
        "explicacion": "Incorrecto. Prepara participantes."
      },
      {
        "texto": "Revisión individual.",
        "correcta": false,
        "explicacion": "Incorrecto. Registra hallazgos."
      },
      {
        "texto": "Planificación.",
        "correcta": false,
        "explicacion": "Incorrecto. Define objetivos y criterios de salida."
      }
    ],
    "nota": "Incluye seguimiento, aceptación al alcanzar criterios e información de resultados.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e09-q16",
    "enunciado": "¿Qué rol realiza la revisión del producto y puede corresponder a una persona experta en la materia u otro implicado?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Gestor.",
        "correcta": false,
        "explicacion": "Incorrecto. Decide qué revisar y aporta recursos."
      },
      {
        "texto": "Escriba.",
        "correcta": false,
        "explicacion": "Incorrecto. Registra anomalías y decisiones."
      },
      {
        "texto": "Moderador.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilita reuniones."
      },
      {
        "texto": "Revisor.",
        "correcta": true,
        "explicacion": "Correcto. Realiza la revisión y puede ser cualquier implicado adecuado."
      }
    ],
    "nota": "Realiza la revisión y puede ser cualquier implicado adecuado.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e09-q17",
    "enunciado": "¿Qué medida favorece que las revisiones contribuyan al aprendizaje y mejora continua de una organización?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.5, p. 43; FL-3.2.5 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Evitar formación sobre roles.",
        "correcta": false,
        "explicacion": "Incorrecto. Se recomienda formación adecuada."
      },
      {
        "texto": "No ofrecer apoyo de dirección.",
        "correcta": false,
        "explicacion": "Incorrecto. Es factor de éxito."
      },
      {
        "texto": "Integrarlas en la cultura y proporcionar retroalimentación a implicados y autores.",
        "correcta": true,
        "explicacion": "Correcto. Ambas medidas figuran entre los factores de éxito."
      },
      {
        "texto": "Reservarlas para evaluar individualmente a participantes.",
        "correcta": false,
        "explicacion": "Incorrecto. No debe ser objetivo."
      }
    ],
    "nota": "Ambas medidas figuran entre los factores de éxito.",
    "objetivo": "FL-3.2.5"
  },
  {
    "id": "ctfl-e09-q18",
    "enunciado": "¿Qué beneficio puede aportar recibir retroalimentación de los implicados durante todo el ciclo de vida?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.1, p. 41; FL-3.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aumentar necesariamente malentendidos.",
        "correcta": false,
        "explicacion": "Incorrecto. Ayuda a evitarlos."
      },
      {
        "texto": "Concentrar el desarrollo en prestaciones que aportan más valor y afectan positivamente a riesgos identificados.",
        "correcta": true,
        "explicacion": "Correcto. Ayuda a entender qué se construye y los cambios de requisitos."
      },
      {
        "texto": "Evitar toda conversación sobre requisitos.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilita esa conversación."
      },
      {
        "texto": "Hacer innecesarias actividades de desarrollo.",
        "correcta": false,
        "explicacion": "Incorrecto. No las sustituye."
      }
    ],
    "nota": "Ayuda a entender qué se construye y los cambios de requisitos.",
    "objetivo": "FL-3.2.1"
  },
  {
    "id": "ctfl-e09-q19",
    "enunciado": "Un probador diseña casos utilizando su conocimiento de defectos frecuentes en el producto y no una estructura de código ni un modelo formal de requisitos. ¿Cuál es la base principal de la técnica?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La experiencia del probador",
        "correcta": true,
        "explicacion": "Correcto. Las técnicas basadas en experiencia aprovechan conocimientos y competencias; complementan otras familias."
      },
      {
        "texto": "La estructura interna",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe análisis estructural."
      },
      {
        "texto": "La cobertura de ramas",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe medición de flujo de control."
      },
      {
        "texto": "La especificación formal",
        "correcta": false,
        "explicacion": "Incorrecto. La base indicada es el conocimiento del probador."
      }
    ],
    "nota": "Las técnicas basadas en experiencia aprovechan conocimientos y competencias; complementan otras familias.",
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e09-q20",
    "enunciado": "Un formulario que valida pesos enteros recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 30, válido de 30 a 90 inclusive y mayor que 90. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 29, 60, 91; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "29, 60, 91",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 29, 60 y 91, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "30, 90",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "29, 30, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "29, 60",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e09-q21",
    "enunciado": "Un formulario que valida pesos enteros recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 30, válido de 30 a 90 inclusive y mayor que 90. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 29, 30, 90, 91; todos los valores frontera.",
    "opciones": [
      {
        "texto": "29, 60, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 30, 90."
      },
      {
        "texto": "29, 30, 90, 91",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 29, 30, 90, 91. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "29, 30, 60, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 60 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "30, 31, 89, 90",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 29, 91."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e09-q22",
    "enunciado": "Un formulario que valida pesos enteros recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 30, válido de 30 a 90 inclusive y mayor que 90. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 28, 29, 30, 31, 89, 90, 91, 92; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "29, 30, 31, 89, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 28, 92."
      },
      {
        "texto": "29, 30, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 28, 31, 89, 92."
      },
      {
        "texto": "28, 29, 30, 31, 89, 90, 91, 92",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 29, 30, 90, 91. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 28, 29, 30, 31, 89, 90, 91, 92."
      },
      {
        "texto": "30, 31, 89, 90",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 28, 29, 91, 92."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e09-q23",
    "enunciado": "Un sistema de crédito utiliza una tabla minimizada. Condiciones (en este orden): ingresos altos, buen historial, empleo estable, edad superior a 21. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: F--- → rechazar; R2: VF-- → revisar; R3: VVF- → revisar; R4: VVVF → revisar; R5: VVVV → aceptar. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): FVVV, VFFF, VVVV, VFFV. ¿Qué fracción de las reglas factibles está cubierta por los casos ejecutados?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Cobertura: 3/5 = 60 %.",
    "opciones": [
      {
        "texto": "4/5",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      },
      {
        "texto": "2/5",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      },
      {
        "texto": "5/5",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      },
      {
        "texto": "3/5",
        "correcta": true,
        "explicacion": "Correcto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e09-q24",
    "enunciado": "Un aparcamiento usa una tabla de decisión completa, con cuatro combinaciones factibles. Condiciones (en este orden): residente, festivo. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV → sin descuento; R2: VF → descuento; R3: FV → sin descuento; R4: FF → sin descuento. Las combinaciones no representadas son inviables. Para el vector VF, ¿cuál es la acción esperada del caso de prueba?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. ",
    "opciones": [
      {
        "texto": "sin descuento",
        "correcta": false,
        "explicacion": "Incorrecto. VF satisface R2, cuya acción es «descuento»."
      },
      {
        "texto": "descuento",
        "correcta": true,
        "explicacion": "Correcto. VF satisface R2, cuya acción es «descuento»."
      },
      {
        "texto": "rechazar entrada",
        "correcta": false,
        "explicacion": "Incorrecto. VF satisface R2, cuya acción es «descuento»."
      },
      {
        "texto": "pedir autorización",
        "correcta": false,
        "explicacion": "Incorrecto. VF satisface R2, cuya acción es «descuento»."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e09-q25",
    "enunciado": "¿Qué mide el porcentaje de cobertura de rama definido en CTFL v4.0?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ramas distintas practicadas divididas por el total de ramas del grafo de flujo de control",
        "correcta": true,
        "explicacion": "Correcto. El denominador incluye ramas condicionales e incondicionales; se cuentan las ramas distintas practicadas."
      },
      {
        "texto": "Resultados verdaderos divididos por los casos ejecutados",
        "correcta": false,
        "explicacion": "Incorrecto. No mide solamente resultados verdaderos ni usa el número de casos como denominador."
      },
      {
        "texto": "Sentencias ejecutadas divididas por el total de líneas del fichero",
        "correcta": false,
        "explicacion": "Incorrecto. Esta fórmula no corresponde a la cobertura de rama ni a la de sentencia correctamente definida."
      },
      {
        "texto": "Defectos detectados divididos por los requisitos",
        "correcta": false,
        "explicacion": "Incorrecto. No es una métrica de cobertura estructural."
      }
    ],
    "nota": "El denominador incluye ramas condicionales e incondicionales; se cuentan las ramas distintas practicadas.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e09-q26",
    "enunciado": "¿Qué relación existe entre la prueba exploratoria y las técnicas más formales?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La prueba exploratoria invalida todos los casos formales anteriores",
        "correcta": false,
        "explicacion": "Incorrecto. Puede apoyarse en conocimiento ya disponible."
      },
      {
        "texto": "Son mutuamente excluyentes",
        "correcta": false,
        "explicacion": "Incorrecto. Es posible combinarlas."
      },
      {
        "texto": "Puede complementar otras técnicas, especialmente cuando se necesita aprender sobre el objeto de prueba",
        "correcta": true,
        "explicacion": "Correcto. La exploración puede complementar otras técnicas y generar pruebas para áreas no cubiertas."
      },
      {
        "texto": "La exploración sólo es útil cuando no existe ningún requisito",
        "correcta": false,
        "explicacion": "Incorrecto. También es útil con especificaciones disponibles y durante pruebas más formales."
      }
    ],
    "nota": "La exploración puede complementar otras técnicas y generar pruebas para áreas no cubiertas.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e09-q27",
    "enunciado": "Un equipo propone documentar criterios de aceptación en un formato propio, diferente de listas y Dado/Cuando/Entonces. ¿En qué condición es aceptable según el syllabus?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.2, p. 56; FL-4.5.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Nunca, sólo se admite Gherkin",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus admite otros formatos claros."
      },
      {
        "texto": "Si quedan bien definidos y son inequívocos",
        "correcta": true,
        "explicacion": "Correcto. La claridad y ausencia de ambigüedad importan más que imponer un único formato."
      },
      {
        "texto": "Sólo si contienen todos los detalles técnicos de implementación",
        "correcta": false,
        "explicacion": "Incorrecto. No requieren necesariamente detallar la implementación."
      },
      {
        "texto": "Sólo si el equipo evita discutirlos con negocio",
        "correcta": false,
        "explicacion": "Incorrecto. Los criterios ayudan a alcanzar consenso."
      }
    ],
    "nota": "La claridad y ausencia de ambigüedad importan más que imponer un único formato.",
    "objetivo": "FL-4.5.2"
  },
  {
    "id": "ctfl-e09-q28",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como empleado quiero exportar un listado dentro del alcance acordado. Criterios de aceptación: C1: listado de 10 filas y formato CSV → generar CSV con 10 filas; C2: listado de 0 filas y formato CSV → generar CSV sólo con cabecera; C3: listado de 10 filas y formato PDF → generar PDF con 10 filas. La suite contiene casos correctos para C1, C3. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "listado de 0 filas y formato CSV → mostrar error de exportación",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C2: generar CSV sólo con cabecera."
      },
      {
        "texto": "listado de 0 filas y formato CSV → generar CSV sólo con cabecera",
        "correcta": true,
        "explicacion": "Correcto. Cubre C2, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "listado de 10 filas y formato PDF → generar PDF con 10 filas",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C3, ya cubierto."
      },
      {
        "texto": "listado de 10 filas y envío por correo (no solicitado) → enviar automáticamente el listado por correo",
        "correcta": false,
        "explicacion": "Incorrecto. La condición no está en la historia acordada; no se debe ampliar el alcance sin acordarlo."
      }
    ],
    "nota": "Cubre C2, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e09-q29",
    "enunciado": "¿Cuál de los siguientes es un ejemplo de riesgo de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El equipo de prueba pierde a un miembro clave",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (recursos)."
      },
      {
        "texto": "El sistema no es lo bastante seguro",
        "correcta": true,
        "explicacion": "Correcto. Una debilidad de seguridad amenaza la calidad del propio sistema: es un riesgo de producto."
      },
      {
        "texto": "Falta de presupuesto para herramientas",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      },
      {
        "texto": "Cambio de prioridades por la dirección",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (gestión y alcance)."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e09-q30",
    "enunciado": "¿Cuál de las siguientes es una métrica de defectos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-defectos",
    "opciones": [
      {
        "texto": "Número total de defectos abiertos en el proyecto",
        "correcta": true,
        "explicacion": "Correcto. El total de defectos, la densidad y los pendientes son métricas de defectos."
      },
      {
        "texto": "Porcentaje de casos de prueba ejecutados",
        "correcta": false,
        "explicacion": "No. Es una métrica de avance de la prueba."
      },
      {
        "texto": "Tiempo de respuesta del sistema",
        "correcta": false,
        "explicacion": "No. Es una métrica de calidad de producto (rendimiento)."
      },
      {
        "texto": "Horas invertidas en pruebas",
        "correcta": false,
        "explicacion": "No. Las horas son métrica de esfuerzo, no de defectos."
      }
    ],
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e09-q31",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 2, 10 y 24 horas-persona, respectivamente. Con la versión ponderada de la estimación de tres puntos del syllabus, ¿cuál es la desviación estándar en horas-persona? Redondea a dos decimales si es necesario.",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD.",
    "opciones": [
      {
        "texto": "3,67",
        "correcta": true,
        "explicacion": "Correcto. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      },
      {
        "texto": "2,67",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 2,67 no corresponde al procedimiento indicado. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      },
      {
        "texto": "3",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 3 no corresponde al procedimiento indicado. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      },
      {
        "texto": "4",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 4 no corresponde al procedimiento indicado. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e09-q32",
    "enunciado": "Se aplica priorización basada en requisitos (mayor prioridad numérica primero). Casos: A: prioridad 6, sin dependencias; B: prioridad 9, depende de D; C: prioridad 4, sin dependencias; D: prioridad 8, sin dependencias. Casos ya ejecutados: D. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "B tiene 9 puntos de prioridad; el máximo entre los casos disponibles es 9 (B).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A tiene 6 puntos de prioridad; el máximo entre los casos disponibles es 9 (B)."
      },
      {
        "texto": "B",
        "correcta": true,
        "explicacion": "Correcto. B tiene 9 puntos de prioridad; el máximo entre los casos disponibles es 9 (B)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 4 puntos de prioridad; el máximo entre los casos disponibles es 9 (B)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D ya se ejecutó y no está pendiente."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e09-q33",
    "enunciado": "Según la pirámide de prueba, ¿qué características tienen las pruebas de la base?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Son numerosas, rápidas y baratas",
        "correcta": true,
        "explicacion": "Correcto. La base de la pirámide está formada por muchas pruebas de componente/unitarias, rápidas, baratas y estables."
      },
      {
        "texto": "Son pocas, lentas y costosas",
        "correcta": false,
        "explicacion": "No. Esas caracterizan a las pruebas E2E de la cúspide."
      },
      {
        "texto": "Son de aceptación del usuario",
        "correcta": false,
        "explicacion": "No. La aceptación está en la parte superior de la pirámide."
      },
      {
        "texto": "Son pruebas de carga y estrés",
        "correcta": false,
        "explicacion": "No. La base son pruebas de componente, no de carga."
      }
    ],
    "objetivo": "FL-5.1.6"
  },
  {
    "id": "ctfl-e09-q34",
    "enunciado": "Un equipo exige que pasen las pruebas de humo antes de iniciar la ejecución de las pruebas de sistema. Para dar por completada esa ejecución, exige alcanzar la cobertura de requisitos acordada. ¿Cómo se clasifican esas dos condiciones respecto a la ejecución de las pruebas de sistema?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.3, p. 61; FL-5.1.3 (K2). Contrastado con CTFL v4.0.1, §5.1.3, p. 49.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pasar las pruebas de humo es un criterio de salida; alcanzar la cobertura acordada es un criterio de entrada.",
        "correcta": false,
        "explicacion": "No. Invierte las dos condiciones: la primera se comprueba antes de empezar y la segunda determina si se ha alcanzado un objetivo de la ejecución."
      },
      {
        "texto": "Pasar las pruebas de humo es un criterio de entrada; alcanzar la cobertura acordada es un criterio de salida.",
        "correcta": true,
        "explicacion": "Correcto. Superar la prueba de humo demuestra que se cumple la calidad inicial exigida. Lograr la cobertura acordada es el resultado que se exige para completar esta ejecución."
      },
      {
        "texto": "Ambas son criterios de entrada porque se definieron antes de la ejecución.",
        "correcta": false,
        "explicacion": "No. Cuándo se acuerda una condición no determina su función. En este caso la cobertura debe alcanzarse para completar la ejecución."
      },
      {
        "texto": "Ambas son criterios de salida porque se comprueban con resultados de pruebas.",
        "correcta": false,
        "explicacion": "No. El resultado de una prueba de humo previa puede ser una precondición para iniciar la ejecución de otra actividad."
      }
    ],
    "objetivo": "FL-5.1.3"
  },
  {
    "id": "ctfl-e09-q35",
    "enunciado": "Un informe registra que los usuarios no pueden iniciar sesión con ninguna cuenta válida en la versión candidata. La entrega está bloqueada hasta resolverlo y se requiere corrección inmediata. ¿Qué combinación de campos es coherente?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Severidad baja y prioridad baja",
        "correcta": false,
        "explicacion": "Incorrecto. El impacto y la urgencia indicados son altos."
      },
      {
        "texto": "Severidad baja y prioridad alta necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. La imposibilidad de iniciar sesión afecta a la funcionalidad principal."
      },
      {
        "texto": "Severidad alta y prioridad baja",
        "correcta": false,
        "explicacion": "Incorrecto. Se ha indicado urgencia inmediata."
      },
      {
        "texto": "Severidad alta por impacto y prioridad alta por bloqueo de la entrega",
        "correcta": true,
        "explicacion": "Correcto. El impacto sobre el requisito es alto y la corrección es urgente para la entrega."
      }
    ],
    "nota": "El impacto sobre el requisito es alto y la corrección es urgente para la entrega.",
    "objetivo": "FL-5.5.1"
  },
  {
    "id": "ctfl-e09-q36",
    "enunciado": "Se estima que un riesgo de producto tiene una probabilidad del 60 % y un impacto económico de 500 euros si se materializa. En un análisis cuantitativo, ¿cuál es su nivel de riesgo, expresado en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "50",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 50 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      },
      {
        "texto": "300",
        "correcta": true,
        "explicacion": "Correcto. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      },
      {
        "texto": "500",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 500 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      },
      {
        "texto": "800",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 800 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      }
    ],
    "nota": "Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e09-q37",
    "enunciado": "Un equipo distribuido en diferentes husos horarios necesita que los implicados consulten el avance actualizado sin coincidir en una reunión. ¿Qué forma de comunicar el estado resulta apropiada?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.3, p. 70; FL-5.3.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un cuadro de mando en línea con métricas y contexto, complementado con informes según las necesidades de los implicados",
        "correcta": true,
        "explicacion": "Correcto. El syllabus contempla cuadros de mando y documentación en línea; la comunicación se adapta a la audiencia."
      },
      {
        "texto": "Únicamente una explicación verbal presencial al final del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. La reunión presencial no satisface la disponibilidad asíncrona descrita."
      },
      {
        "texto": "No comunicar el estado hasta que todas las pruebas terminen",
        "correcta": false,
        "explicacion": "Incorrecto. La comunicación durante la prueba apoya el control."
      },
      {
        "texto": "Entregar exclusivamente el código fuente sin información de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. El código no comunica por sí solo el estado de prueba."
      }
    ],
    "nota": "El syllabus contempla cuadros de mando y documentación en línea; la comunicación se adapta a la audiencia.",
    "objetivo": "FL-5.3.3"
  },
  {
    "id": "ctfl-e09-q38",
    "enunciado": "Se necesitan entornos de prueba escalables y desplegados de forma normalizada. ¿Qué herramientas se corresponden específicamente con esa necesidad?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo herramientas de comunicación.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan colaboración."
      },
      {
        "texto": "Máquinas virtuales y herramientas de contenerización.",
        "correcta": true,
        "explicacion": "Correcto. El catálogo las incluye como apoyo a escalabilidad y normalización de despliegue."
      },
      {
        "texto": "Sólo herramientas de gestión de defectos.",
        "correcta": false,
        "explicacion": "Incorrecto. Su finalidad principal es gestión."
      },
      {
        "texto": "Sólo comprobadores ortográficos.",
        "correcta": false,
        "explicacion": "Incorrecto. Son ejemplos de análisis estático."
      }
    ],
    "nota": "El catálogo las incluye como apoyo a escalabilidad y normalización de despliegue.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e09-q39",
    "enunciado": "¿Qué situación representa un riesgo de selección de una herramienta de automatización?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No es compatible con la plataforma o no cumple requisitos regulatorios.",
        "correcta": true,
        "explicacion": "Correcto. Ambos son riesgos explícitos."
      },
      {
        "texto": "Reducir tiempos y acelerar retroalimentación.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Facilitar comparación repetida de resultados.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Obtener medidas de cobertura más objetivas.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      }
    ],
    "nota": "Ambos son riesgos explícitos.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e09-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos riesgos deben considerarse al adoptar una herramienta de automatización?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "seleccionar": 2,
    "opciones": [
      {
        "texto": "Reducir tiempos de ejecución para obtener retroalimentación antes.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Estimar de forma imprecisa tiempo y coste de introducción y mantenimiento.",
        "correcta": true,
        "explicacion": "Correcto. Es riesgo explícito."
      },
      {
        "texto": "Seleccionar herramienta que no cumpla estándares o requisitos regulatorios.",
        "correcta": true,
        "explicacion": "Correcto. Es riesgo explícito."
      },
      {
        "texto": "Comparar repetidamente resultados reales y esperados de forma automatizada.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Obtener datos agregados para informes.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      }
    ],
    "nota": "Es riesgo explícito. Es riesgo explícito.",
    "objetivo": "FL-6.2.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
