/* Banco migrado del examen de práctica 7. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e07-q01",
    "enunciado": "¿Cuál de los siguientes es un objetivo de la prueba de software según ISTQB?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Probar que el software funciona correctamente en todas las circunstancias",
        "correcta": false,
        "explicacion": "No. Las pruebas exhaustivas son imposibles; no se puede demostrar que funciona en todas las circunstancias."
      },
      {
        "texto": "Evaluar productos de trabajo y proporcionar información sobre la calidad",
        "correcta": true,
        "explicacion": "Correcto. Evaluar productos de trabajo (requisitos, diseño, código) y aportar información objetiva sobre la calidad son objetivos clave de la prueba."
      },
      {
        "texto": "Reemplazar al equipo de desarrollo en la corrección de errores",
        "correcta": false,
        "explicacion": "No. La corrección de defectos corresponde a la depuración, no a la prueba, con independencia de quién la realice."
      },
      {
        "texto": "Asegurar que el software se entregará antes del plazo previsto",
        "correcta": false,
        "explicacion": "No. La prueba no garantiza plazos; su función es evaluar la calidad y reducir el riesgo."
      }
    ],
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e07-q02",
    "enunciado": "Un tester ejecuta una prueba y obtiene un resultado distinto al esperado. Reporta el problema. Un desarrollador encuentra que la causa es un cálculo erróneo en una función. Según ISTQB, ¿qué relación hay entre el resultado incorrecto y el cálculo erróneo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El resultado incorrecto es el defecto; el cálculo erróneo es el fallo",
        "correcta": false,
        "explicacion": "No. Está invertido: el defecto está en el código (cálculo erróneo) y el fallo es el resultado observable (resultado incorrecto)."
      },
      {
        "texto": "El cálculo erróneo es el defecto; el resultado incorrecto es el fallo",
        "correcta": true,
        "explicacion": "Correcto. La fórmula incorrecta es un defecto del producto de trabajo; el comportamiento incorrecto observado al ejecutarlo es un fallo."
      },
      {
        "texto": "Ambos son la misma cosa: un defecto",
        "correcta": false,
        "explicacion": "No. Son conceptos distintos: uno está en el producto (defecto) y el otro es observable al ejecutar (fallo)."
      },
      {
        "texto": "El cálculo erróneo es un error humano; el resultado incorrecto es un defecto",
        "correcta": false,
        "explicacion": "No. El error humano es la acción que creó el defecto; el defecto está en el código y el fallo es observable."
      }
    ],
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e07-q03",
    "enunciado": "¿Qué principio de prueba se basa en la ley de Pareto y señala que la mayoría de defectos se concentran en un pequeño número de módulos?",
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
        "explicacion": "No. La principio de que las pruebas se desgastan habla de la pérdida de eficacia de las pruebas repetidas."
      },
      {
        "texto": "Falacia de la ausencia de defectos",
        "correcta": false,
        "explicacion": "No. La falacia advierte que un sistema sin errores conocidos puede no ser utilizable."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": true,
        "explicacion": "Correcto. El syllabus describe una concentración frecuente de defectos descubiertos o fallos operativos en pocos componentes. Es una ilustración de Pareto, no una proporción 80/20 obligatoria."
      },
      {
        "texto": "Pruebas dependientes del contexto",
        "correcta": false,
        "explicacion": "No. Ese principio indica que la estrategia de prueba varía según el contexto (aplicación web vs sistema crítico)."
      }
    ],
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e07-q04",
    "enunciado": "En el enfoque de equipo completo, ¿quién puede asumir una tarea de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.2, pp. 25–26; FL-1.5.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Cualquier integrante que posea los conocimientos y competencias necesarios",
        "correcta": true,
        "explicacion": "Correcto. El equipo comparte la responsabilidad de la calidad; los probadores pueden transferir sus conocimientos."
      },
      {
        "texto": "Exclusivamente una persona con el cargo formal de probador",
        "correcta": false,
        "explicacion": "Incorrecto. El enfoque no restringe tareas a un único cargo."
      },
      {
        "texto": "Sólo el jefe de desarrollo",
        "correcta": false,
        "explicacion": "Incorrecto. La asignación depende de competencias."
      },
      {
        "texto": "Nadie del equipo; todas las pruebas deben externalizarse",
        "correcta": false,
        "explicacion": "Incorrecto. Algunos contextos requieren independencia elevada, pero no es una obligación universal."
      }
    ],
    "nota": "El equipo comparte la responsabilidad de la calidad; los probadores pueden transferir sus conocimientos.",
    "objetivo": "FL-1.5.2"
  },
  {
    "id": "ctfl-e07-q05",
    "enunciado": "Un proyecto desea beneficiarse de la familiaridad del autor y de las perspectivas de probadores independientes. ¿Qué organización de pruebas recomienda normalmente CTFL?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sustituir toda prueba del autor por pruebas externas",
        "correcta": false,
        "explicacion": "Incorrecto. La familiaridad del autor puede ayudar a descubrir defectos."
      },
      {
        "texto": "Usar exclusivamente pruebas del autor",
        "correcta": false,
        "explicacion": "Incorrecto. Se desaprovecharían perspectivas diferentes."
      },
      {
        "texto": "Combinar varios niveles de independencia, adecuados al contexto",
        "correcta": true,
        "explicacion": "Correcto. Para la mayoría de proyectos se recomienda combinar grados de independencia."
      },
      {
        "texto": "Elegir siempre el nivel más alto para todas las pruebas",
        "correcta": false,
        "explicacion": "Incorrecto. El contexto determina qué grado resulta apropiado; no existe un único nivel óptimo."
      }
    ],
    "nota": "Para la mayoría de proyectos se recomienda combinar grados de independencia.",
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e07-q06",
    "enunciado": "Una suite pasa todos los casos planificados y el equipo afirma que no puede haber ningún defecto. ¿Qué principio refuta más directamente esa conclusión?",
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
        "explicacion": "Incorrecto. El desgaste trata la detección de nuevos defectos al repetir pruebas."
      },
      {
        "texto": "La prueba muestra la presencia de defectos, no su ausencia",
        "correcta": true,
        "explicacion": "Correcto. Un conjunto sin fallos observados no demuestra que el objeto carezca de defectos."
      },
      {
        "texto": "Los defectos se agrupan",
        "correcta": false,
        "explicacion": "Incorrecto. La agrupación describe su concentración."
      },
      {
        "texto": "La prueba depende del contexto",
        "correcta": false,
        "explicacion": "Incorrecto. El contexto influye en el enfoque, pero el principio sobre presencia y ausencia refuta directamente la conclusión."
      }
    ],
    "nota": "Un conjunto sin fallos observados no demuestra que el objeto carezca de defectos.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e07-q07",
    "enunciado": "Se detecta un defecto de especificación después de haber derivado numerosos productos de trabajo de ella. ¿Por qué la prueba temprana podría haber ahorrado tiempo y dinero?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Porque el coste crece siempre según una fórmula exponencial",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus no establece una ley matemática universal de crecimiento del coste."
      },
      {
        "texto": "Porque los defectos de requisitos sólo se pueden corregir antes de programar",
        "correcta": false,
        "explicacion": "Incorrecto. También pueden corregirse después, aunque puede haber más retrabajo."
      },
      {
        "texto": "Porque detectar temprano garantiza cero fallos operativos",
        "correcta": false,
        "explicacion": "Incorrecto. No se garantiza ausencia de fallos."
      },
      {
        "texto": "Porque eliminarlo antes puede evitar defectos derivados, retrabajo y costes de fallos posteriores",
        "correcta": true,
        "explicacion": "Correcto. El principio explica el ahorro mediante prevención de propagación y reducción de costes de calidad."
      }
    ],
    "nota": "El principio explica el ahorro mediante prevención de propagación y reducción de costes de calidad.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e07-q08",
    "enunciado": "¿Qué nivel de prueba se concentra en probar componentes individuales de forma aislada?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de integración de componentes",
        "correcta": false,
        "explicacion": "No. La integración de componentes prueba las interfaces entre componentes ya integrados."
      },
      {
        "texto": "Prueba de componente",
        "correcta": true,
        "explicacion": "Correcto. La prueba de componente, también llamada unitaria, se centra en componentes aislados; suele utilizar arneses o marcos de prueba."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La de sistema prueba el conjunto completo, no componentes aislados."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario, no componentes individuales."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e07-q09",
    "enunciado": "¿Cuál es una buena práctica común a los diferentes modelos de desarrollo según §2.1.2?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.2, pp. 29–30; FL-2.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Realizar todas las revisiones cuando exista código ejecutable",
        "correcta": false,
        "explicacion": "Incorrecto. Los probadores pueden revisar borradores desde que estén disponibles."
      },
      {
        "texto": "Dar a todos los niveles el mismo objetivo para repetir exactamente los casos",
        "correcta": false,
        "explicacion": "Incorrecto. Los objetivos distintos reducen redundancia."
      },
      {
        "texto": "Definir una actividad de prueba únicamente para la última actividad de desarrollo",
        "correcta": false,
        "explicacion": "Incorrecto. Todas las actividades de desarrollo deben tener el control de calidad correspondiente."
      },
      {
        "texto": "Vincular las actividades de desarrollo con actividades de prueba correspondientes y definir objetivos específicos por nivel",
        "correcta": true,
        "explicacion": "Correcto. Son buenas prácticas aplicables independientemente del modelo CVDS."
      }
    ],
    "nota": "Son buenas prácticas aplicables independientemente del modelo CVDS.",
    "objetivo": "FL-2.1.2"
  },
  {
    "id": "ctfl-e07-q10",
    "enunciado": "¿Qué afirmación describe una característica común de DGP/TDD, DGPA/ATDD y DGC/BDD en el syllabus?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.3, p. 30; FL-2.1.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Definen pruebas antes de escribir el código de la funcionalidad correspondiente y pueden conservarlas como pruebas automatizadas",
        "correcta": true,
        "explicacion": "Correcto. Los tres son enfoques de prueba primero que apoyan desarrollo iterativo y shift-left."
      },
      {
        "texto": "Se aplican exclusivamente después de entregar el producto",
        "correcta": false,
        "explicacion": "Incorrecto. La definición anticipada guía la implementación."
      },
      {
        "texto": "Requieren que las pruebas sólo se ejecuten manualmente",
        "correcta": false,
        "explicacion": "Incorrecto. Las pruebas pueden persistir automatizadas."
      },
      {
        "texto": "Eliminan la necesidad de mantener las pruebas al refactorizar",
        "correcta": false,
        "explicacion": "Incorrecto. Mantener pruebas útiles ayuda a asegurar calidad en cambios futuros."
      }
    ],
    "nota": "Los tres son enfoques de prueba primero que apoyan desarrollo iterativo y shift-left.",
    "objetivo": "FL-2.1.3"
  },
  {
    "id": "ctfl-e07-q11",
    "enunciado": "¿Qué diferencia hay entre la prueba funcional y la no funcional?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La funcional se aplica solo en producción; la no funcional solo en desarrollo",
        "correcta": false,
        "explicacion": "No. Ambas pueden aplicarse en todos los niveles de prueba con enfoques diferentes."
      },
      {
        "texto": "La funcional evalúa qué hace el sistema; la no funcional evalúa lo bien que se comporta",
        "correcta": true,
        "explicacion": "Correcto. La funcional comprueba completitud, corrección y pertinencia funcional; la no funcional evalúa características como eficiencia de desempeño, seguridad y usabilidad."
      },
      {
        "texto": "Son exactamente lo mismo con diferentes nombres",
        "correcta": false,
        "explicacion": "No. Evalúan aspectos distintos del sistema: funcionalidad vs calidad no funcional."
      },
      {
        "texto": "La funcional solo la hacen los testers; la no funcional solo los desarrolladores",
        "correcta": false,
        "explicacion": "No. Ambas pueden ser ejecutadas por cualquier rol con la preparación adecuada."
      }
    ],
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e07-q12",
    "enunciado": "Tras una modificación, el equipo tiene poco tiempo para realizar regresión. ¿Qué práctica recomienda el syllabus para optimizar su alcance?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Probar exclusivamente el primer caso que falló",
        "correcta": false,
        "explicacion": "Incorrecto. Esa selección puede confirmar el defecto, pero no basta para decidir qué regresiones ejecutar."
      },
      {
        "texto": "Realizar primero análisis de impacto para identificar qué partes podrían verse afectadas",
        "correcta": true,
        "explicacion": "Correcto. El análisis de impacto orienta el alcance en función de las partes potencialmente afectadas."
      },
      {
        "texto": "Excluir todos los sistemas conectados",
        "correcta": false,
        "explicacion": "Incorrecto. Las consecuencias adversas pueden llegar a sistemas externos."
      },
      {
        "texto": "No hacer regresión si pasó la confirmación",
        "correcta": false,
        "explicacion": "Incorrecto. Una confirmación exitosa no descarta consecuencias adversas."
      }
    ],
    "nota": "El análisis de impacto orienta el alcance en función de las partes potencialmente afectadas.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e07-q13",
    "enunciado": "¿Qué tipo de prueba no funcional evalúa la capacidad del sistema para resistir ataques no autorizados?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de usabilidad",
        "correcta": false,
        "explicacion": "No. La usabilidad evalúa la facilidad de uso, no la resistencia a ataques."
      },
      {
        "texto": "Prueba de fiabilidad",
        "correcta": false,
        "explicacion": "No. La fiabilidad mide la continuidad del servicio, no la protección ante ataques."
      },
      {
        "texto": "Prueba de seguridad",
        "correcta": true,
        "explicacion": "Correcto. La prueba de seguridad evalúa la resistencia del sistema ante accesos no autorizados, vulnerabilidades y ataques."
      },
      {
        "texto": "Prueba de compatibilidad",
        "correcta": false,
        "explicacion": "No. Compatibilidad es otra característica no funcional; el objetivo explícito de protección ante accesos no autorizados corresponde a seguridad."
      }
    ],
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e07-q14",
    "enunciado": "¿Qué diferencia caracteriza a una inspección frente a una revisión informal?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La informal exige métricas y proceso completo.",
        "correcta": false,
        "explicacion": "Incorrecto. Esas características corresponden a inspección."
      },
      {
        "texto": "La inspección debe ser dirigida por el autor.",
        "correcta": false,
        "explicacion": "Incorrecto. El requisito de que el autor dirija la sesión corresponde a la revisión guiada, no a la inspección."
      },
      {
        "texto": "Tienen idénticos requisitos documentales.",
        "correcta": false,
        "explicacion": "Incorrecto. La informal no exige salida formal documentada."
      },
      {
        "texto": "La inspección sigue el proceso genérico completo y recopila métricas; la informal no exige proceso definido ni salida formal documentada.",
        "correcta": true,
        "explicacion": "Correcto. La inspección es la más formal."
      }
    ],
    "nota": "La inspección es la más formal.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e07-q15",
    "enunciado": "Los revisores anotaron anomalías. El grupo discute su estado y decide propiedad, acciones requeridas y seguimiento. ¿Qué actividad es?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisión individual.",
        "correcta": false,
        "explicacion": "Incorrecto. Identifica y registra anomalías individualmente."
      },
      {
        "texto": "Inicio.",
        "correcta": false,
        "explicacion": "Incorrecto. Prepara a participantes."
      },
      {
        "texto": "Comunicación y análisis.",
        "correcta": true,
        "explicacion": "Correcto. Se analizan anomalías y se toman decisiones sobre seguimiento."
      },
      {
        "texto": "Planificación.",
        "correcta": false,
        "explicacion": "Incorrecto. Define alcance y esfuerzo."
      }
    ],
    "nota": "Se analizan anomalías y se toman decisiones sobre seguimiento.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e07-q16",
    "enunciado": "¿Cuál de estas prácticas contradice los factores de éxito de las revisiones?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.5, p. 43; FL-3.2.5 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Definir criterios de salida medibles.",
        "correcta": false,
        "explicacion": "Incorrecto. Es factor de éxito."
      },
      {
        "texto": "Usar la revisión para evaluar el desempeño de los participantes.",
        "correcta": true,
        "explicacion": "Correcto. Evaluar participantes nunca debe ser objetivo."
      },
      {
        "texto": "Proporcionar formación adecuada.",
        "correcta": false,
        "explicacion": "Incorrecto. Es factor de éxito."
      },
      {
        "texto": "Dar tiempo de preparación.",
        "correcta": false,
        "explicacion": "Incorrecto. Es factor de éxito."
      }
    ],
    "nota": "Evaluar participantes nunca debe ser objetivo.",
    "objetivo": "FL-3.2.5"
  },
  {
    "id": "ctfl-e07-q17",
    "enunciado": "¿Cuál es un ejemplo de producto estructurado que puede someterse a análisis estático con herramientas?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.1, p. 38; FL-3.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Código fuente con sintaxis formal.",
        "correcta": true,
        "explicacion": "Correcto. Una estructura comprobable permite el análisis estático."
      },
      {
        "texto": "Un comportamiento en ejecución no registrado.",
        "correcta": false,
        "explicacion": "Incorrecto. No constituye un producto estructurado disponible para analizar."
      },
      {
        "texto": "Un ejecutable ilegible cuyo análisis está prohibido.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un ejemplo no adecuado."
      },
      {
        "texto": "Un tiempo de respuesta futuro aún no medido.",
        "correcta": false,
        "explicacion": "Incorrecto. Todavía no existe como dato."
      }
    ],
    "nota": "Una estructura comprobable permite el análisis estático.",
    "objetivo": "FL-3.1.1"
  },
  {
    "id": "ctfl-e07-q18",
    "enunciado": "Una organización empieza a revisar especificaciones y código antes de ejecutar. ¿Qué efecto económico describe el syllabus como habitual, no garantizado?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.2, pp. 38–39; FL-3.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las revisiones no cuestan recursos.",
        "correcta": false,
        "explicacion": "Incorrecto. Requieren tiempo y esfuerzo."
      },
      {
        "texto": "El coste disminuye en un porcentaje fijo.",
        "correcta": false,
        "explicacion": "Incorrecto. No se establece porcentaje universal."
      },
      {
        "texto": "La prueba dinámica deja de ser necesaria.",
        "correcta": false,
        "explicacion": "Incorrecto. Ambas se complementan."
      },
      {
        "texto": "Aunque revisar cuesta, el coste total puede ser menor por reducir correcciones tardías.",
        "correcta": true,
        "explicacion": "Correcto. La detección temprana puede reducir retrabajo."
      }
    ],
    "nota": "La detección temprana puede reducir retrabajo.",
    "objetivo": "FL-3.1.2"
  },
  {
    "id": "ctfl-e07-q19",
    "enunciado": "Se diseña una prueba a partir de un modelo especificado de estados y eventos, sin utilizar información sobre la implementación. ¿A qué familia de técnicas pertenece?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Caja blanca",
        "correcta": false,
        "explicacion": "Incorrecto. No se utiliza la estructura interna."
      },
      {
        "texto": "Caja negra",
        "correcta": true,
        "explicacion": "Correcto. La base es el comportamiento especificado; la transición de estado es una técnica de caja negra."
      },
      {
        "texto": "Basada exclusivamente en la experiencia",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe como base el conocimiento del probador."
      },
      {
        "texto": "Análisis estático de código",
        "correcta": false,
        "explicacion": "Incorrecto. No se analiza código en el supuesto."
      }
    ],
    "nota": "La base es el comportamiento especificado; la transición de estado es una técnica de caja negra.",
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e07-q20",
    "enunciado": "Un controlador que valida temperaturas recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -5, válido de -5 a 25 inclusive y mayor que 25. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: -6, 10, 26; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "-5, 25",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "-6, -5, 25, 26",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "-6, 10, 26",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por -6, 10 y 26, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "-6, 10",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e07-q21",
    "enunciado": "Un controlador que valida temperaturas recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -5, válido de -5 a 25 inclusive y mayor que 25. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: -6, -5, 25, 26; todos los valores frontera.",
    "opciones": [
      {
        "texto": "-6, 10, 26",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera -5, 25."
      },
      {
        "texto": "-6, -5, 10, 25, 26",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 10 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "-5, -4, 24, 25",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: -6, 26."
      },
      {
        "texto": "-6, -5, 25, 26",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son -6, -5, 25, 26. El AVF-2 cubre todos esos elementos sin repetirlos."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e07-q22",
    "enunciado": "Un controlador que valida temperaturas recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -5, válido de -5 a 25 inclusive y mayor que 25. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: -7, -6, -5, -4, 24, 25, 26, 27; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "-7, -6, -5, -4, 24, 25, 26, 27",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son -6, -5, 25, 26. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es -7, -6, -5, -4, 24, 25, 26, 27."
      },
      {
        "texto": "-6, -5, -4, 24, 25, 26",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: -7, 27."
      },
      {
        "texto": "-6, -5, 25, 26",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos -7, -4, 24, 27."
      },
      {
        "texto": "-5, -4, 24, 25",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan -7, -6, 26, 27."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e07-q23",
    "enunciado": "Un servicio de streaming usa una tabla minimizada para decidir el bloqueo. Condiciones (en este orden): suscriptor activo, menor de edad. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: V- → permitir; R2: FV → bloquear; R3: FF → permitir. Las combinaciones no representadas son inviables. ¿Cuál es el número mínimo de casos de prueba para alcanzar el 100 % de cobertura de esta tabla?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 3. ",
    "opciones": [
      {
        "texto": "3",
        "correcta": true,
        "explicacion": "Correcto. La tabla contiene 3 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      },
      {
        "texto": "4",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla contiene 3 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      },
      {
        "texto": "2",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla contiene 3 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      },
      {
        "texto": "1",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla contiene 3 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e07-q24",
    "enunciado": "Reproductor de música. Estados: Inicio, Reproduciendo, Pausado, Detenido. Estado inicial: Inicio; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Inicio — reproducir → Reproduciendo; Reproduciendo — pausar → Pausado; Pausado — reanudar → Reproduciendo; Reproduciendo — detener → Detenido; Pausado — detener → Detenido. No existen otras transiciones válidas. ¿Qué secuencia válida termina en Detenido?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 5.",
    "opciones": [
      {
        "texto": "pausar, detener",
        "correcta": false,
        "explicacion": "Incorrecto. El evento pausar no está permitido desde Inicio. La secuencia no es válida."
      },
      {
        "texto": "reproducir, reanudar, detener",
        "correcta": false,
        "explicacion": "Incorrecto. El evento reanudar no está permitido desde Reproduciendo. La secuencia no es válida."
      },
      {
        "texto": "reproducir, pausar, reanudar, detener",
        "correcta": true,
        "explicacion": "Correcto. La secuencia termina en Detenido."
      },
      {
        "texto": "reproducir, detener, pausar",
        "correcta": false,
        "explicacion": "Incorrecto. El evento pausar no está permitido desde Detenido. La secuencia no es válida."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e07-q25",
    "enunciado": "Una suite alcanza el 100 % de cobertura de sentencia y el 80 % de cobertura de rama. ¿Cómo debe interpretarse?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Es imposible porque ambas coberturas siempre coinciden",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de sentencia no subsume a la de rama."
      },
      {
        "texto": "No se practicó ninguna sentencia",
        "correcta": false,
        "explicacion": "Incorrecto. Se practicaron todas las sentencias ejecutables."
      },
      {
        "texto": "Es posible: algunas transferencias de control no se practicaron",
        "correcta": true,
        "explicacion": "Correcto. La cobertura de rama puede ser inferior aunque estén cubiertas todas las sentencias."
      },
      {
        "texto": "La suite garantiza ausencia de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Ninguna de estas coberturas garantiza ausencia de defectos."
      }
    ],
    "nota": "La cobertura de rama puede ser inferior aunque estén cubiertas todas las sentencias.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e07-q26",
    "enunciado": "¿De qué fuentes se puede construir una lista de comprobación de prueba?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.3, p. 54; FL-4.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo de las instrucciones del fabricante de una herramienta",
        "correcta": false,
        "explicacion": "Incorrecto. No se restringe a una herramienta."
      },
      {
        "texto": "Sólo de las sentencias de código",
        "correcta": false,
        "explicacion": "Incorrecto. No requiere estructura interna como única fuente."
      },
      {
        "texto": "Sólo de los tiempos de ejecución",
        "correcta": false,
        "explicacion": "Incorrecto. El tiempo no es su única fuente."
      },
      {
        "texto": "De experiencia, necesidades del usuario y conocimiento de cómo puede fallar el software",
        "correcta": true,
        "explicacion": "Correcto. Estas fuentes ayudan a seleccionar condiciones de prueba concretas y relevantes."
      }
    ],
    "nota": "Estas fuentes ayudan a seleccionar condiciones de prueba concretas y relevantes.",
    "objetivo": "FL-4.4.3"
  },
  {
    "id": "ctfl-e07-q27",
    "enunciado": "En una historia de usuario negociable, ¿qué papel tiene la conversación?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Permite a negocio, desarrollo y prueba acordar y aclarar detalles de la prestación y sus criterios",
        "correcta": true,
        "explicacion": "Correcto. La negociación y las perspectivas diversas ayudan a compartir comprensión."
      },
      {
        "texto": "Impide modificar cualquier detalle una vez escrita la ficha",
        "correcta": false,
        "explicacion": "Incorrecto. La historia no debe cerrarse a la discusión."
      },
      {
        "texto": "Excluye a los probadores de las decisiones",
        "correcta": false,
        "explicacion": "Incorrecto. La perspectiva de prueba participa en la colaboración."
      },
      {
        "texto": "Sustituye el valor de negocio por el diseño del código",
        "correcta": false,
        "explicacion": "Incorrecto. El valor para el usuario sigue siendo esencial."
      }
    ],
    "nota": "La negociación y las perspectivas diversas ayudan a compartir comprensión.",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e07-q28",
    "enunciado": "¿Qué característica define una buena historia de usuario según el acrónimo INVEST?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que contenga todos los detalles técnicos de implementación",
        "correcta": false,
        "explicacion": "No. Una buena historia es Negociable y no debe contener todos los detalles técnicos."
      },
      {
        "texto": "Que sea lo bastante pequeña como para completarse en una iteración",
        "correcta": true,
        "explicacion": "Correcto. Small significa que la historia debe ser pequeña. Completarla en una iteración es un ejemplo práctico de tamaño manejable, no una definición adicional del syllabus."
      },
      {
        "texto": "Que dependa de otras historias para poder implementarse",
        "correcta": false,
        "explicacion": "No. La I de INVEST es Independent: las historias deben ser lo más independientes posible."
      },
      {
        "texto": "Que tenga un plazo de entrega fijo e inamovible",
        "correcta": false,
        "explicacion": "No. Un plazo fijo no es uno de los criterios INVEST."
      }
    ],
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e07-q29",
    "enunciado": "Una aplicación de reservas se prepara para una nueva versión. ¿Qué situación futura representa un riesgo de producto y no de proyecto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2). Contrastado con CTFL v4.0.1, §5.2.2, p. 52.",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-amenaza-al-producto-riesgo-de-",
    "opciones": [
      {
        "texto": "El equipo de pruebas podría perder acceso al entorno antes de finalizar la validación.",
        "correcta": false,
        "explicacion": "No. Perder el entorno necesario amenaza la ejecución de las pruebas, es decir, al proyecto."
      },
      {
        "texto": "Una reserva confirmada podría perderse si el servicio se reinicia.",
        "correcta": true,
        "explicacion": "Correcto. La pérdida de una reserva afecta directamente a la fiabilidad e integridad de la aplicación que usa el cliente."
      },
      {
        "texto": "La persona que debe autorizar las pruebas podría no estar disponible en las fechas previstas.",
        "correcta": false,
        "explicacion": "No. Es una amenaza al calendario y a la disponibilidad de personas del proyecto."
      },
      {
        "texto": "El proveedor podría retrasar la entrega del equipo necesario para probar.",
        "correcta": false,
        "explicacion": "No. El retraso en los recursos de prueba amenaza la ejecución del proyecto."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e07-q30",
    "enunciado": "Según el apartado 5.3.1 del syllabus, ¿qué indicador se clasifica como métrica de avance de la prueba aunque todavía no se haya ejecutado ningún caso?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1). Contrastado con CTFL v4.0.1, §5.3.1, p. 54.",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-avance-de-la-prueba",
    "opciones": [
      {
        "texto": "Tiempo medio hasta el fallo del producto",
        "correcta": false,
        "explicacion": "No. Es una métrica de calidad del producto, no de la preparación ni de la ejecución de las pruebas."
      },
      {
        "texto": "Avance en la preparación del entorno de prueba",
        "correcta": true,
        "explicacion": "Correcto. El avance de la prueba también incluye los preparativos, como dejar listo el entorno, y no se limita a contar casos ejecutados."
      },
      {
        "texto": "Horas de personal dedicadas a las pruebas",
        "correcta": false,
        "explicacion": "No. En esta clasificación, el esfuerzo invertido es una métrica de avance del proyecto."
      },
      {
        "texto": "Coste de las herramientas de prueba",
        "correcta": false,
        "explicacion": "No. Es una métrica de coste, no de avance de la prueba."
      }
    ],
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e07-q31",
    "enunciado": "El equipo ha registrado 6, 9, 15, 10 horas-persona de prueba en las últimas 4 iteraciones, de alcance comparable. Usa extrapolación mediante la media aritmética. ¿Cuál es la estimación en horas-persona para la siguiente iteración?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "Media = (6 + 9 + 15 + 10)/4 = 10 horas-persona.",
    "opciones": [
      {
        "texto": "9",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 9 no corresponde al procedimiento indicado. Media = (6 + 9 + 15 + 10)/4 = 10 horas-persona."
      },
      {
        "texto": "11",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 11 no corresponde al procedimiento indicado. Media = (6 + 9 + 15 + 10)/4 = 10 horas-persona."
      },
      {
        "texto": "10",
        "correcta": true,
        "explicacion": "Correcto. Media = (6 + 9 + 15 + 10)/4 = 10 horas-persona."
      },
      {
        "texto": "40",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 40 no corresponde al procedimiento indicado. Media = (6 + 9 + 15 + 10)/4 = 10 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e07-q32",
    "enunciado": "Se aplica priorización basada en riesgo (mayor nivel de riesgo primero). Casos: A: riesgo 10, depende de B; B: riesgo 2, sin dependencias; C: riesgo 5, sin dependencias; D: riesgo 7, sin dependencias. Casos ya ejecutados: B. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "A tiene 10 puntos de riesgo; el máximo entre los casos disponibles es 10 (A).",
    "opciones": [
      {
        "texto": "A",
        "correcta": true,
        "explicacion": "Correcto. A tiene 10 puntos de riesgo; el máximo entre los casos disponibles es 10 (A)."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B ya se ejecutó y no está pendiente."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 5 puntos de riesgo; el máximo entre los casos disponibles es 10 (A)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 7 puntos de riesgo; el máximo entre los casos disponibles es 10 (A)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e07-q33",
    "enunciado": "¿Qué documento describe el contexto, los objetivos, el alcance, la estrategia y los recursos de las actividades de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.1, p. 60; FL-5.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Informe de compleción",
        "correcta": false,
        "explicacion": "No. El informe de compleción se elabora al finalizar las pruebas."
      },
      {
        "texto": "Plan de prueba",
        "correcta": true,
        "explicacion": "Correcto. El plan de prueba define el contexto, objetivos, alcance, enfoque/estrategia, recursos y cronograma de las actividades de prueba."
      },
      {
        "texto": "Caso de prueba",
        "correcta": false,
        "explicacion": "No. Un caso de prueba es un conjunto de pasos y resultados esperados para una condición concreta."
      },
      {
        "texto": "Informe de defectos",
        "correcta": false,
        "explicacion": "No. El informe de defectos describe un defecto individual, no el plan global."
      }
    ],
    "objetivo": "FL-5.1.1"
  },
  {
    "id": "ctfl-e07-q34",
    "enunciado": "Una prueba de exportación en la versión 3.1 falla sólo con archivos de más de 200 filas. El informe contiene autor, fecha, título y entorno, pero dice únicamente «exportación rota». ¿Qué añadido es más útil para resolverla?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Indicar únicamente prioridad urgente",
        "correcta": false,
        "explicacion": "Incorrecto. La prioridad no permite reproducir el fallo."
      },
      {
        "texto": "Eliminar el contexto porque hay un título",
        "correcta": false,
        "explicacion": "Incorrecto. El contexto es importante para reproducirlo."
      },
      {
        "texto": "Registrar la versión siguiente aunque no se haya probado",
        "correcta": false,
        "explicacion": "Incorrecto. Debe registrarse la versión realmente probada."
      },
      {
        "texto": "Datos de 201 filas, pasos de exportación, resultado esperado (archivo generado), resultado real (error) y log",
        "correcta": true,
        "explicacion": "Correcto. Los datos, pasos, resultados y evidencia permiten reproducir y diagnosticar la anomalía."
      }
    ],
    "nota": "Los datos, pasos, resultados y evidencia permiten reproducir y diagnosticar la anomalía.",
    "objetivo": "FL-5.5.1"
  },
  {
    "id": "ctfl-e07-q35",
    "enunciado": "El análisis identifica un riesgo de producto alto en el cálculo de comisiones de una aplicación. ¿Cómo puede influir ese análisis en el enfoque de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.3, p. 66; FL-5.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Dedicar mayor esfuerzo y cobertura a los cálculos, y priorizar los casos que ejercitan ese riesgo",
        "correcta": true,
        "explicacion": "Correcto. El análisis permite determinar alcance, técnicas, cobertura, esfuerzo y prioridades."
      },
      {
        "texto": "Omitir las pruebas de la zona de mayor riesgo",
        "correcta": false,
        "explicacion": "Incorrecto. Se busca detectar pronto los defectos críticos."
      },
      {
        "texto": "Asignar exactamente la misma cobertura a todas las funciones sin considerar el riesgo",
        "correcta": false,
        "explicacion": "Incorrecto. El análisis ayuda a diferenciar la minuciosidad según el riesgo."
      },
      {
        "texto": "Garantizar que no quedará riesgo residual tras una prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba ayuda a reducir el riesgo, no garantiza eliminarlo."
      }
    ],
    "nota": "El análisis permite determinar alcance, técnicas, cobertura, esfuerzo y prioridades.",
    "objetivo": "FL-5.2.3"
  },
  {
    "id": "ctfl-e07-q36",
    "enunciado": "Se estima que un riesgo de producto tiene una probabilidad del 15 % y un impacto económico de 12000 euros si se materializa. En un análisis cuantitativo, ¿cuál es su nivel de riesgo, expresado en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "180",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 180 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,15 × 12000 = 1800 euros."
      },
      {
        "texto": "12000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 12000 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,15 × 12000 = 1800 euros."
      },
      {
        "texto": "80000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 80000 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,15 × 12000 = 1800 euros."
      },
      {
        "texto": "1800",
        "correcta": true,
        "explicacion": "Correcto. Nivel = probabilidad × impacto = 0,15 × 12000 = 1800 euros."
      }
    ],
    "nota": "Nivel = probabilidad × impacto = 0,15 × 12000 = 1800 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e07-q37",
    "enunciado": "¿Qué proceso de gestión asegura que los productos de prueba estén versionados y que todos trabajen con la versión correcta?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.4.1, p. 71; FL-5.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Gestión de la comunicación",
        "correcta": false,
        "explicacion": "No. La comunicación gestiona la información entre implicados, no las versiones."
      },
      {
        "texto": "Gestión de riesgos",
        "correcta": false,
        "explicacion": "No. La gestión de riesgos identifica y prioriza amenazas, no versiona productos."
      },
      {
        "texto": "Gestión de la configuración",
        "correcta": true,
        "explicacion": "Correcto. La gestión de configuración identifica, versiona y controla los productos de prueba y garantiza que todos usan la versión correcta."
      },
      {
        "texto": "Gestión de defectos",
        "correcta": false,
        "explicacion": "No. La gestión de defectos administra el ciclo de vida de los defectos, no las versiones de productos."
      }
    ],
    "objetivo": "FL-5.4.1"
  },
  {
    "id": "ctfl-e07-q38",
    "enunciado": "Un equipo necesita mantener relaciones entre requisitos, casos de prueba, defectos y versiones. ¿Qué grupo presta apoyo específico?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramientas de pruebas no funcionales de rendimiento.",
        "correcta": false,
        "explicacion": "Incorrecto. Apoyan mediciones de rendimiento."
      },
      {
        "texto": "Herramientas de prueba estática.",
        "correcta": false,
        "explicacion": "Incorrecto. Apoyan revisión y análisis."
      },
      {
        "texto": "Herramientas de ejecución.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan ejecución y cobertura."
      },
      {
        "texto": "Herramientas de gestión.",
        "correcta": true,
        "explicacion": "Correcto. Facilitan gestión del ciclo de vida, requisitos, pruebas, defectos y configuración."
      }
    ],
    "nota": "Facilitan gestión del ciclo de vida, requisitos, pruebas, defectos y configuración.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e07-q39",
    "enunciado": "¿Qué beneficio potencial se relaciona con ejecutar pruebas automáticamente en el mismo orden y frecuencia?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Garantizar que los guiones no cambian.",
        "correcta": false,
        "explicacion": "Incorrecto. Mantenerlos requiere esfuerzo."
      },
      {
        "texto": "Garantizar detección de todos los fallos.",
        "correcta": false,
        "explicacion": "Incorrecto. No se garantiza exhaustividad."
      },
      {
        "texto": "Mayor consistencia y repetibilidad, con prevención de errores humanos simples.",
        "correcta": true,
        "explicacion": "Correcto. La consistencia ayuda a evitar errores manuales simples."
      },
      {
        "texto": "Eliminar necesidad de revisar resultados.",
        "correcta": false,
        "explicacion": "Incorrecto. Sigue siendo necesario pensamiento crítico."
      }
    ],
    "nota": "La consistencia ayuda a evitar errores manuales simples.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e07-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos actividades se facilitan mediante herramientas de prueba estática?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "seleccionar": 2,
    "opciones": [
      {
        "texto": "Simular usuarios y medir tiempo real de respuesta.",
        "correcta": false,
        "explicacion": "Incorrecto. Es apoyo a prueba no funcional dinámica."
      },
      {
        "texto": "Ejecutar automáticamente casos funcionales.",
        "correcta": false,
        "explicacion": "Incorrecto. Es apoyo a ejecución de prueba."
      },
      {
        "texto": "Normalizar despliegue mediante contenedores.",
        "correcta": false,
        "explicacion": "Incorrecto. Es apoyo a escalabilidad y despliegue."
      },
      {
        "texto": "Apoyar revisiones de productos de trabajo.",
        "correcta": true,
        "explicacion": "Correcto. El catálogo incluye apoyo a revisiones."
      },
      {
        "texto": "Realizar análisis estático de código.",
        "correcta": true,
        "explicacion": "Correcto. Incluye análisis estático."
      }
    ],
    "nota": "El catálogo incluye apoyo a revisiones. Incluye análisis estático.",
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
