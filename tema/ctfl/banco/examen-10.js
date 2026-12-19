/* Banco migrado del examen de práctica 10. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e10-q01",
    "enunciado": "¿Cuál de estos objetivos de prueba característicos se refiere expresamente a la información para los implicados?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-objetivo-de-la-prueba-de-softwa",
    "opciones": [
      {
        "texto": "Proporcionar información que permita tomar decisiones informadas",
        "correcta": true,
        "explicacion": "Correcto. La información de calidad apoya decisiones como la entrega."
      },
      {
        "texto": "Garantizar que todas las combinaciones del sistema se ejecutan",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba exhaustiva no suele ser factible."
      },
      {
        "texto": "Implementar todas las funcionalidades ausentes",
        "correcta": false,
        "explicacion": "Incorrecto. La implementación del producto no es ese objetivo de prueba."
      },
      {
        "texto": "Asegurar que no se encuentra ningún defecto",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba busca descubrir defectos y evaluar calidad, no ocultarlos."
      }
    ],
    "nota": "La información de calidad apoya decisiones como la entrega.",
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e10-q02",
    "enunciado": "Una prueba compara la salida con el requisito verificado y confirma que el sistema devuelve un saldo incorrecto durante la ejecución. ¿Cómo se denomina esa desviación observada del comportamiento requerido?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Causa raíz",
        "correcta": false,
        "explicacion": "Incorrecto. La causa raíz es la razón fundamental del problema, no su manifestación."
      },
      {
        "texto": "Error humano",
        "correcta": false,
        "explicacion": "Incorrecto. El error es la equivocación humana."
      },
      {
        "texto": "Defecto en el código identificado directamente",
        "correcta": false,
        "explicacion": "Incorrecto. La salida observada no identifica por sí misma la anomalía de código."
      },
      {
        "texto": "Fallo",
        "correcta": true,
        "explicacion": "Correcto. El sistema no realiza lo que debería durante la ejecución; es un fallo."
      }
    ],
    "nota": "El sistema no realiza lo que debería durante la ejecución; es un fallo.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e10-q03",
    "enunciado": "Una organización dispone de un presupuesto limitado y un equipo con poca experiencia en una tecnología. ¿Qué afirma CTFL sobre estos factores?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.2, pp. 22–23; FL-1.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No forman parte del contexto de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos se enumeran entre factores contextuales."
      },
      {
        "texto": "Las restricciones del proyecto y competencias del equipo pueden influir en el enfoque de prueba",
        "correcta": true,
        "explicacion": "Correcto. Disponibilidad, competencias y restricciones influyen, por ejemplo, en técnicas, recursos y automatización."
      },
      {
        "texto": "Sólo cuentan cuando se usa un ciclo de vida secuencial",
        "correcta": false,
        "explicacion": "Incorrecto. No se restringen a un modelo de ciclo de vida."
      },
      {
        "texto": "Determinan una única técnica válida para todo el proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. El enfoque se adapta al conjunto de factores, no a una regla universal."
      }
    ],
    "nota": "Disponibilidad, competencias y restricciones influyen, por ejemplo, en técnicas, recursos y automatización.",
    "objetivo": "FL-1.4.2"
  },
  {
    "id": "ctfl-e10-q04",
    "enunciado": "Al acabar una iteración, el equipo archiva los productos reutilizables, identifica lecciones aprendidas y comunica el informe de compleción. ¿Qué actividad está realizando?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.1, pp. 21–22; FL-1.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. El análisis examina base y condiciones."
      },
      {
        "texto": "Ejecución de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La ejecución compara resultados y registra anomalías."
      },
      {
        "texto": "Compleción de prueba",
        "correcta": true,
        "explicacion": "Correcto. La compleción se produce en hitos, incluye archivo, lecciones e informe."
      },
      {
        "texto": "Diseño de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. El diseño convierte condiciones en casos y otros productos."
      }
    ],
    "nota": "La compleción se produce en hitos, incluye archivo, lecciones e informe.",
    "objetivo": "FL-1.4.1"
  },
  {
    "id": "ctfl-e10-q05",
    "enunciado": "Una organización con un equipo de prueba independiente muy separado del desarrollo observa que los defectos se comunican tarde y los tiempos de entrega aumentan. ¿Qué desventaja de la independencia está manifestándose?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Menor objetividad",
        "correcta": false,
        "explicacion": "No. El problema observado es el aislamiento y los retrasos de comunicación, no una medida de objetividad."
      },
      {
        "texto": "Reducción del sesgo",
        "correcta": false,
        "explicacion": "No. Las perspectivas y sesgos distintos son una ventaja potencial, pero no explican el aislamiento descrito."
      },
      {
        "texto": "Menor colaboración y comunicación con el desarrollo",
        "correcta": true,
        "explicacion": "Correcto. El aislamiento puede causar falta de colaboración, problemas de comunicación y percepción del equipo de prueba como cuello de botella."
      },
      {
        "texto": "Eliminación de pruebas manuales",
        "correcta": false,
        "explicacion": "No. La independencia no elimina las pruebas manuales."
      }
    ],
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e10-q06",
    "enunciado": "Un requisito cambia tras haberse diseñado varias pruebas. ¿Por qué ayuda mantener la trazabilidad entre base, casos, resultados y defectos?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.4, p. 24; FL-1.4.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Permite identificar pruebas afectadas y facilitar auditorías y comunicación de cobertura",
        "correcta": true,
        "explicacion": "Correcto. La trazabilidad ayuda a analizar impacto, medir cobertura y cumplir criterios de gobernanza."
      },
      {
        "texto": "Garantiza que ningún defecto nuevo será introducido",
        "correcta": false,
        "explicacion": "Incorrecto. No garantiza ausencia de defectos."
      },
      {
        "texto": "Hace innecesaria la regresión",
        "correcta": false,
        "explicacion": "Incorrecto. Ayuda a seleccionar regresión; no la elimina."
      },
      {
        "texto": "Determina por sí sola el coste total del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. No calcula por sí sola el coste."
      }
    ],
    "nota": "La trazabilidad ayuda a analizar impacto, medir cobertura y cumplir criterios de gobernanza.",
    "objetivo": "FL-1.4.4"
  },
  {
    "id": "ctfl-e10-q07",
    "enunciado": "Un probador encuentra difícil entender las reglas de un sector y explicarlas a representantes de negocio. ¿Qué competencia debería desarrollar especialmente?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.1, p. 25; FL-1.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo velocidad de escritura",
        "correcta": false,
        "explicacion": "Incorrecto. No aborda la comprensión del negocio."
      },
      {
        "texto": "Únicamente conocimiento de sintaxis de un lenguaje",
        "correcta": false,
        "explicacion": "Incorrecto. La competencia técnica ayuda, pero no sustituye al conocimiento del dominio."
      },
      {
        "texto": "Capacidad de evitar preguntar al usuario",
        "correcta": false,
        "explicacion": "Incorrecto. La comunicación con usuarios e implicados es esencial."
      },
      {
        "texto": "Conocimiento del dominio y habilidades de comunicación",
        "correcta": true,
        "explicacion": "Correcto. El conocimiento del dominio ayuda a comprender y comunicarse con usuarios y negocio."
      }
    ],
    "nota": "El conocimiento del dominio ayuda a comprender y comunicarse con usuarios y negocio.",
    "objetivo": "FL-1.5.1"
  },
  {
    "id": "ctfl-e10-q08",
    "enunciado": "¿Qué nivel de prueba se centra en verificar componentes individuales de forma aislada?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de componente",
        "correcta": true,
        "explicacion": "Correcto. La prueba de componente se concentra en componentes aislados y suele utilizar soporte específico, como arneses o marcos de prueba."
      },
      {
        "texto": "Prueba de integración de componentes",
        "correcta": false,
        "explicacion": "No. La integración de componentes prueba las interfaces entre componentes ya integrados."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La de sistema prueba el sistema completo."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e10-q09",
    "enunciado": "¿Cuál es una de las buenas prácticas de prueba independientes del ciclo de vida?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.2, pp. 29–30; FL-2.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Asignar a cada nivel de prueba objetivos específicos y diferentes",
        "correcta": true,
        "explicacion": "Correcto. Los objetivos diferenciados favorecen una prueba suficientemente amplia sin redundancia."
      },
      {
        "texto": "Hacer que todos los niveles tengan idéntico alcance y criterios",
        "correcta": false,
        "explicacion": "Incorrecto. Repetir exactamente los objetivos puede generar redundancia innecesaria."
      },
      {
        "texto": "Impedir que los probadores participen antes de ejecutar",
        "correcta": false,
        "explicacion": "Incorrecto. Se recomienda participar en revisiones de borradores."
      },
      {
        "texto": "Iniciar el análisis y diseño sólo al final del desarrollo",
        "correcta": false,
        "explicacion": "Incorrecto. Se comienza análisis y diseño durante la actividad de desarrollo correspondiente."
      }
    ],
    "nota": "Los objetivos diferenciados favorecen una prueba suficientemente amplia sin redundancia.",
    "objetivo": "FL-2.1.2"
  },
  {
    "id": "ctfl-e10-q10",
    "enunciado": "Una organización adopta DevOps y establece integración y entrega continuas con pruebas automáticas. ¿Qué dificultad relacionada con la prueba debe gestionar?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.4, pp. 30–31; FL-2.1.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La eliminación inevitable de cualquier prueba manual",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba manual, especialmente desde perspectiva de usuario, sigue siendo necesaria."
      },
      {
        "texto": "La prohibición de utilizar pruebas de componente",
        "correcta": false,
        "explicacion": "Incorrecto. IC fomenta pruebas de componente y análisis estático."
      },
      {
        "texto": "Definir y mantener el canal de entrega y aportar recursos a la automatización de prueba",
        "correcta": true,
        "explicacion": "Correcto. Establecer el canal y mantener herramientas y automatización exige esfuerzo y recursos."
      },
      {
        "texto": "La desaparición de la necesidad de retroalimentación",
        "correcta": false,
        "explicacion": "Incorrecto. La retroalimentación rápida es una ventaja."
      }
    ],
    "nota": "Establecer el canal y mantener herramientas y automatización exige esfuerzo y recursos.",
    "objetivo": "FL-2.1.4"
  },
  {
    "id": "ctfl-e10-q11",
    "enunciado": "En una retrospectiva participan desarrollo, prueba y representantes de producto. ¿Qué beneficio puede obtenerse al examinar las deficiencias de los requisitos y hacer seguimiento de las mejoras?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.6, p. 32; FL-2.1.6 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar toda necesidad de revisar requisitos futuros",
        "correcta": false,
        "explicacion": "Incorrecto. Las mejoras no eliminan la necesidad de seguir revisando."
      },
      {
        "texto": "Garantizar que no habrá defectos en la siguiente entrega",
        "correcta": false,
        "explicacion": "Incorrecto. No garantizan ausencia de defectos."
      },
      {
        "texto": "Reemplazar la prueba de confirmación",
        "correcta": false,
        "explicacion": "Incorrecto. La confirmación verifica correcciones; la retrospectiva mejora procesos."
      },
      {
        "texto": "Mejorar la base de prueba y la cooperación entre desarrollo y prueba",
        "correcta": true,
        "explicacion": "Correcto. El syllabus identifica ambos beneficios y destaca el aprendizaje de equipo."
      }
    ],
    "nota": "El syllabus identifica ambos beneficios y destaca el aprendizaje de equipo.",
    "objetivo": "FL-2.1.6"
  },
  {
    "id": "ctfl-e10-q12",
    "enunciado": "Una aplicación de pedidos intercambia datos con una pasarela externa de pago y un servicio externo de inventario. El objetivo principal es comprobar las interfaces y el intercambio entre esos sistemas. ¿Qué nivel de prueba corresponde?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": true,
        "explicacion": "Correcto. La integración de sistemas se centra en las interfaces del sistema sujeto a prueba con otros sistemas y servicios externos."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "Incorrecto. Componente prueba elementos aislados."
      },
      {
        "texto": "Prueba de integración de componentes de una única aplicación",
        "correcta": false,
        "explicacion": "Incorrecto. El supuesto destaca sistemas externos, no componentes internos."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. La aceptación se centra en necesidades de negocio y preparación para el despliegue."
      }
    ],
    "nota": "La integración de sistemas se centra en las interfaces del sistema sujeto a prueba con otros sistemas y servicios externos.",
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e10-q13",
    "enunciado": "¿Cuál de los siguientes es un ejemplo de prueba no funcional?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Verificar que al hacer clic en \"Guardar\" se guarda el registro",
        "correcta": false,
        "explicacion": "No. Esa es una prueba funcional."
      },
      {
        "texto": "Medir el tiempo de respuesta del sistema con 10.000 usuarios concurrentes",
        "correcta": true,
        "explicacion": "Correcto. Medir el rendimiento bajo carga es una prueba no funcional."
      },
      {
        "texto": "Comprobar que la lógica de descuentos funciona correctamente",
        "correcta": false,
        "explicacion": "No. Es una prueba funcional de reglas de negocio."
      },
      {
        "texto": "Comprobar únicamente que los totales de un pedido coinciden con la regla funcional acordada",
        "correcta": false,
        "explicacion": "No. Se está verificando la corrección funcional de los totales; un criterio de aceptación también podría describir restricciones no funcionales."
      }
    ],
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e10-q14",
    "enunciado": "Una revisión reúne a negocio y técnicos para comprobar que requisitos documentados describen necesidades reales. ¿Qué beneficio proporciona?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.2, pp. 38–39; FL-3.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Apoya validación, comprensión compartida y confianza en el producto.",
        "correcta": true,
        "explicacion": "Correcto. La estática sirve tanto para verificación como para validación."
      },
      {
        "texto": "Demuestra que el código aún inexistente no tiene defectos.",
        "correcta": false,
        "explicacion": "Incorrecto. No permite concluirlo."
      },
      {
        "texto": "Sólo verifica convenciones de nombres.",
        "correcta": false,
        "explicacion": "Incorrecto. Puede evaluar necesidades, completitud y consistencia."
      },
      {
        "texto": "Elimina comunicación con implicados.",
        "correcta": false,
        "explicacion": "Incorrecto. Mejorarla es una ventaja."
      }
    ],
    "nota": "La estática sirve tanto para verificación como para validación.",
    "objetivo": "FL-3.1.2"
  },
  {
    "id": "ctfl-e10-q15",
    "enunciado": "Un documento extenso se divide para revisar una parte en cada aplicación del proceso genérico. ¿Es compatible con el syllabus?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No, debe cubrirse todo en una reunión.",
        "correcta": false,
        "explicacion": "Incorrecto. Se admite revisar por partes."
      },
      {
        "texto": "No, sólo puede aplicarse una vez por proyecto.",
        "correcta": false,
        "explicacion": "Incorrecto. Puede repetirse para completar un producto."
      },
      {
        "texto": "Sí, pero sólo si se eliminan criterios de salida.",
        "correcta": false,
        "explicacion": "Incorrecto. No se establece esa condición."
      },
      {
        "texto": "Sí, el proceso es flexible y puede invocarse varias veces para completar el producto.",
        "correcta": true,
        "explicacion": "Correcto. El nivel de formalidad determina las tareas necesarias."
      }
    ],
    "nota": "El nivel de formalidad determina las tareas necesarias.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e10-q16",
    "enunciado": "Una revisión debe producir métricas que permitan mejorar el propio proceso y encontrar el máximo número de anomalías. ¿Qué modalidad es más adecuada?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisión guiada.",
        "correcta": false,
        "explicacion": "Incorrecto. La dirige el autor y tiene diversos objetivos posibles."
      },
      {
        "texto": "Revisión técnica.",
        "correcta": false,
        "explicacion": "Incorrecto. Busca consenso y decisiones técnicas; inspección es más formal."
      },
      {
        "texto": "Inspección.",
        "correcta": true,
        "explicacion": "Correcto. Su objetivo principal es encontrar el máximo de anomalías y recopila métricas."
      },
      {
        "texto": "Revisión informal.",
        "correcta": false,
        "explicacion": "Incorrecto. No exige proceso completo ni salida formal."
      }
    ],
    "nota": "Su objetivo principal es encontrar el máximo de anomalías y recopila métricas.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e10-q17",
    "enunciado": "¿Cuál de estas asignaciones de responsabilidades es correcta?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisor: decide necesariamente las acciones correctoras de todos; líder: sólo escribe actas.",
        "correcta": false,
        "explicacion": "Incorrecto. Revisor examina producto y líder asume responsabilidad general."
      },
      {
        "texto": "Gestor: decide qué revisar y proporciona recursos; líder: organiza la revisión y selecciona participantes.",
        "correcta": true,
        "explicacion": "Correcto. Son responsabilidades distintas según el apartado 3.2.3."
      },
      {
        "texto": "Gestor: registra anomalías; escriba: asigna recursos.",
        "correcta": false,
        "explicacion": "Incorrecto. Las funciones están invertidas."
      },
      {
        "texto": "Moderador: crea y corrige el producto; autor: facilita reuniones.",
        "correcta": false,
        "explicacion": "Incorrecto. Son responsabilidades invertidas."
      }
    ],
    "nota": "Son responsabilidades distintas según el apartado 3.2.3.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e10-q18",
    "enunciado": "Una herramienta detecta una discrepancia entre número de parámetros de una interfaz y su especificación sin ejecutar software. ¿Por qué complementa a la dinámica?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.3, pp. 39–40; FL-3.1.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Puede identificar directamente defectos de interfaz antes de que se manifiesten mediante fallos durante ejecución.",
        "correcta": true,
        "explicacion": "Correcto. La estática identifica defectos; la dinámica puede provocar fallos que se investigan."
      },
      {
        "texto": "Debe ejecutar obligatoriamente todos los caminos.",
        "correcta": false,
        "explicacion": "Incorrecto. No requiere ejecución del objeto."
      },
      {
        "texto": "Demuestra que no hay otros defectos de interfaz.",
        "correcta": false,
        "explicacion": "Incorrecto. No demuestra ausencia de defectos."
      },
      {
        "texto": "Sólo tiene valor si ya se observó un fallo en producción.",
        "correcta": false,
        "explicacion": "Incorrecto. Puede aplicarse tempranamente."
      }
    ],
    "nota": "La estática identifica defectos; la dinámica puede provocar fallos que se investigan.",
    "objetivo": "FL-3.1.3"
  },
  {
    "id": "ctfl-e10-q19",
    "enunciado": "¿A qué familia de técnicas pertenece la prueba de rama?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Caja negra",
        "correcta": false,
        "explicacion": "Incorrecto. La caja negra deriva pruebas de la especificación sin usar la estructura interna."
      },
      {
        "texto": "Caja blanca",
        "correcta": true,
        "explicacion": "Correcto. La prueba de rama usa la estructura interna del código y su flujo de control."
      },
      {
        "texto": "Basada en la experiencia",
        "correcta": false,
        "explicacion": "Incorrecto. La experiencia no es su base definitoria."
      },
      {
        "texto": "Basada en la colaboración",
        "correcta": false,
        "explicacion": "Incorrecto. La colaboración es otro enfoque de diseño de pruebas."
      }
    ],
    "nota": "La prueba de rama usa la estructura interna del código y su flujo de control.",
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e10-q20",
    "enunciado": "Un campo de lecturas de un sensor recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -50, válido de -50 a 50 inclusive y mayor que 50. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: -51, 0, 51; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "-50, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "-51, 0, 51",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por -51, 0 y 51, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "-51, -50, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "-51, 0",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e10-q21",
    "enunciado": "Un campo de lecturas de un sensor recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -50, válido de -50 a 50 inclusive y mayor que 50. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: -51, -50, 50, 51; todos los valores frontera.",
    "opciones": [
      {
        "texto": "-51, 0, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera -50, 50."
      },
      {
        "texto": "-51, -50, 0, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 0 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "-51, -50, 50, 51",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son -51, -50, 50, 51. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "-50, -49, 49, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: -51, 51."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e10-q22",
    "enunciado": "Un campo de lecturas de un sensor recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -50, válido de -50 a 50 inclusive y mayor que 50. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: -52, -51, -50, -49, 49, 50, 51, 52; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "-51, -50, -49, 49, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: -52, 52."
      },
      {
        "texto": "-51, -50, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos -52, -49, 49, 52."
      },
      {
        "texto": "-50, -49, 49, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan -52, -51, 51, 52."
      },
      {
        "texto": "-52, -51, -50, -49, 49, 50, 51, 52",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son -51, -50, 50, 51. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es -52, -51, -50, -49, 49, 50, 51, 52."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e10-q23",
    "enunciado": "Un servicio de suscripciones aplica una tabla minimizada. Condiciones (en este orden): tarjeta válida, premium, región soportada. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: --F → rechazar región; R2: F-V → solicitar tarjeta; R3: VVV → activar premium; R4: VFV → activar básico. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): VVF, FVV, VFV. ¿Cuál de los siguientes vectores añadiría la cobertura de una regla aún no practicada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. Reglas ya cubiertas: R1, R2, R4.",
    "opciones": [
      {
        "texto": "VVV",
        "correcta": true,
        "explicacion": "Correcto. VVV practica R3, aún no cubierta."
      },
      {
        "texto": "FVF",
        "correcta": false,
        "explicacion": "Incorrecto. FVF practica R1, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "FFV",
        "correcta": false,
        "explicacion": "Incorrecto. FFV practica R2, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "VFV",
        "correcta": false,
        "explicacion": "Incorrecto. VFV practica R4, ya cubierta por los casos ejecutados."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e10-q24",
    "enunciado": "Sistema de incidencias. Estados: Abierto, EnProceso, Resuelto, Cerrado. Estado inicial: Abierto; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Abierto — asignar → EnProceso; EnProceso — resolver → Resuelto; Resuelto — reabrir → Abierto; Resuelto — cerrar → Cerrado. No existen otras transiciones válidas. Caso ejecutado: asignar, resolver, reabrir, asignar, resolver, cerrar. ¿Qué fracción de las transiciones válidas únicas cubre el caso?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 4.",
    "opciones": [
      {
        "texto": "3/4",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican 4 de 4 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      },
      {
        "texto": "2/4",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican 4 de 4 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      },
      {
        "texto": "4/4",
        "correcta": true,
        "explicacion": "Correcto. Se practican 4 de 4 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      },
      {
        "texto": "1/4",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican 4 de 4 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e10-q25",
    "enunciado": "¿Cuál es una limitación de la cobertura de rama del 100 %?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "varianteDe": "que-cobertura-es-mas-fuerte-subsume-a-la-otra",
    "opciones": [
      {
        "texto": "No puede alcanzar cobertura de sentencia completa",
        "correcta": false,
        "explicacion": "Incorrecto. El 100 % de rama garantiza el 100 % de sentencia."
      },
      {
        "texto": "Sólo practica las ramas falsas",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican todas las ramas condicionales."
      },
      {
        "texto": "No garantiza haber recorrido todos los caminos posibles del código",
        "correcta": true,
        "explicacion": "Correcto. Las combinaciones y secuencias de ramas que forman caminos pueden no haberse recorrido todas."
      },
      {
        "texto": "No practica las transferencias incondicionales",
        "correcta": false,
        "explicacion": "Incorrecto. El 100 % de rama incluye las transferencias incondicionales."
      }
    ],
    "nota": "Las combinaciones y secuencias de ramas que forman caminos pueden no haberse recorrido todas.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e10-q26",
    "enunciado": "¿Qué competencias favorecen la eficacia de la prueba exploratoria según el programa de estudio?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo saber repetir un guion sin desviarse",
        "correcta": false,
        "explicacion": "Incorrecto. La exploración requiere aprender y adaptar el diseño."
      },
      {
        "texto": "Sólo saber medir tiempo de ejecución",
        "correcta": false,
        "explicacion": "Incorrecto. Medir tiempos no sustituye las competencias descritas."
      },
      {
        "texto": "No conocer el dominio para evitar cualquier expectativa",
        "correcta": false,
        "explicacion": "Incorrecto. Conocer el dominio ayuda al probador."
      },
      {
        "texto": "Experiencia, conocimiento del dominio, capacidad analítica, curiosidad y creatividad",
        "correcta": true,
        "explicacion": "Correcto. El syllabus destaca esas competencias para explorar y aprender eficazmente."
      }
    ],
    "nota": "El syllabus destaca esas competencias para explorar y aprender eficazmente.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e10-q27",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como usuario quiero programar avisos según mis preferencias. Criterios de aceptación: C1: aviso activo y hora válida → guardar aviso; C2: aviso activo y hora no válida → rechazar y explicar el error; C3: aviso desactivado → guardar preferencia sin programar aviso. La suite contiene casos correctos para C1, C2. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "aviso activo y hora válida → guardar aviso",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      },
      {
        "texto": "aviso desactivado → programar aviso",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C3: guardar preferencia sin programar aviso."
      },
      {
        "texto": "aviso desactivado → guardar preferencia sin programar aviso",
        "correcta": true,
        "explicacion": "Correcto. Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "aviso activo y hora no válida → rechazar y explicar el error",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      }
    ],
    "nota": "Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e10-q28",
    "enunciado": "Una misma sentencia ejecutable se ejecuta diez veces. ¿Cómo se cuenta en la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Como diez sentencias diferentes",
        "correcta": false,
        "explicacion": "Incorrecto. Se cuentan sentencias distintas, no el número de ejecuciones."
      },
      {
        "texto": "Como cero si no falla",
        "correcta": false,
        "explicacion": "Incorrecto. La detección de un fallo no es necesaria para cubrir una sentencia."
      },
      {
        "texto": "Como diez defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La métrica no cuenta defectos."
      },
      {
        "texto": "Como una sentencia practicada",
        "correcta": true,
        "explicacion": "Correcto. La sentencia ya fue practicada; repetir su ejecución no añade otra sentencia cubierta."
      }
    ],
    "nota": "La sentencia ya fue practicada; repetir su ejecución no añade otra sentencia cubierta.",
    "objetivo": "FL-4.3.1"
  },
  {
    "id": "ctfl-e10-q29",
    "enunciado": "¿Cuál de los siguientes es un riesgo de proyecto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-riesgo-de-proyecto",
    "opciones": [
      {
        "texto": "La aplicación no es lo bastante fiable",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto (fiabilidad)."
      },
      {
        "texto": "El cronograma del proyecto se retrasa por falta de recursos",
        "correcta": true,
        "explicacion": "Correcto. Los retrasos y la falta de recursos son riesgos de proyecto: afectan a la planificación y ejecución."
      },
      {
        "texto": "El sistema no cumple los requisitos de rendimiento",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto."
      },
      {
        "texto": "Los usuarios tienen problemas de accesibilidad",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e10-q30",
    "enunciado": "Según las categorías de métricas del apartado 5.3.1 del syllabus, ¿cuál es una métrica de cobertura?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-avance-de-la-prueba",
    "opciones": [
      {
        "texto": "Número de defectos abiertos",
        "correcta": false,
        "explicacion": "Incorrecto. Es una métrica de defectos."
      },
      {
        "texto": "Disponibilidad del sistema",
        "correcta": false,
        "explicacion": "Incorrecto. Es una métrica de calidad de producto."
      },
      {
        "texto": "Cobertura de rama alcanzada",
        "correcta": true,
        "explicacion": "Correcto. Es una medida de cobertura de código."
      },
      {
        "texto": "Horas-persona de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Es una medida de esfuerzo de prueba."
      }
    ],
    "nota": "Es una medida de cobertura de código.",
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e10-q31",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 2, 7 y 12 horas-persona, respectivamente. Hay 6 tareas independientes, cada una con esas mismas estimaciones, que se ejecutarán íntegramente. ¿Cuál es el esfuerzo total estimado en horas-persona con la versión ponderada de tres puntos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "E por tarea = (2 + 4 × 7 + 12)/6 = 7; esfuerzo total = 7 × 6 = 42 horas-persona.",
    "opciones": [
      {
        "texto": "7",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 7 no corresponde al procedimiento indicado. E por tarea = (2 + 4 × 7 + 12)/6 = 7; esfuerzo total = 7 × 6 = 42 horas-persona."
      },
      {
        "texto": "42",
        "correcta": true,
        "explicacion": "Correcto. E por tarea = (2 + 4 × 7 + 12)/6 = 7; esfuerzo total = 7 × 6 = 42 horas-persona."
      },
      {
        "texto": "36",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 36 no corresponde al procedimiento indicado. E por tarea = (2 + 4 × 7 + 12)/6 = 7; esfuerzo total = 7 × 6 = 42 horas-persona."
      },
      {
        "texto": "48",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 48 no corresponde al procedimiento indicado. E por tarea = (2 + 4 × 7 + 12)/6 = 7; esfuerzo total = 7 × 6 = 42 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e10-q32",
    "enunciado": "Se aplica priorización basada en cobertura total (mayor número de requisitos cubiertos primero). Casos: A: cubre {1, 2, 3, 4, 5}, depende de B; B: cubre {2}, sin dependencias; C: cubre {1, 3, 6, 7}, sin dependencias; D: cubre {4, 5, 6}, sin dependencias. Casos ya ejecutados: B. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "A tiene 5 requisitos cubiertos; el máximo entre los casos disponibles es 5 (A).",
    "opciones": [
      {
        "texto": "A",
        "correcta": true,
        "explicacion": "Correcto. A tiene 5 requisitos cubiertos; el máximo entre los casos disponibles es 5 (A)."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B ya se ejecutó y no está pendiente."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 4 requisitos cubiertos; el máximo entre los casos disponibles es 5 (A)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 3 requisitos cubiertos; el máximo entre los casos disponibles es 5 (A)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e10-q33",
    "enunciado": "En el modelo de pirámide con componente, integración y E2E, ¿qué pruebas suelen situarse en la capa superior y en menor cantidad?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pruebas E2E",
        "correcta": true,
        "explicacion": "Correcto. Las pruebas E2E suelen ser complejas y más lentas, pero abarcan gran parte de la funcionalidad; suelen necesitarse menos."
      },
      {
        "texto": "Pruebas unitarias",
        "correcta": false,
        "explicacion": "No. Las unitarias están en la base, en mayor cantidad."
      },
      {
        "texto": "Pruebas estáticas",
        "correcta": false,
        "explicacion": "No. La pirámide describe niveles de prueba dinámica, no estática."
      },
      {
        "texto": "Pruebas de API",
        "correcta": false,
        "explicacion": "No. En esta variante se pregunta por pruebas E2E, que pueden utilizar interfaces diferentes, incluida una API; API no identifica por sí sola el nivel."
      }
    ],
    "objetivo": "FL-5.1.6"
  },
  {
    "id": "ctfl-e10-q34",
    "enunciado": "Un responsable quiere documentar alcance, restricciones, riesgos, recursos, enfoque y calendario de las pruebas, así como comunicarlo a los implicados. ¿Qué producto de trabajo responde mejor a este objetivo?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.1, p. 60; FL-5.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Informe de defecto",
        "correcta": false,
        "explicacion": "Incorrecto. Describe una anomalía individual."
      },
      {
        "texto": "Plan de prueba",
        "correcta": true,
        "explicacion": "Correcto. El plan de prueba documenta objetivos, medios, enfoque y calendario y facilita la comunicación."
      },
      {
        "texto": "Un caso de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Describe una prueba específica, no la planificación global."
      },
      {
        "texto": "Informe de compleción de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Resume una etapa finalizada."
      }
    ],
    "nota": "El plan de prueba documenta objetivos, medios, enfoque y calendario y facilita la comunicación.",
    "objetivo": "FL-5.1.1"
  },
  {
    "id": "ctfl-e10-q35",
    "enunciado": "En un análisis cuantitativo, el nivel de un riesgo de producto es de 450 euros y su probabilidad es del 10 %. ¿Cuál es el impacto económico estimado si se materializa, en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "45",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 45 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 450/0,1 = 4500 euros."
      },
      {
        "texto": "4500",
        "correcta": true,
        "explicacion": "Correcto. Impacto = nivel/probabilidad = 450/0,1 = 4500 euros."
      },
      {
        "texto": "450",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 450 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 450/0,1 = 4500 euros."
      },
      {
        "texto": "45000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 45000 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 450/0,1 = 4500 euros."
      }
    ],
    "nota": "Impacto = nivel/probabilidad = 450/0,1 = 4500 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e10-q36",
    "enunciado": "¿Cuál de las siguientes condiciones es un ejemplo de criterio de salida para la ejecución de un nivel de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.3, p. 61; FL-5.1.3 (K2). Contrastado con CTFL v4.0.1, §5.1.3, p. 49.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que la base de prueba esté disponible para iniciar la ejecución",
        "correcta": false,
        "explicacion": "No. En este contexto es una precondición para empezar: un criterio de entrada."
      },
      {
        "texto": "Que se alcance el nivel de cobertura definido",
        "correcta": true,
        "explicacion": "Correcto. Es un resultado que puede exigirse antes de dar la actividad por completada. Los umbrales de cobertura y de defectos pendientes se fijan para ese nivel; no todos los niveles tienen los mismos criterios."
      },
      {
        "texto": "Que haya un entorno de prueba listo para iniciar la ejecución",
        "correcta": false,
        "explicacion": "No. La disponibilidad del entorno al comienzo es un criterio de entrada."
      },
      {
        "texto": "Que los datos necesarios para iniciar la ejecución estén disponibles",
        "correcta": false,
        "explicacion": "No. La disponibilidad de los datos al comienzo es un criterio de entrada."
      }
    ],
    "objetivo": "FL-5.1.3"
  },
  {
    "id": "ctfl-e10-q37",
    "enunciado": "¿Qué aportación del probador corresponde a la planificación de la entrega en un ciclo iterativo?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.2, pp. 60–61; FL-5.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Cerrar automáticamente todas las incidencias",
        "correcta": false,
        "explicacion": "Incorrecto. No es la contribución descrita para esta actividad."
      },
      {
        "texto": "Eliminar los criterios de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Se colabora para que los criterios sean comprobables."
      },
      {
        "texto": "Ejecutar exclusivamente pruebas unitarias",
        "correcta": false,
        "explicacion": "Incorrecto. El alcance de planificación no se limita a ese nivel."
      },
      {
        "texto": "Participar en riesgos, estimación de esfuerzo de las historias y definición del enfoque de prueba de la entrega",
        "correcta": true,
        "explicacion": "Correcto. La planificación de entrega anticipa el lanzamiento y establece la base del enfoque de prueba."
      }
    ],
    "nota": "La planificación de entrega anticipa el lanzamiento y establece la base del enfoque de prueba.",
    "objetivo": "FL-5.1.2"
  },
  {
    "id": "ctfl-e10-q38",
    "enunciado": "Durante revisiones distribuidas se necesita facilitar intercambio de información entre los implicados. ¿Qué categoría cubre específicamente esa función?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramientas de colaboración.",
        "correcta": true,
        "explicacion": "Correcto. Facilitan comunicación."
      },
      {
        "texto": "Herramientas de ejecución y cobertura.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan ejecutar pruebas y medir cobertura."
      },
      {
        "texto": "Herramientas de pruebas no funcionales de carga.",
        "correcta": false,
        "explicacion": "Incorrecto. Apoyan pruebas de carga."
      },
      {
        "texto": "Herramientas de diseño e implementación.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan generación de casos y datos."
      }
    ],
    "nota": "Facilitan comunicación.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e10-q39",
    "enunciado": "¿Cuál es un riesgo potencial de depender de una herramienta comercial de automatización?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Reducir trabajo repetitivo.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Acceder con facilidad a datos agregados.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Aumentar repetibilidad.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Que el proveedor retire el producto o deje de proporcionar soporte adecuado.",
        "correcta": true,
        "explicacion": "Correcto. El syllabus señala la dependencia del proveedor y su continuidad."
      }
    ],
    "nota": "El syllabus señala la dependencia del proveedor y su continuidad.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e10-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos ejemplos describe expresamente el syllabus como herramientas de apoyo a la prueba, dependiendo de su uso?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "seleccionar": 2,
    "opciones": [
      {
        "texto": "Hoja de cálculo utilizada para apoyar actividades de prueba.",
        "correcta": true,
        "explicacion": "Correcto. El catálogo la menciona expresamente en contexto."
      },
      {
        "texto": "Herramienta de contenerización para normalizar despliegues de entornos de prueba.",
        "correcta": true,
        "explicacion": "Correcto. Apoya escalabilidad y normalización."
      },
      {
        "texto": "Sistema de nómina usado exclusivamente para pagar salarios sin relación con las pruebas.",
        "correcta": false,
        "explicacion": "Incorrecto. En ese supuesto no apoya la prueba."
      },
      {
        "texto": "Editor de imágenes usado únicamente en una campaña publicitaria ajena al producto probado.",
        "correcta": false,
        "explicacion": "Incorrecto. En ese uso no apoya prueba."
      },
      {
        "texto": "Correo usado exclusivamente en una actividad ajena al proyecto y a sus pruebas.",
        "correcta": false,
        "explicacion": "Incorrecto. La función descrita no apoya prueba."
      }
    ],
    "nota": "El catálogo la menciona expresamente en contexto. Apoya escalabilidad y normalización.",
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
