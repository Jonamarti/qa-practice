/* Banco migrado del examen de práctica 6. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e06-q01",
    "enunciado": "¿Cuál de las siguientes es una razón correcta para probar el software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Probar todas las combinaciones posibles siempre",
        "correcta": false,
        "explicacion": "No. La prueba exhaustiva es imposible en la práctica; se prioriza por riesgo."
      },
      {
        "texto": "Sustituir el aseguramiento de la calidad",
        "correcta": false,
        "explicacion": "No. La prueba complementa al QA centrado en procesos; no lo reemplaza."
      },
      {
        "texto": "Encontrar fallos antes de la entrega",
        "correcta": true,
        "explicacion": "Correcto. Provocar fallos y encontrar defectos, evaluar la calidad y reducir riesgos son objetivos de prueba."
      },
      {
        "texto": "Eliminar la necesidad de escribir código",
        "correcta": false,
        "explicacion": "No. La prueba no sustituye al desarrollo del código."
      }
    ],
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e06-q02",
    "enunciado": "Tras observar un fallo en una prueba dinámica se reproduce, diagnostica y corrige su causa. ¿Qué actividad posterior comprueba específicamente que esa corrección resolvió el problema original?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.2, p. 17; FL-1.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de confirmación",
        "correcta": true,
        "explicacion": "Correcto. La confirmación comprueba si la corrección solucionó el problema; una regresión puede comprobar efectos en otras partes."
      },
      {
        "texto": "Corrección de la causa como parte de la depuración",
        "correcta": false,
        "explicacion": "Incorrecto. La corrección ya se realizó; confirmarla es una actividad de prueba distinta."
      },
      {
        "texto": "Planificación del presupuesto",
        "correcta": false,
        "explicacion": "Incorrecto. No comprueba la resolución del fallo."
      },
      {
        "texto": "Análisis estático como requisito obligatorio",
        "correcta": false,
        "explicacion": "Incorrecto. La confirmación no exige necesariamente esa técnica."
      }
    ],
    "nota": "La confirmación comprueba si la corrección solucionó el problema; una regresión puede comprobar efectos en otras partes.",
    "objetivo": "FL-1.1.2"
  },
  {
    "id": "ctfl-e06-q03",
    "enunciado": "Una revisión temprana detecta un defecto en un requisito antes de que se derive de él el diseño y el código. ¿Por qué encaja con el principio de prueba temprana?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Porque evita toda necesidad de probar el código",
        "correcta": false,
        "explicacion": "Incorrecto. Siguen siendo necesarias pruebas posteriores."
      },
      {
        "texto": "Porque garantiza que el requisito restante sea perfecto",
        "correcta": false,
        "explicacion": "Incorrecto. No demuestra ausencia de defectos."
      },
      {
        "texto": "Porque eliminar el defecto temprano puede evitar que se propague a productos derivados y reducir costes de calidad",
        "correcta": true,
        "explicacion": "Correcto. Detectar y eliminar defectos pronto reduce el retrabajo y los fallos posteriores."
      },
      {
        "texto": "Porque sólo la prueba estática puede realizarse tempranamente",
        "correcta": false,
        "explicacion": "Incorrecto. Tanto pruebas estáticas como dinámicas deben iniciarse lo antes posible cuando sea viable."
      }
    ],
    "nota": "Detectar y eliminar defectos pronto reduce el retrabajo y los fallos posteriores.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e06-q04",
    "enunciado": "El sistema cumple todos los requisitos funcionales y no tiene defectos conocidos, pero el usuario final lo rechaza por inutilizable. ¿Qué principio de prueba describe esta situación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las pruebas se desgastan",
        "correcta": false,
        "explicacion": "No. Esa paradoja habla de pruebas repetidas que pierden eficacia."
      },
      {
        "texto": "Falacia de la ausencia de defectos",
        "correcta": true,
        "explicacion": "Correcto. La falacia de la ausencia de defectos advierte que verificar lo especificado no garantiza satisfacer las necesidades y expectativas; también debe validarse."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. La agrupación trata de la concentración de defectos, no de la utilidad del sistema."
      },
      {
        "texto": "La prueba exhaustiva es imposible",
        "correcta": false,
        "explicacion": "No. Aquí el problema no es la cantidad de pruebas, sino la adecuación al usuario."
      }
    ],
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e06-q05",
    "enunciado": "¿Qué función cumplen los resultados de la prueba respecto a la gestión del riesgo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.1, p. 18; FL-1.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar la necesidad de supervisión del proyecto",
        "correcta": false,
        "explicacion": "No. La prueba no sustituye a la gestión del proyecto."
      },
      {
        "texto": "Ser irrelevante para las decisiones de liberación",
        "correcta": false,
        "explicacion": "No. Los resultados de la prueba son clave para decidir si liberar."
      },
      {
        "texto": "Permitir decisiones informadas sobre el riesgo residual",
        "correcta": true,
        "explicacion": "Correcto. Los resultados de prueba ayudan a evaluar la calidad del objeto y apoyar decisiones informadas sobre el riesgo y la entrega."
      },
      {
        "texto": "Garantizar la ausencia total de riesgos",
        "correcta": false,
        "explicacion": "No. Los resultados aportan información para valorar y reducir riesgo residual, no garantizan la ausencia de riesgos."
      }
    ],
    "objetivo": "FL-1.2.1"
  },
  {
    "id": "ctfl-e06-q06",
    "enunciado": "¿Para qué se utilizan los resultados de prueba dentro del aseguramiento de la calidad?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.2, p. 18; FL-1.2.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para eliminar toda responsabilidad sobre el producto",
        "correcta": false,
        "explicacion": "Incorrecto. Todos comparten responsabilidad por la calidad."
      },
      {
        "texto": "Para aportar retroalimentación sobre el rendimiento de los procesos de desarrollo y prueba",
        "correcta": true,
        "explicacion": "Correcto. En AC los resultados sirven como información para mejorar procesos; en CC ayudan a corregir defectos."
      },
      {
        "texto": "Para sustituir cualquier mejora de proceso",
        "correcta": false,
        "explicacion": "Incorrecto. Son una fuente de información para mejorar procesos."
      },
      {
        "texto": "Exclusivamente para corregir código, sin evaluar procesos",
        "correcta": false,
        "explicacion": "Incorrecto. Corregir defectos es el uso de CC; AC se orienta a procesos."
      }
    ],
    "nota": "En AC los resultados sirven como información para mejorar procesos; en CC ayudan a corregir defectos.",
    "objetivo": "FL-1.2.2"
  },
  {
    "id": "ctfl-e06-q07",
    "enunciado": "¿Cuál de estas situaciones representa el grado de independencia más alto de los enumerados por el syllabus, sin que ello garantice mejores resultados en todos los contextos?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El propio autor prueba su trabajo",
        "correcta": false,
        "explicacion": "Incorrecto. No existe independencia respecto al autor."
      },
      {
        "texto": "Un compañero del mismo equipo prueba el producto",
        "correcta": false,
        "explicacion": "Incorrecto. Existe cierta independencia."
      },
      {
        "texto": "Una persona ajena al equipo del autor, pero de la misma organización, prueba el producto",
        "correcta": false,
        "explicacion": "Incorrecto. Es un grado alto, pero dentro de la organización."
      },
      {
        "texto": "Una persona probadora ajena a la organización prueba el producto",
        "correcta": true,
        "explicacion": "Correcto. El syllabus lo denomina independencia muy alta. La independencia no sustituye la familiaridad."
      }
    ],
    "nota": "El syllabus lo denomina independencia muy alta. La independencia no sustituye la familiaridad.",
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e06-q08",
    "enunciado": "¿Qué caracteriza el desarrollo guiado por comportamiento (DGC/BDD) según el syllabus?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.3, p. 30; FL-2.1.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Escribir únicamente informes de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Los informes de defectos no definen DGC."
      },
      {
        "texto": "Medir exclusivamente cobertura de sentencias",
        "correcta": false,
        "explicacion": "Incorrecto. DGC se centra en comportamiento comprensible para los implicados."
      },
      {
        "texto": "Documentar la arquitectura sin ejemplos de comportamiento",
        "correcta": false,
        "explicacion": "Incorrecto. No se limita a diseño arquitectónico."
      },
      {
        "texto": "Expresar el comportamiento deseado con casos en lenguaje natural comprensible, normalmente Dado/Cuando/Entonces, y traducirlos a pruebas ejecutables",
        "correcta": true,
        "explicacion": "Correcto. Los ejemplos de comportamiento se traducen automáticamente en pruebas ejecutables."
      }
    ],
    "nota": "Los ejemplos de comportamiento se traducen automáticamente en pruebas ejecutables.",
    "objetivo": "FL-2.1.3"
  },
  {
    "id": "ctfl-e06-q09",
    "enunciado": "¿En qué nivel se comprueban principalmente interfaces e interacciones de componentes que se combinan dentro de un sistema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario y el negocio."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. Componente se centra en probar elementos de forma aislada."
      },
      {
        "texto": "Prueba de integración de componentes",
        "correcta": true,
        "explicacion": "Correcto. La integración de componentes comprueba las interacciones e interfaces entre componentes unidos."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La de sistema prueba el sistema completo como un todo."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e06-q10",
    "enunciado": "¿Qué nivel de prueba evalúa la aplicación completa, verificando atributos como rendimiento, fiabilidad y seguridad del sistema como un todo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La de componente se limita a un módulo aislado."
      },
      {
        "texto": "Prueba de integración de componentes",
        "correcta": false,
        "explicacion": "No. Se centra en las interfaces entre módulos, no en el todo."
      },
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": false,
        "explicacion": "No. La integración de sistemas se centra en interfaces con otros sistemas o servicios externos."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": true,
        "explicacion": "Correcto. La prueba de sistema contrasta el sistema completo con los requisitos funcionales y no funcionales acordados."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e06-q11",
    "enunciado": "En una retrospectiva se observa que las pruebas no funcionales empezaron tarde y que la colaboración entre desarrollo y prueba fue útil. ¿Qué resultado se ajusta al propósito de la reunión?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.6, p. 32; FL-2.1.6 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Registrar la mejora propuesta para adelantar las pruebas y conservar las prácticas de colaboración que funcionaron",
        "correcta": true,
        "explicacion": "Correcto. Se analizan éxitos que conservar, problemas y cómo incorporar mejoras, con seguimiento."
      },
      {
        "texto": "Eliminar toda práctica previa sin analizarla",
        "correcta": false,
        "explicacion": "Incorrecto. Las prácticas exitosas deben conservarse cuando aporten valor."
      },
      {
        "texto": "Registrar exclusivamente culpables individuales",
        "correcta": false,
        "explicacion": "Incorrecto. La reunión busca mejorar el proceso y aprender conjuntamente."
      },
      {
        "texto": "Convertir la retrospectiva en una prueba de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Una retrospectiva no es un nivel de prueba."
      }
    ],
    "nota": "Se analizan éxitos que conservar, problemas y cómo incorporar mejoras, con seguimiento.",
    "objetivo": "FL-2.1.6"
  },
  {
    "id": "ctfl-e06-q12",
    "enunciado": "Un proyecto ágil recibe cambios frecuentes de requisitos. ¿Qué adaptación del proceso de prueba concuerda con el syllabus?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.1, p. 29; FL-2.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar toda documentación y toda prueba manual",
        "correcta": false,
        "explicacion": "Incorrecto. Se favorece documentación ligera, no ausencia obligatoria; siguen existiendo pruebas manuales."
      },
      {
        "texto": "Mantener documentación ligera, facilitar regresiones con automatización y obtener retroalimentación rápida",
        "correcta": true,
        "explicacion": "Correcto. El contexto ágil favorece regresión, automatización y técnicas basadas en experiencia para muchas pruebas manuales."
      },
      {
        "texto": "Aplazar sistemáticamente las pruebas hasta el fin del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. Los incrementos frecuentes requieren retroalimentación rápida."
      },
      {
        "texto": "No ajustar la prueba cuando cambian los requisitos",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba debe adaptarse al ciclo de vida y cambios."
      }
    ],
    "nota": "El contexto ágil favorece regresión, automatización y técnicas basadas en experiencia para muchas pruebas manuales.",
    "objetivo": "FL-2.1.1"
  },
  {
    "id": "ctfl-e06-q13",
    "enunciado": "Una función de búsqueda devuelve los resultados correctos, pero tarda mucho más que el límite especificado. ¿Qué dos aspectos de prueba se distinguen en este caso?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ambos son exclusivamente pruebas funcionales",
        "correcta": false,
        "explicacion": "Incorrecto. La restricción de tiempo es una característica no funcional."
      },
      {
        "texto": "El tiempo de respuesta determina por sí solo el nivel de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. El nivel depende del objeto y objetivo, no del tiempo."
      },
      {
        "texto": "La corrección de resultados es funcional; el cumplimiento del tiempo es no funcional",
        "correcta": true,
        "explicacion": "Correcto. Una misma función puede comprobarse funcionalmente y bajo una restricción no funcional."
      },
      {
        "texto": "La prueba no funcional sólo puede comprobar fiabilidad",
        "correcta": false,
        "explicacion": "Incorrecto. El catálogo incluye eficiencia de desempeño, usabilidad, seguridad y otras características."
      }
    ],
    "nota": "Una misma función puede comprobarse funcionalmente y bajo una restricción no funcional.",
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e06-q14",
    "enunciado": "¿Qué condición distingue productos adecuados para revisión de productos adecuados para análisis estático con herramientas?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.1, p. 38; FL-3.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para revisión deben poder leerse y comprenderse; para análisis estático necesitan estructura comprobable.",
        "correcta": true,
        "explicacion": "Correcto. Ejemplos son modelos, código o texto con sintaxis formal."
      },
      {
        "texto": "Ambos requieren código ejecutable.",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba estática no necesita ejecución."
      },
      {
        "texto": "Sólo se pueden revisar productos que una herramienta pueda analizar.",
        "correcta": false,
        "explicacion": "Incorrecto. La revisión puede ser manual."
      },
      {
        "texto": "Un producto ilegible y cuyo análisis está prohibido siempre es adecuado.",
        "correcta": false,
        "explicacion": "Incorrecto. Es una excepción indicada en el syllabus."
      }
    ],
    "nota": "Ejemplos son modelos, código o texto con sintaxis formal.",
    "objetivo": "FL-3.1.1"
  },
  {
    "id": "ctfl-e06-q15",
    "enunciado": "Se necesita una persona que medie durante una reunión y gestione el tiempo. ¿Qué rol tiene esa responsabilidad?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Líder de la revisión.",
        "correcta": false,
        "explicacion": "Incorrecto. Organiza quién, cuándo y dónde."
      },
      {
        "texto": "Gestor.",
        "correcta": false,
        "explicacion": "Incorrecto. Aporta recursos y decide qué revisar."
      },
      {
        "texto": "Autor.",
        "correcta": false,
        "explicacion": "Incorrecto. Crea y corrige el producto."
      },
      {
        "texto": "Moderador.",
        "correcta": true,
        "explicacion": "Correcto. Asegura funcionamiento eficaz y entorno seguro."
      }
    ],
    "nota": "Asegura funcionamiento eficaz y entorno seguro.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e06-q16",
    "enunciado": "¿Cuál es una diferencia entre revisión técnica e inspección?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La inspección busca evaluar a las personas.",
        "correcta": false,
        "explicacion": "Incorrecto. No es objetivo de las revisiones."
      },
      {
        "texto": "Sólo la revisión técnica detecta anomalías.",
        "correcta": false,
        "explicacion": "Incorrecto. Ambas pueden detectarlas."
      },
      {
        "texto": "La técnica busca consenso y decisiones técnicas con revisores cualificados y moderador; la inspección sigue el proceso completo y recoge métricas.",
        "correcta": true,
        "explicacion": "Correcto. La inspección es la modalidad más formal."
      },
      {
        "texto": "La técnica se realiza siempre sin especialistas.",
        "correcta": false,
        "explicacion": "Incorrecto. Los revisores técnicamente cualificados la caracterizan."
      }
    ],
    "nota": "La inspección es la modalidad más formal.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e06-q17",
    "enunciado": "Negocio, desarrollo y prueba examinan juntos criterios de aceptación ambiguos antes de programar. ¿Qué valor aporta esa actividad estática?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.2, pp. 38–39; FL-3.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No aporta valor hasta ejecutar software.",
        "correcta": false,
        "explicacion": "Incorrecto. Puede aplicarse tempranamente."
      },
      {
        "texto": "Mejora comprensión compartida, comunicación y calidad antes de implementar.",
        "correcta": true,
        "explicacion": "Correcto. La estática apoya también validación de necesidades."
      },
      {
        "texto": "Sólo verifica sintaxis del código ejecutable.",
        "correcta": false,
        "explicacion": "Incorrecto. Se examinan historias y criterios aún no implementados."
      },
      {
        "texto": "Impide cambios posteriores de requisitos.",
        "correcta": false,
        "explicacion": "Incorrecto. Puede aclarar necesidades, no impedir cambios."
      }
    ],
    "nota": "La estática apoya también validación de necesidades.",
    "objetivo": "FL-3.1.2"
  },
  {
    "id": "ctfl-e06-q18",
    "enunciado": "¿Cuál es un defecto típico que puede detectarse más fácilmente por prueba estática, incluso sin poder alcanzar el código mediante ejecución?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.3, pp. 39–40; FL-3.1.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Código inalcanzable.",
        "correcta": true,
        "explicacion": "Correcto. La estática permite encontrar defectos en caminos difícilmente alcanzables."
      },
      {
        "texto": "Tiempo de respuesta real excesivo de una petición.",
        "correcta": false,
        "explicacion": "Incorrecto. Se mide durante ejecución."
      },
      {
        "texto": "Consumo real de recursos excesivo bajo carga concreta.",
        "correcta": false,
        "explicacion": "Incorrecto. Depende de la ejecución."
      },
      {
        "texto": "Latencia observada superior al límite en un flujo real de red.",
        "correcta": false,
        "explicacion": "Incorrecto. Es una medición de ejecución."
      }
    ],
    "nota": "La estática permite encontrar defectos en caminos difícilmente alcanzables.",
    "objetivo": "FL-3.1.3"
  },
  {
    "id": "ctfl-e06-q19",
    "enunciado": "Se modifica la estructura interna de una aplicación sin cambiar sus requisitos de comportamiento. ¿Qué afirmación describe las técnicas de caja negra?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Todos sus casos quedan automáticamente invalidados",
        "correcta": false,
        "explicacion": "Incorrecto. El cambio de implementación no invalida por sí solo pruebas de comportamiento."
      },
      {
        "texto": "Los casos derivados del comportamiento requerido pueden seguir siendo útiles",
        "correcta": true,
        "explicacion": "Correcto. Los casos de caja negra son independientes de cómo se implemente el comportamiento especificado."
      },
      {
        "texto": "Sólo pueden diseñarse después de conocer la nueva estructura interna",
        "correcta": false,
        "explicacion": "Incorrecto. Esa dependencia caracteriza a caja blanca."
      },
      {
        "texto": "Su base de prueba es siempre el grafo de flujo de control",
        "correcta": false,
        "explicacion": "Incorrecto. El grafo de flujo de control es una base estructural."
      }
    ],
    "nota": "Los casos de caja negra son independientes de cómo se implemente el comportamiento especificado.",
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e06-q20",
    "enunciado": "Un campo de puntos de fidelidad recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 100, válido de 100 a 500 inclusive y mayor que 500. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 99, 300, 501; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "100, 500",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "99, 300, 501",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 99, 300 y 501, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "99, 100, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "99, 300",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e06-q21",
    "enunciado": "Un campo de puntos de fidelidad recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 100, válido de 100 a 500 inclusive y mayor que 500. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 99, 100, 500, 501; todos los valores frontera.",
    "opciones": [
      {
        "texto": "99, 300, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 100, 500."
      },
      {
        "texto": "99, 100, 300, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 300 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "99, 100, 500, 501",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 99, 100, 500, 501. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "100, 101, 499, 500",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 99, 501."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e06-q22",
    "enunciado": "Un campo de puntos de fidelidad recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 100, válido de 100 a 500 inclusive y mayor que 500. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 98, 99, 100, 101, 499, 500, 501, 502; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "99, 100, 101, 499, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 98, 502."
      },
      {
        "texto": "99, 100, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 98, 101, 499, 502."
      },
      {
        "texto": "100, 101, 499, 500",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 98, 99, 501, 502."
      },
      {
        "texto": "98, 99, 100, 101, 499, 500, 501, 502",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 99, 100, 500, 501. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 98, 99, 100, 101, 499, 500, 501, 502."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e06-q23",
    "enunciado": "Un hotel evalúa el acceso a sus instalaciones. Condiciones (en este orden): reserva, huésped VIP. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV → acceso VIP; R2: VF → acceso normal; R3: FV → verificar reserva; R4: FF → denegar. Las combinaciones no representadas son inviables. Para el vector FV, ¿cuál es la acción esperada del caso de prueba?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. ",
    "opciones": [
      {
        "texto": "denegar",
        "correcta": false,
        "explicacion": "Incorrecto. FV satisface R3, cuya acción es «verificar reserva»."
      },
      {
        "texto": "acceso VIP",
        "correcta": false,
        "explicacion": "Incorrecto. FV satisface R3, cuya acción es «verificar reserva»."
      },
      {
        "texto": "acceso normal",
        "correcta": false,
        "explicacion": "Incorrecto. FV satisface R3, cuya acción es «verificar reserva»."
      },
      {
        "texto": "verificar reserva",
        "correcta": true,
        "explicacion": "Correcto. FV satisface R3, cuya acción es «verificar reserva»."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e06-q24",
    "enunciado": "Cuenta de streaming. Estados: Activa, Pausada y Cancelada; eventos: pausar, reanudar y cancelar. Cada caso empieza en Activa. Transiciones válidas: Activa — pausar → Pausada; Pausada — reanudar → Activa; Activa — cancelar → Cancelada; Pausada — cancelar → Cancelada. Las demás combinaciones de estado y evento son inválidas. Se ejecutan cinco casos independientes: A) pausar, reanudar, cancelar; B) pausar, cancelar; C) intentar reanudar; D) cancelar, intentar pausar; E) repetir C. En C, D y E se observa el rechazo esperado y termina el caso. ¿Qué cobertura de transiciones válidas y de todas las transiciones alcanza el conjunto, respectivamente?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3). Contrastado con CTFL v4.0.1, §4.2.4, pp. 41–42.",
    "origen": "autorada",
    "nota": "La cobertura de todas las transiciones incluye los intentos inválidos únicos además de las válidas.",
    "opciones": [
      {
        "texto": "4/4 válidas; 4/9 en total",
        "correcta": false,
        "explicacion": "No. Sí se cubren las cuatro válidas, pero también se intentan dos combinaciones inválidas distintas que cuentan para la segunda cobertura."
      },
      {
        "texto": "4/4 válidas; 7/9 en total",
        "correcta": false,
        "explicacion": "No. Repetir reanudar desde Activa en E no cubre una combinación adicional: ya se intentó en C."
      },
      {
        "texto": "3/4 válidas; 6/9 en total",
        "correcta": false,
        "explicacion": "No. Cancelar desde Pausada en B cubre una transición válida distinta de cancelar desde Activa en A y D; con ambas quedan cubiertas las cuatro válidas."
      },
      {
        "texto": "4/4 válidas; 6/9 en total",
        "correcta": true,
        "explicacion": "Correcto. Se recorren las cuatro transiciones válidas y se intentan dos inválidas distintas: reanudar desde Activa y pausar desde Cancelada. El total de la tabla son nueve combinaciones (tres estados por tres eventos)."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e06-q25",
    "enunciado": "Una sentencia calcula a / b. Una prueba la ejecuta con b = 2. ¿Qué demuestra esa ejecución respecto a la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que la sentencia fue practicada, no que sea correcta para todo b",
        "correcta": true,
        "explicacion": "Correcto. La sentencia cuenta como practicada; la cobertura no demuestra ausencia de defectos dependientes de datos."
      },
      {
        "texto": "Que se han cubierto todos los valores de b",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo se ha usado un valor de b."
      },
      {
        "texto": "Que el programa no tiene defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Ejecutar una sentencia no garantiza detectar todos sus defectos."
      },
      {
        "texto": "Que se ha practicado una división por cero",
        "correcta": false,
        "explicacion": "Incorrecto. El denominador es 2, no 0."
      }
    ],
    "nota": "La sentencia cuenta como practicada; la cobertura no demuestra ausencia de defectos dependientes de datos.",
    "objetivo": "FL-4.3.1"
  },
  {
    "id": "ctfl-e06-q26",
    "enunciado": "Un grafo contiene transferencias incondicionales además de las salidas de decisiones. ¿Cuáles son los elementos de cobertura de rama?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo las salidas verdaderas",
        "correcta": false,
        "explicacion": "Incorrecto. Se omiten otras ramas."
      },
      {
        "texto": "Todas las transferencias de control del grafo, condicionales e incondicionales",
        "correcta": true,
        "explicacion": "Correcto. CTFL define rama como transferencia entre nodos del grafo de flujo de control."
      },
      {
        "texto": "Sólo las salidas falsas",
        "correcta": false,
        "explicacion": "Incorrecto. Se omiten otras ramas."
      },
      {
        "texto": "Sólo las sentencias de asignación",
        "correcta": false,
        "explicacion": "Incorrecto. Las asignaciones son sentencias, no la definición de rama."
      }
    ],
    "nota": "CTFL define rama como transferencia entre nodos del grafo de flujo de control.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e06-q27",
    "enunciado": "¿Qué situación hace particularmente útil la prueba exploratoria según el syllabus?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Disponer siempre de guiones completos y prohibir modificarlos",
        "correcta": false,
        "explicacion": "Incorrecto. La exploración no exige guiones detallados previamente."
      },
      {
        "texto": "Necesitar probar únicamente una única sentencia",
        "correcta": false,
        "explicacion": "Incorrecto. No se restringe a un elemento estructural."
      },
      {
        "texto": "Especificaciones escasas o inadecuadas y presión importante de tiempo",
        "correcta": true,
        "explicacion": "Correcto. Permite aprender sobre el objeto de prueba mientras se diseñan, ejecutan y evalúan pruebas."
      },
      {
        "texto": "Tener que demostrar exhaustividad de todos los caminos",
        "correcta": false,
        "explicacion": "Incorrecto. No garantiza exhaustividad."
      }
    ],
    "nota": "Permite aprender sobre el objeto de prueba mientras se diseñan, ejecutan y evalúan pruebas.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e06-q28",
    "enunciado": "El conocimiento de defectos típicos de las aplicaciones web (campos vacíos, entradas malformadas, inyección) se usa para dirigir casos a esas zonas. ¿Qué técnica de prueba es?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.1, p. 53; FL-4.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis del valor frontera",
        "correcta": false,
        "explicacion": "No. Se centra en límites de particiones, no en defectos típicos aprendidos."
      },
      {
        "texto": "Predicción de errores",
        "correcta": true,
        "explicacion": "Correcto. La predicción de errores aprovecha la experiencia sobre defectos típicos para enfocar las pruebas en las áreas de mayor probabilidad."
      },
      {
        "texto": "Cobertura de rama",
        "correcta": false,
        "explicacion": "No. Es estructural y deriva del código."
      },
      {
        "texto": "Tabla de decisión",
        "correcta": false,
        "explicacion": "No. Se basa en la lógica de negocio especificada."
      }
    ],
    "objetivo": "FL-4.4.1"
  },
  {
    "id": "ctfl-e06-q29",
    "enunciado": "¿Qué describe una limitación de las listas de comprobación de alto nivel?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.3, p. 54; FL-4.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pueden aportar mayor cobertura por la variabilidad de las pruebas, pero reducir la repetibilidad",
        "correcta": true,
        "explicacion": "Correcto. Con condiciones de alto nivel los probadores pueden desarrollar pruebas distintas."
      },
      {
        "texto": "Sólo permiten pruebas funcionales",
        "correcta": false,
        "explicacion": "Incorrecto. También pueden apoyar pruebas no funcionales."
      },
      {
        "texto": "Garantizan que dos probadores siempre ejecuten exactamente los mismos pasos",
        "correcta": false,
        "explicacion": "Incorrecto. La variabilidad puede reducir la repetibilidad."
      },
      {
        "texto": "No pueden construirse a partir de defectos conocidos",
        "correcta": false,
        "explicacion": "Incorrecto. La experiencia y el análisis de defectos son fuentes apropiadas."
      }
    ],
    "nota": "Con condiciones de alto nivel los probadores pueden desarrollar pruebas distintas.",
    "objetivo": "FL-4.4.3"
  },
  {
    "id": "ctfl-e06-q30",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como usuario quiero obtener una factura en el idioma seleccionado. Criterios de aceptación: C1: factura emitida e idioma ES → factura en español; C2: factura emitida e idioma EN → factura en inglés; C3: pedido sin factura emitida → informar que la factura no está disponible. La suite contiene casos correctos para C1, C2. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "factura emitida e idioma EN → factura en inglés",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      },
      {
        "texto": "pedido sin factura emitida → generar una factura sin emisión",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C3: informar que la factura no está disponible."
      },
      {
        "texto": "pedido sin factura emitida → informar que la factura no está disponible",
        "correcta": true,
        "explicacion": "Correcto. Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "factura emitida e idioma ES → factura en español",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      }
    ],
    "nota": "Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e06-q31",
    "enunciado": "En el formato habitual de historia de usuario, ¿qué aspectos del valor de negocio se describen?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Quién (rol), qué (función) y para qué (beneficio)",
        "correcta": true,
        "explicacion": "Correcto. El formato habitual identifica rol, objetivo y valor de negocio resultante; suele ir seguido de criterios de aceptación."
      },
      {
        "texto": "Cada línea de código a implementar",
        "correcta": false,
        "explicacion": "No. La historia describe el valor de negocio, no la implementación."
      },
      {
        "texto": "El esquema físico de la base de datos",
        "correcta": false,
        "explicacion": "No. Es un detalle de diseño técnico, no propio de la historia."
      },
      {
        "texto": "La estrategia de despliegue en producción",
        "correcta": false,
        "explicacion": "No. La historia describe funcionalidad, no infraestructura de despliegue."
      }
    ],
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e06-q32",
    "enunciado": "¿Qué significa la T de INVEST en el contexto de historias de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Temporal",
        "correcta": false,
        "explicacion": "Incorrecto. No forma parte de INVEST."
      },
      {
        "texto": "Transaccional",
        "correcta": false,
        "explicacion": "Incorrecto. No forma parte de INVEST."
      },
      {
        "texto": "Testable: comprobable, que puede probarse",
        "correcta": true,
        "explicacion": "Correcto. La historia debe poder comprobarse; no significa «probable»."
      },
      {
        "texto": "Técnica",
        "correcta": false,
        "explicacion": "Incorrecto. El criterio se refiere a capacidad de prueba, no a detalles técnicos."
      }
    ],
    "nota": "La historia debe poder comprobarse; no significa «probable».",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e06-q33",
    "enunciado": "¿Qué se entiende por criterios de aceptación de una historia de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.2, p. 56; FL-4.5.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Los nombres de las herramientas de integración continua",
        "correcta": false,
        "explicacion": "Incorrecto. Las herramientas no definen por sí mismas la aceptación."
      },
      {
        "texto": "El número de horas que se ha estimado para desarrollarla",
        "correcta": false,
        "explicacion": "Incorrecto. Una estimación no establece las condiciones de aceptación."
      },
      {
        "texto": "Las condiciones que debe cumplir su implementación para que los implicados la acepten",
        "correcta": true,
        "explicacion": "Correcto. Pueden servir como condiciones de prueba y base de pruebas de aceptación."
      },
      {
        "texto": "La identidad de la persona que programará cada función",
        "correcta": false,
        "explicacion": "Incorrecto. La asignación de una persona no define el comportamiento aceptado."
      }
    ],
    "nota": "Pueden servir como condiciones de prueba y base de pruebas de aceptación.",
    "objetivo": "FL-4.5.2"
  },
  {
    "id": "ctfl-e06-q34",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como persona usuaria quiero acceder al formulario de contacto con controles comprensibles. Criterios de aceptación: C1: uso mediante teclado desde el inicio del formulario → foco alcanza todos los campos y el botón de envío; C2: mensaje con campos obligatorios completos → confirmar envío; C3: envío con campo obligatorio vacío → identificar el campo sin enviar mensaje. La suite contiene casos correctos para C2, C3. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "envío con campo obligatorio vacío → identificar el campo sin enviar mensaje",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C3, ya cubierto."
      },
      {
        "texto": "mensaje con campos obligatorios completos → confirmar envío",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      },
      {
        "texto": "uso mediante teclado desde el inicio del formulario → foco sólo alcanza el primer campo",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C1: foco alcanza todos los campos y el botón de envío."
      },
      {
        "texto": "uso mediante teclado desde el inicio del formulario → foco alcanza todos los campos y el botón de envío",
        "correcta": true,
        "explicacion": "Correcto. Cubre C1, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      }
    ],
    "nota": "Cubre C1, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e06-q35",
    "enunciado": "¿Cuál de las siguientes es una amenaza al PRODUCTO (riesgo de producto)?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-amenaza-al-producto-riesgo-de-",
    "opciones": [
      {
        "texto": "La aplicación no tolera los picos de carga previstos",
        "correcta": true,
        "explicacion": "Correcto. La incapacidad de soportar la carga esperada amenaza la calidad del propio sistema: es un riesgo de producto."
      },
      {
        "texto": "El cronograma del proyecto se retrasa",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      },
      {
        "texto": "Falta presupuesto para las herramientas",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (recursos)."
      },
      {
        "texto": "El equipo carece de experiencia en la tecnología",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e06-q36",
    "enunciado": "Los datos de proyectos comparables indican una proporción de esfuerzo de desarrollo a prueba de 4:3. En el nuevo proyecto se estiman 240 horas-persona de desarrollo. Aplicando la estimación basada en proporciones, ¿cuántas horas-persona de prueba se estiman?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona.",
    "opciones": [
      {
        "texto": "60",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 60 no corresponde al procedimiento indicado. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      },
      {
        "texto": "80",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 80 no corresponde al procedimiento indicado. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      },
      {
        "texto": "180",
        "correcta": true,
        "explicacion": "Correcto. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      },
      {
        "texto": "320",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 320 no corresponde al procedimiento indicado. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e06-q37",
    "enunciado": "Se aplica priorización basada en cobertura adicional (mayor número de requisitos aún no cubiertos primero). Casos: A: cubre {1, 2, 3, 4}, sin dependencias; B: cubre {2, 3, 4, 5}, sin dependencias; C: cubre {5, 6}, sin dependencias; D: cubre {1, 7}, sin dependencias. Casos ya ejecutados: A. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "C tiene 2 requisitos adicionales; el máximo entre los casos disponibles es 2 (C).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A ya se ejecutó y no está pendiente."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 2 (C)."
      },
      {
        "texto": "C",
        "correcta": true,
        "explicacion": "Correcto. C tiene 2 requisitos adicionales; el máximo entre los casos disponibles es 2 (C)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 2 (C)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e06-q38",
    "enunciado": "Un equipo automatiza pruebas de rendimiento para medir el producto frente a objetivos técnicos de respuesta. ¿Qué cuadrante del modelo del syllabus describe mejor estas pruebas?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.7, pp. 63–64; FL-5.1.7 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Q2: negocio, apoya al equipo",
        "correcta": false,
        "explicacion": "Incorrecto. Q2 guía el desarrollo con criterios y ejemplos de negocio."
      },
      {
        "texto": "Q1: tecnología, apoya al equipo",
        "correcta": false,
        "explicacion": "Incorrecto. Q1 se centra en componentes e integración de componentes."
      },
      {
        "texto": "Q4: tecnología, critica al producto",
        "correcta": true,
        "explicacion": "Correcto. Q4 incluye pruebas no funcionales excepto usabilidad, orientadas a tecnología y evaluación del producto."
      },
      {
        "texto": "Q3: negocio, critica al producto",
        "correcta": false,
        "explicacion": "Incorrecto. Q3 incluye usabilidad, exploración y aceptación de usuario."
      }
    ],
    "nota": "Q4 incluye pruebas no funcionales excepto usabilidad, orientadas a tecnología y evaluación del producto.",
    "objetivo": "FL-5.1.7"
  },
  {
    "id": "ctfl-e06-q39",
    "enunciado": "¿Qué informe se genera durante la ejecución para comunicar el progreso real frente al plan?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El informe de progreso de la prueba",
        "correcta": true,
        "explicacion": "Correcto. El informe de progreso se elabora periódicamente y compara lo ejecutado con lo planificado, apoyado en métricas."
      },
      {
        "texto": "La estimación de tres puntos",
        "correcta": false,
        "explicacion": "No. Es una técnica de estimación previa, no un informe de progreso."
      },
      {
        "texto": "El informe de compleción",
        "correcta": false,
        "explicacion": "No. Ese informe se elabora al término del proceso, no durante."
      },
      {
        "texto": "El charter de la sesión exploratoria",
        "correcta": false,
        "explicacion": "No. El charter planifica la misión de una sesión, no reporta el progreso del plan."
      }
    ],
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e06-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Cuáles son dos beneficios potenciales de automatizar la prueba?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "Es un beneficio explícito. Es otro beneficio explícito.",
    "opciones": [
      {
        "texto": "Liberar tiempo para diseñar pruebas nuevas y profundas.",
        "correcta": true,
        "explicacion": "Correcto. Es otro beneficio explícito."
      },
      {
        "texto": "Garantizar que no habrá defectos.",
        "correcta": false,
        "explicacion": "Incorrecto. No es garantía de la prueba."
      },
      {
        "texto": "Eliminar mantenimiento de guiones.",
        "correcta": false,
        "explicacion": "Incorrecto. El mantenimiento requiere esfuerzo."
      },
      {
        "texto": "Depender de un proveedor que retire su herramienta.",
        "correcta": false,
        "explicacion": "Incorrecto. Es riesgo potencial."
      },
      {
        "texto": "Prevenir errores humanos simples mediante consistencia y repetibilidad.",
        "correcta": true,
        "explicacion": "Correcto. Es un beneficio explícito."
      }
    ],
    "objetivo": "FL-6.2.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
