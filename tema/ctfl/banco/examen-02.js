/* Banco migrado del examen de práctica 2. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e02-q01",
    "enunciado": "¿Cuál de los siguientes NO figura entre los objetivos de prueba característicos de CTFL?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Evaluar productos de trabajo",
        "correcta": false,
        "explicacion": "Incorrecto. Evaluar requisitos, diseños o código es un objetivo."
      },
      {
        "texto": "Proporcionar información para decisiones informadas",
        "correcta": false,
        "explicacion": "Incorrecto. Informar a los implicados es un objetivo."
      },
      {
        "texto": "Garantizar que no quede ningún defecto",
        "correcta": true,
        "explicacion": "Correcto. La prueba no puede garantizar la ausencia total de defectos."
      },
      {
        "texto": "Validar que el objeto funciona como esperan los implicados",
        "correcta": false,
        "explicacion": "Incorrecto. La validación de expectativas de los implicados es un objetivo."
      }
    ],
    "nota": "La prueba no puede garantizar la ausencia total de defectos.",
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e02-q02",
    "enunciado": "¿Cómo distingue CTFL el aseguramiento de la calidad (AC) del control de calidad (CC) mediante la prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.2, p. 18; FL-1.2.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "AC es preventivo y orientado a procesos; la prueba es una forma correctiva de CC orientada al producto",
        "correcta": true,
        "explicacion": "Correcto. Los resultados de prueba pueden alimentar tanto la corrección de defectos como la mejora de procesos."
      },
      {
        "texto": "AC sólo ejecuta pruebas; CC sólo mejora procesos",
        "correcta": false,
        "explicacion": "Incorrecto. Los enfoques están invertidos."
      },
      {
        "texto": "La prueba y AC son términos equivalentes",
        "correcta": false,
        "explicacion": "Incorrecto. Están relacionados, pero no son lo mismo."
      },
      {
        "texto": "AC sólo es responsabilidad del equipo de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. AC es responsabilidad de todas las personas que participan en el proyecto."
      }
    ],
    "nota": "Los resultados de prueba pueden alimentar tanto la corrección de defectos como la mejora de procesos.",
    "objetivo": "FL-1.2.2"
  },
  {
    "id": "ctfl-e02-q03",
    "enunciado": "Una persona copia equivocadamente un valor de una especificación al código. La constante incorrecta sólo afecta a pedidos internacionales; los pedidos nacionales funcionan. ¿Qué afirmación es correcta?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El defecto sólo existe cuando un pedido falla",
        "correcta": false,
        "explicacion": "Incorrecto. El defecto existe en el producto de trabajo aunque no se manifieste."
      },
      {
        "texto": "La constante incorrecta es el error humano",
        "correcta": false,
        "explicacion": "Incorrecto. El error es la acción equivocada."
      },
      {
        "texto": "Los pedidos nacionales correctos demuestran que no hay defecto",
        "correcta": false,
        "explicacion": "Incorrecto. Una ejecución correcta no demuestra ausencia de defectos."
      },
      {
        "texto": "Copiar mal es el error, la constante incorrecta es el defecto y puede causar un fallo en ciertas condiciones",
        "correcta": true,
        "explicacion": "Correcto. Algunos defectos sólo provocan fallos bajo determinadas condiciones."
      }
    ],
    "nota": "Algunos defectos sólo provocan fallos bajo determinadas condiciones.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e02-q04",
    "enunciado": "Un conjunto de regresión se ejecuta en cada integración y detecta pocas clases nuevas de defecto. ¿Qué decisión es coherente con el principio de que las pruebas se desgastan?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar toda regresión repetida",
        "correcta": false,
        "explicacion": "Incorrecto. La repetición puede seguir siendo beneficiosa para regresión."
      },
      {
        "texto": "Mantener las regresiones útiles y revisar datos y casos o añadir otros para descubrir defectos nuevos",
        "correcta": true,
        "explicacion": "Correcto. Actualizar y ampliar las pruebas combate el desgaste sin perder la protección de regresión."
      },
      {
        "texto": "Dejar de probar al alcanzar varios pases consecutivos",
        "correcta": false,
        "explicacion": "Incorrecto. No detectar nuevos defectos no garantiza ausencia de defectos."
      },
      {
        "texto": "Repetir exclusivamente esos casos hasta demostrar ausencia de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La repetición no permite demostrar ausencia de defectos."
      }
    ],
    "nota": "Actualizar y ampliar las pruebas combate el desgaste sin perder la protección de regresión.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e02-q05",
    "enunciado": "Se verifican todos los requisitos especificados, se corrigen los defectos encontrados y aun así el producto no ayuda a lograr el objetivo de negocio del cliente. ¿Qué falta considerar?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Validar si satisface necesidades y expectativas de los implicados",
        "correcta": true,
        "explicacion": "Correcto. La falacia de la ausencia de defectos consiste en esperar que la verificación asegure el éxito; también se necesita validación."
      },
      {
        "texto": "Medir exclusivamente líneas de código",
        "correcta": false,
        "explicacion": "Incorrecto. Una medida estructural no sustituye la validación."
      },
      {
        "texto": "Demostrar ausencia total de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. No se puede garantizar esa ausencia."
      },
      {
        "texto": "Eliminar la verificación de requisitos",
        "correcta": false,
        "explicacion": "Incorrecto. Verificación y validación son complementarias."
      }
    ],
    "nota": "La falacia de la ausencia de defectos consiste en esperar que la verificación asegure el éxito; también se necesita validación.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e02-q06",
    "enunciado": "¿En qué actividad del proceso de prueba se identifican las condiciones de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.1, pp. 21–22; FL-1.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación de la prueba",
        "correcta": false,
        "explicacion": "No. La planificación define objetivos y enfoque; identificar condiciones a partir de la base corresponde principalmente al análisis."
      },
      {
        "texto": "Análisis de la prueba",
        "correcta": true,
        "explicacion": "Correcto. En el análisis de la prueba se examina la base de prueba y se identifican las condiciones de prueba (qué hay que probar)."
      },
      {
        "texto": "Implementación de la prueba",
        "correcta": false,
        "explicacion": "No. En implementación se preparan productos para ejecutar. Aunque las actividades pueden solaparse, definir condiciones es propio del análisis."
      },
      {
        "texto": "Ejecución de la prueba",
        "correcta": false,
        "explicacion": "No. En la ejecución se ejecutan los casos de prueba y se comparan resultados con los esperados."
      }
    ],
    "objetivo": "FL-1.4.1"
  },
  {
    "id": "ctfl-e02-q07",
    "enunciado": "¿Cuál es una ventaja potencial de incorporar a una persona probadora ajena al equipo que creó el producto de trabajo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Garantiza encontrar todos los defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Ningún grado de independencia garantiza exhaustividad."
      },
      {
        "texto": "Elimina la necesidad de conocer el dominio",
        "correcta": false,
        "explicacion": "Incorrecto. La independencia no sustituye a la familiaridad."
      },
      {
        "texto": "Puede reconocer defectos diferentes y cuestionar las suposiciones del autor",
        "correcta": true,
        "explicacion": "Correcto. Las diferentes perspectivas y sesgos ayudan a identificar otros tipos de problemas."
      },
      {
        "texto": "Obliga a que toda la comunicación sea formal",
        "correcta": false,
        "explicacion": "Incorrecto. El formato de comunicación depende del contexto."
      }
    ],
    "nota": "Las diferentes perspectivas y sesgos ayudan a identificar otros tipos de problemas.",
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e02-q08",
    "enunciado": "¿Qué nivel tiene como objetivo principal validar necesidades de negocio y demostrar preparación para el despliegue?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La prueba de sistema verifica el comportamiento global del sistema frente a sus especificaciones técnicas/funcionales."
      },
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": false,
        "explicacion": "No. Este nivel se centra en interfaces con sistemas y servicios externos."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": true,
        "explicacion": "Correcto. La aceptación se concentra en validación y preparación para despliegue. Incluye aceptación de usuario, operativa, contractual y de regulación, alfa y beta."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La prueba de componente verifica un componente aislado en el nivel más bajo, no las necesidades de negocio."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e02-q09",
    "enunciado": "¿Cuál es una buena práctica de prueba aplicable independientemente del modelo de ciclo de vida elegido?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.2, pp. 29–30; FL-2.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Todos los niveles de prueba tienen objetivos idénticos",
        "correcta": false,
        "explicacion": "Incorrecto. Los niveles tienen objetivos específicos distintos para evitar redundancia."
      },
      {
        "texto": "El análisis y diseño de prueba de un nivel empiezan durante la actividad de desarrollo correspondiente",
        "correcta": true,
        "explicacion": "Correcto. La prueba temprana incluye análisis y diseño durante la fase correspondiente."
      },
      {
        "texto": "Los probadores revisan borradores únicamente tras terminar la codificación",
        "correcta": false,
        "explicacion": "Incorrecto. Se participa en las revisiones tan pronto están disponibles los borradores."
      },
      {
        "texto": "Sólo los modelos secuenciales necesitan control de calidad de las actividades de desarrollo",
        "correcta": false,
        "explicacion": "Incorrecto. Cada actividad de desarrollo debe tener una actividad de prueba correspondiente."
      }
    ],
    "nota": "La prueba temprana incluye análisis y diseño durante la fase correspondiente.",
    "objetivo": "FL-2.1.2"
  },
  {
    "id": "ctfl-e02-q10",
    "enunciado": "¿Cuál de las siguientes es una desventaja o riesgo de DevOps?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.4, pp. 30–31; FL-2.1.4 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-desventaja-o-riesgo-de-devops",
    "opciones": [
      {
        "texto": "Retroalimentación rápida sobre calidad del código",
        "correcta": false,
        "explicacion": "No es un riesgo, es una ventaja clave de DevOps."
      },
      {
        "texto": "Introducir y mantener herramientas de CI/CD y dedicar recursos a automatización",
        "correcta": true,
        "explicacion": "Correcto. El syllabus menciona definir el canal de entrega, introducir y mantener herramientas y dedicar recursos al establecimiento y mantenimiento de la automatización."
      },
      {
        "texto": "Automatización de pruebas repetitivas",
        "correcta": false,
        "explicacion": "No. Reducir las pruebas manuales repetitivas es una ventaja; mantener la automatización sí puede ser un desafío."
      },
      {
        "texto": "Mayor visibilidad de características de calidad no funcionales",
        "correcta": false,
        "explicacion": "No es un riesgo, es una ventaja: DevOps da mayor visibilidad de la calidad no funcional."
      }
    ],
    "objetivo": "FL-2.1.4"
  },
  {
    "id": "ctfl-e02-q11",
    "enunciado": "Se corrige un fallo del buscador. El equipo quiere comprobar la búsqueda que fallaba y también que las búsquedas que ya funcionaban en el mismo módulo siguen funcionando. ¿Qué actividades corresponden respectivamente?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Regresión y confirmación",
        "correcta": false,
        "explicacion": "Incorrecto. La confirmación comprueba el defecto original; la regresión los efectos adversos del cambio."
      },
      {
        "texto": "Aceptación y prueba de carga",
        "correcta": false,
        "explicacion": "Incorrecto. No describe esas finalidades."
      },
      {
        "texto": "Confirmación y regresión",
        "correcta": true,
        "explicacion": "Correcto. Los efectos adversos pueden aparecer incluso en el componente modificado."
      },
      {
        "texto": "Dos niveles de prueba obligatoriamente distintos",
        "correcta": false,
        "explicacion": "Incorrecto. Ambas pueden realizarse en el mismo nivel."
      }
    ],
    "nota": "Los efectos adversos pueden aparecer incluso en el componente modificado.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e02-q12",
    "enunciado": "¿Cuál de los siguientes tipos de prueba evalúa \"lo bien que se comporta el sistema\"?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba funcional",
        "correcta": false,
        "explicacion": "No. La prueba funcional valida QUÉ hace el sistema (funciones buscadas), no cómo de bien se comporta."
      },
      {
        "texto": "Prueba no funcional",
        "correcta": true,
        "explicacion": "Correcto. La prueba no funcional evalúa cómo se comporta el sistema: rendimiento, usabilidad, fiabilidad, seguridad, etc."
      },
      {
        "texto": "Prueba de caja blanca",
        "correcta": false,
        "explicacion": "No. Caja blanca describe la base estructural de las pruebas, no la característica no funcional evaluada."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación es un nivel de prueba que también puede incluir objetivos no funcionales."
      }
    ],
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e02-q13",
    "enunciado": "Se migra una aplicación en operación a una nueva plataforma y se convierten sus datos. ¿Qué alcance es apropiado considerar para la prueba de mantenimiento?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.3.1, p. 36; FL-2.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo el código que se reescribió",
        "correcta": false,
        "explicacion": "Incorrecto. Pueden verse afectados datos, entorno y partes inalteradas."
      },
      {
        "texto": "Pruebas del nuevo entorno, del software modificado, de conversión de datos y de regresiones según impacto",
        "correcta": true,
        "explicacion": "Correcto. La migración del entorno y los datos desencadena pruebas de mantenimiento; el alcance depende del riesgo, tamaño y magnitud del cambio."
      },
      {
        "texto": "Sólo los casos de aceptación originales, sin cambios",
        "correcta": false,
        "explicacion": "Incorrecto. La selección debe considerar el impacto de la migración."
      },
      {
        "texto": "Ninguna prueba si no se añadieron funciones",
        "correcta": false,
        "explicacion": "Incorrecto. Una migración puede provocar fallos sin añadir prestaciones."
      }
    ],
    "nota": "La migración del entorno y los datos desencadena pruebas de mantenimiento; el alcance depende del riesgo, tamaño y magnitud del cambio.",
    "objetivo": "FL-2.3.1"
  },
  {
    "id": "ctfl-e02-q14",
    "enunciado": "¿Qué defecto suele ser más fácil o económico de encontrar mediante prueba estática?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.3, pp. 39–40; FL-3.1.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Incumplimiento de convenciones de nombres del código.",
        "correcta": true,
        "explicacion": "Correcto. Las desviaciones de estándares son un ejemplo del syllabus."
      },
      {
        "texto": "Tiempo de respuesta que excede el límite bajo carga.",
        "correcta": false,
        "explicacion": "Incorrecto. Medir tiempo real requiere ejecutar."
      },
      {
        "texto": "Consumo real de recursos excesivo durante un pico de tráfico.",
        "correcta": false,
        "explicacion": "Incorrecto. Depende de la ejecución."
      },
      {
        "texto": "Latencia observada superior al límite en una petición real.",
        "correcta": false,
        "explicacion": "Incorrecto. Requiere observar la ejecución."
      }
    ],
    "nota": "Las desviaciones de estándares son un ejemplo del syllabus.",
    "objetivo": "FL-3.1.3"
  },
  {
    "id": "ctfl-e02-q15",
    "enunciado": "El alcance y plazo ya están definidos. Se comprueba que todos tienen acceso al producto y entienden su rol. ¿Qué actividad se realiza?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación.",
        "correcta": false,
        "explicacion": "Incorrecto. Define alcance, esfuerzo y plazos."
      },
      {
        "texto": "Comunicación y análisis.",
        "correcta": false,
        "explicacion": "Incorrecto. Analiza anomalías identificadas."
      },
      {
        "texto": "Corrección y suministro de información.",
        "correcta": false,
        "explicacion": "Incorrecto. Sigue correcciones e informa resultados."
      },
      {
        "texto": "Inicio de la revisión.",
        "correcta": true,
        "explicacion": "Correcto. Prepara a participantes y asegura que dispongan de lo necesario."
      }
    ],
    "nota": "Prepara a participantes y asegura que dispongan de lo necesario.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e02-q16",
    "enunciado": "¿Qué rol decide qué se revisa y aporta personal y tiempo?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Moderador.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilita reuniones."
      },
      {
        "texto": "Revisor.",
        "correcta": false,
        "explicacion": "Incorrecto. Examina el producto e identifica anomalías."
      },
      {
        "texto": "Gestor.",
        "correcta": true,
        "explicacion": "Correcto. Decide el objeto y proporciona recursos."
      },
      {
        "texto": "Líder de la revisión.",
        "correcta": false,
        "explicacion": "Incorrecto. Organiza participantes, momento y lugar."
      }
    ],
    "nota": "Decide el objeto y proporciona recursos.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e02-q17",
    "enunciado": "El autor dirige una revisión para explicar un diseño y detectar anomalías. La revisión individual previa es opcional. ¿Qué tipo encaja?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba dinámica de sistema.",
        "correcta": false,
        "explicacion": "Incorrecto. Requiere ejecutar software y no es una revisión."
      },
      {
        "texto": "Revisión guiada (walkthrough).",
        "correcta": true,
        "explicacion": "Correcto. La dirige el autor y la revisión individual previa no es obligatoria."
      },
      {
        "texto": "Revisión técnica.",
        "correcta": false,
        "explicacion": "Incorrecto. La dirige un moderador y participan revisores cualificados."
      },
      {
        "texto": "Inspección.",
        "correcta": false,
        "explicacion": "Incorrecto. Sigue el proceso genérico completo."
      }
    ],
    "nota": "La dirige el autor y la revisión individual previa no es obligatoria.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e02-q18",
    "enunciado": "El equipo propone que la autora de un documento dirija la revisión guiada y actúe como escriba en una inspección posterior del mismo documento. ¿Qué asignaciones debe cambiar el equipo?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Solo la de escriba en la inspección.",
        "correcta": true,
        "explicacion": "Correcto. La autora dirige la revisión guiada, pero en la inspección otra persona debe actuar como escriba."
      },
      {
        "texto": "Solo la de quien dirige la revisión guiada.",
        "correcta": false,
        "explicacion": "Incorrecto. Dirigir la revisión guiada corresponde a la autora. Lo que debe cambiar es quién actúa como escriba en la inspección."
      },
      {
        "texto": "Ambas asignaciones.",
        "correcta": false,
        "explicacion": "Incorrecto. La propuesta ya cumple la regla de la revisión guiada, que dirige la autora."
      },
      {
        "texto": "Ninguna de las dos asignaciones.",
        "correcta": false,
        "explicacion": "Incorrecto. En la inspección, la autora del documento no puede actuar como escriba."
      }
    ],
    "nota": "La autora dirige la revisión guiada, pero no puede actuar como escriba en la inspección.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e02-q19",
    "enunciado": "¿Qué clasificación tienen las técnicas de prueba de partición de equivalencia, análisis del valor frontera, tabla de decisión y transición de estado?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Técnicas de caja blanca",
        "correcta": false,
        "explicacion": "No. Las de caja blanca se basan en la estructura interna (sentencias, ramas, condiciones)."
      },
      {
        "texto": "Técnicas basadas en la experiencia",
        "correcta": false,
        "explicacion": "No. La base principal de estas cuatro técnicas es el comportamiento especificado; las técnicas basadas en experiencia aprovechan conocimientos del probador. Pueden combinarse."
      },
      {
        "texto": "Técnicas de caja negra",
        "correcta": true,
        "explicacion": "Correcto. PE, AVF, tabla de decisión y transición de estado derivan sus casos de prueba de la especificación de comportamiento: son técnicas de caja negra."
      },
      {
        "texto": "Técnicas estructurales",
        "correcta": false,
        "explicacion": "No. \"Estructurales\" es sinónimo de caja blanca; estas técnicas son de especificación."
      }
    ],
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e02-q20",
    "enunciado": "Un formulario que valida edades recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 17, 41, 66; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "18, 65",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "17, 41, 66",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 17, 41 y 66, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "17, 18, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "17, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e02-q21",
    "enunciado": "Un formulario que valida edades recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 17, 18, 65, 66; todos los valores frontera.",
    "opciones": [
      {
        "texto": "17, 41, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 18, 65."
      },
      {
        "texto": "17, 18, 41, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 41 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "17, 18, 65, 66",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 17, 18, 65, 66. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "18, 19, 64, 65",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 17, 66."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e02-q22",
    "enunciado": "Un formulario que valida edades recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 16, 17, 18, 19, 64, 65, 66, 67; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "17, 18, 19, 64, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 16, 67."
      },
      {
        "texto": "17, 18, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 16, 19, 64, 67."
      },
      {
        "texto": "18, 19, 64, 65",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 16, 17, 66, 67."
      },
      {
        "texto": "16, 17, 18, 19, 64, 65, 66, 67",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 17, 18, 65, 66. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 16, 17, 18, 19, 64, 65, 66, 67."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e02-q23",
    "enunciado": "Un servicio tiene tres condiciones booleanas. A y B no pueden ser verdaderas simultáneamente; C es independiente. Condiciones (en este orden): A, B, C. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: FFF → denegar; R2: FFV → denegar; R3: FVF → revisar; R4: FVV → aceptar; R5: VFF → revisar; R6: VFV → aceptar. Las combinaciones no representadas son inviables. ¿Cuál es el número mínimo de casos de prueba para alcanzar el 100 % de cobertura de esta tabla?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 6. ",
    "opciones": [
      {
        "texto": "4",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla contiene 6 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      },
      {
        "texto": "8",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla contiene 6 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      },
      {
        "texto": "3",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla contiene 6 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      },
      {
        "texto": "6",
        "correcta": true,
        "explicacion": "Correcto. La tabla contiene 6 reglas factibles distintas; cada caso cubre una regla y no se requieren las combinaciones inviables ni volver a expandir las condiciones irrelevantes."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e02-q24",
    "enunciado": "Una suite alcanza el 100 % de cobertura de rama. ¿Qué afirmación está garantizada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Detectó todos los defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Practicar una rama no garantiza detectar un defecto."
      },
      {
        "texto": "Ejecutó cada sentencia ejecutable al menos una vez",
        "correcta": true,
        "explicacion": "Correcto. La cobertura de rama subsume a la de sentencia."
      },
      {
        "texto": "Ejecutó todos los caminos posibles",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de ramas no garantiza todos los caminos."
      },
      {
        "texto": "Probó todas las combinaciones de valores",
        "correcta": false,
        "explicacion": "Incorrecto. Cubrir todas las ramas no implica probar todos los datos."
      }
    ],
    "nota": "La cobertura de rama subsume a la de sentencia.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e02-q25",
    "enunciado": "Un probador consulta los defectos históricos de aplicaciones parecidas, identifica desajustes de parámetros y diseña pruebas específicamente para provocarlos. ¿Qué técnica describe mejor este enfoque?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.1, p. 53; FL-4.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de rama",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba de rama parte del flujo de control del código."
      },
      {
        "texto": "Predicción de errores",
        "correcta": true,
        "explicacion": "Correcto. La predicción de errores usa conocimiento de errores, defectos y fallos probables para orientar pruebas."
      },
      {
        "texto": "Prueba de tabla de decisión",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe una combinación sistemática de condiciones y acciones."
      },
      {
        "texto": "Análisis del valor frontera",
        "correcta": false,
        "explicacion": "Incorrecto. No se han identificado fronteras de particiones ordenadas."
      }
    ],
    "nota": "La predicción de errores usa conocimiento de errores, defectos y fallos probables para orientar pruebas.",
    "objetivo": "FL-4.4.1"
  },
  {
    "id": "ctfl-e02-q26",
    "enunciado": "En el contexto ágil, ¿quién participa en la creación de historias de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Solo los representantes de negocio",
        "correcta": false,
        "explicacion": "No. Si solo participa el negocio, se pierde la perspectiva de desarrollo y prueba."
      },
      {
        "texto": "Solo los desarrolladores",
        "correcta": false,
        "explicacion": "No. Las historias de usuario no se crean solo entre desarrolladores."
      },
      {
        "texto": "Representantes de negocio, desarrolladores y probadores (enfoque colaborativo)",
        "correcta": true,
        "explicacion": "Correcto. El enfoque colaborativo de equipo completo implica que negocio, desarrollo y prueba colaboran para escribir y concretar historias de usuario."
      },
      {
        "texto": "Solo los probadores",
        "correcta": false,
        "explicacion": "No. La creación de historias es colaborativa; no corresponde solo a prueba."
      }
    ],
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e02-q27",
    "enunciado": "¿Qué criterio INVEST resulta cuestionado cuando ningún implicado sabe cómo comprobar una historia de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Valiosa (Valuable) necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. Puede haber un problema de valor, pero el hecho descrito afecta directamente a la comprobabilidad."
      },
      {
        "texto": "Pequeña (Small) necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. El tamaño no se deduce de la imposibilidad de probarla."
      },
      {
        "texto": "Estimable (Estimable) exclusivamente",
        "correcta": false,
        "explicacion": "Incorrecto. Puede afectar la estimación, pero el criterio directamente afectado es la comprobabilidad."
      },
      {
        "texto": "Comprobable (Testable)",
        "correcta": true,
        "explicacion": "Correcto. El equipo debe poder comprobar la historia; la dificultad puede revelar ambigüedad, falta de valor claro o necesidad de ayuda."
      }
    ],
    "nota": "El equipo debe poder comprobar la historia; la dificultad puede revelar ambigüedad, falta de valor claro o necesidad de ayuda.",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e02-q28",
    "enunciado": "En la gestión de riesgos, ¿qué significa \"mitigar\" un riesgo?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.4, pp. 66–67; FL-5.2.4 (K2). Contrastado con CTFL v4.0.1, §5.2.4, p. 53.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aceptar el riesgo sin tomar acciones",
        "correcta": false,
        "explicacion": "No. Aceptar es asumir de forma deliberada un riesgo; se puede seguir monitorizando aunque no se apliquen medidas para reducirlo."
      },
      {
        "texto": "Transferir el riesgo a un tercero",
        "correcta": false,
        "explicacion": "No. Transferir es otra respuesta (p. ej., contratar un seguro); mitigar implica reducir."
      },
      {
        "texto": "Implementar acciones para reducir la probabilidad o el impacto del riesgo",
        "correcta": true,
        "explicacion": "Correcto. Mitigar busca reducir la probabilidad o el impacto. Por ejemplo, probar para descubrir un defecto y corregirlo puede reducir la probabilidad de que cause un fallo en producción."
      },
      {
        "texto": "Ignorar el riesgo por completo",
        "correcta": false,
        "explicacion": "No. Ignorar el riesgo no es una respuesta válida en la gestión de riesgos."
      }
    ],
    "objetivo": "FL-5.2.4"
  },
  {
    "id": "ctfl-e02-q29",
    "enunciado": "En un análisis cuantitativo, el nivel de un riesgo de producto es de 600 euros y su probabilidad es del 20 %. ¿Cuál es el impacto económico estimado si se materializa, en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-ejemplo-de-riesgo-de-proyecto",
    "opciones": [
      {
        "texto": "120",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 120 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 600/0,2 = 3000 euros."
      },
      {
        "texto": "600",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 600 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 600/0,2 = 3000 euros."
      },
      {
        "texto": "12000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 12000 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 600/0,2 = 3000 euros."
      },
      {
        "texto": "3000",
        "correcta": true,
        "explicacion": "Correcto. Impacto = nivel/probabilidad = 600/0,2 = 3000 euros."
      }
    ],
    "nota": "Impacto = nivel/probabilidad = 600/0,2 = 3000 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e02-q30",
    "enunciado": "Los datos de proyectos comparables indican una proporción de esfuerzo de desarrollo a prueba de 5:2. En el nuevo proyecto se estiman 150 horas-persona de desarrollo. Aplicando la estimación basada en proporciones, ¿cuántas horas-persona de prueba se estiman?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "Esfuerzo de prueba = 150 × 2/5 = 60 horas-persona.",
    "opciones": [
      {
        "texto": "60",
        "correcta": true,
        "explicacion": "Correcto. Esfuerzo de prueba = 150 × 2/5 = 60 horas-persona."
      },
      {
        "texto": "30",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 30 no corresponde al procedimiento indicado. Esfuerzo de prueba = 150 × 2/5 = 60 horas-persona."
      },
      {
        "texto": "75",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 75 no corresponde al procedimiento indicado. Esfuerzo de prueba = 150 × 2/5 = 60 horas-persona."
      },
      {
        "texto": "375",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 375 no corresponde al procedimiento indicado. Esfuerzo de prueba = 150 × 2/5 = 60 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e02-q31",
    "enunciado": "Se aplica priorización basada en cobertura adicional (mayor número de requisitos aún no cubiertos primero). Casos: A: cubre {1, 2, 3, 4}, sin dependencias; B: cubre {1, 2, 3, 5}, sin dependencias; C: cubre {5, 6, 7}, sin dependencias; D: cubre {7}, sin dependencias. Casos ya ejecutados: A. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "C tiene 3 requisitos adicionales; el máximo entre los casos disponibles es 3 (C).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A ya se ejecutó y no está pendiente."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 3 (C)."
      },
      {
        "texto": "C",
        "correcta": true,
        "explicacion": "Correcto. C tiene 3 requisitos adicionales; el máximo entre los casos disponibles es 3 (C)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 3 (C)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e02-q32",
    "enunciado": "En el modelo de pirámide con capas de componente, integración de componentes y E2E, ¿qué distribución suele representarse?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Muchas pruebas E2E, pocas unitarias",
        "correcta": false,
        "explicacion": "No. Es la pirámide invertida, un anti-patrón."
      },
      {
        "texto": "Muchas pruebas unitarias, algunas de integración, pocas E2E",
        "correcta": true,
        "explicacion": "Correcto. El modelo representa muchas pruebas pequeñas de componente, menos de integración y pocas E2E; otros modelos pueden usar nombres o capas diferentes."
      },
      {
        "texto": "Igual número de cada tipo",
        "correcta": false,
        "explicacion": "No. La pirámide establece cantidades decrecientes hacia arriba."
      },
      {
        "texto": "Solo pruebas de sistema",
        "correcta": false,
        "explicacion": "No. La pirámide contempla varios niveles, no solo sistema."
      }
    ],
    "nota": "Modelo ilustrativo de tres capas, no una proporción obligatoria.",
    "objetivo": "FL-5.1.6"
  },
  {
    "id": "ctfl-e02-q33",
    "enunciado": "¿Cuál de las siguientes es una métrica de avance de la prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-avance-de-la-prueba",
    "opciones": [
      {
        "texto": "Disponibilidad del sistema",
        "correcta": false,
        "explicacion": "No. La disponibilidad es una métrica de calidad de producto."
      },
      {
        "texto": "Tiempo medio entre fallos",
        "correcta": false,
        "explicacion": "No. El MTBF es una métrica de fiabilidad/calidad del producto."
      },
      {
        "texto": "Porcentaje de casos de prueba ejecutados",
        "correcta": true,
        "explicacion": "Correcto. El número o porcentaje de casos de prueba ejecutados pertenece a las métricas de avance de la prueba; la cobertura se recoge en una categoría distinta."
      },
      {
        "texto": "Coste total del proyecto",
        "correcta": false,
        "explicacion": "No. Es una métrica económica del proyecto, no de avance de la prueba."
      }
    ],
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e02-q34",
    "enunciado": "¿Qué información debería incluirse en un informe de compleción de la prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Solo el número total de defectos encontrados",
        "correcta": false,
        "explicacion": "No. El informe de compleción es más amplio: resume resultados, métricas y conclusiones."
      },
      {
        "texto": "Resumen de pruebas realizadas, métricas, defectos no resueltos y riesgos no mitigados",
        "correcta": true,
        "explicacion": "Correcto. El informe de compleción resume las pruebas realizadas, las métricas de la prueba, los defectos pendientes, los riesgos no mitigados y las lecciones aprendidas."
      },
      {
        "texto": "Solo los casos de prueba que pasaron",
        "correcta": false,
        "explicacion": "No. Debe informar también de los que fallaron y del estado global."
      },
      {
        "texto": "El presupuesto del proyecto",
        "correcta": false,
        "explicacion": "No. El presupuesto por sí solo no resume la compleción; sí pueden incluirse desviaciones de esfuerzo y otras métricas pertinentes."
      }
    ],
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e02-q35",
    "enunciado": "Antes de iniciar la ejecución de un nivel de prueba, ¿cuál de las siguientes condiciones es un ejemplo típico de criterio de entrada de ese mismo nivel?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.3, p. 61; FL-5.1.3 (K2). Contrastado con CTFL v4.0.1, §5.1.3, p. 49.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que se hayan corregido todos los defectos encontrados durante la ejecución de ese nivel",
        "correcta": false,
        "explicacion": "No. Los defectos hallados durante ese mismo nivel se evalúan después de empezar a ejecutarlo; los criterios de entrada pueden exigir un nivel de calidad inicial."
      },
      {
        "texto": "El entorno de prueba está listo y disponible",
        "correcta": true,
        "explicacion": "Correcto. La disponibilidad del entorno es un ejemplo típico de criterio de entrada; los criterios concretos dependen del objetivo y del nivel."
      },
      {
        "texto": "Que hayan pasado todos los casos planificados para ese nivel",
        "correcta": false,
        "explicacion": "No. El resultado de los casos planificados de ese mismo nivel puede ser un criterio de salida, no un prerrequisito para ejecutarlos."
      },
      {
        "texto": "Que se haya entregado el informe final de compleción de ese mismo nivel",
        "correcta": false,
        "explicacion": "No. Ese informe se prepara al completar la actividad, no antes de iniciar la ejecución de ese mismo nivel."
      }
    ],
    "objetivo": "FL-5.1.3"
  },
  {
    "id": "ctfl-e02-q36",
    "enunciado": "¿Qué proceso asegura que los productos de prueba estén identificados, versionados y controlados?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.4.1, p. 71; FL-5.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Gestión de la configuración",
        "correcta": true,
        "explicacion": "Correcto. La gestión de configuración identifica, versiona y controla los productos de prueba (planes, casos, scripts y datos) y garantiza el uso de las versiones correctas."
      },
      {
        "texto": "Gestión de riesgos",
        "correcta": false,
        "explicacion": "No. La gestión de riesgos identifica, analiza y responde a los riesgos; no controla versiones."
      },
      {
        "texto": "Gestión de defectos",
        "correcta": false,
        "explicacion": "No. La gestión de defectos administra el ciclo de vida de los defectos, no las versiones de productos."
      },
      {
        "texto": "Gestión de la comunicación",
        "correcta": false,
        "explicacion": "No. La comunicación gestiona la información entre implicados, no el versionado."
      }
    ],
    "objetivo": "FL-5.4.1"
  },
  {
    "id": "ctfl-e02-q37",
    "enunciado": "Un defecto impide leer el logotipo en una pantalla secundaria, sin afectar a las tareas del usuario. La dirección solicita corregirlo antes de una demostración pública mañana. ¿Qué valoración del informe es coherente con estos hechos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Severidad alta necesariamente porque urge",
        "correcta": false,
        "explicacion": "Incorrecto. La urgencia no determina automáticamente la severidad."
      },
      {
        "texto": "Prioridad baja necesariamente porque el impacto funcional es pequeño",
        "correcta": false,
        "explicacion": "Incorrecto. Un impacto pequeño no impide prioridad alta."
      },
      {
        "texto": "Severidad baja por su impacto funcional y prioridad alta por la urgencia de la demostración",
        "correcta": true,
        "explicacion": "Correcto. La severidad refleja el impacto sobre los requisitos e implicados; la prioridad refleja la urgencia de corrección. Se ha indicado impacto funcional pequeño y urgencia alta."
      },
      {
        "texto": "Severidad y prioridad son siempre iguales",
        "correcta": false,
        "explicacion": "Incorrecto. Son atributos distintos."
      }
    ],
    "nota": "La severidad refleja el impacto sobre los requisitos e implicados; la prioridad refleja la urgencia de corrección. Se ha indicado impacto funcional pequeño y urgencia alta.",
    "objetivo": "FL-5.5.1"
  },
  {
    "id": "ctfl-e02-q38",
    "enunciado": "Se necesita simular cientos de usuarios simultáneos para una prueba difícil de realizar manualmente. ¿Qué grupo presta apoyo específico?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramientas de pruebas no funcionales.",
        "correcta": true,
        "explicacion": "Correcto. Permiten realizar pruebas no funcionales difíciles o imposibles manualmente."
      },
      {
        "texto": "Herramientas de gestión.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan gestión de requisitos, pruebas, defectos y configuración."
      },
      {
        "texto": "Herramientas de prueba estática.",
        "correcta": false,
        "explicacion": "Incorrecto. Apoyan revisiones y análisis."
      },
      {
        "texto": "Herramientas de colaboración.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan comunicación."
      }
    ],
    "nota": "Permiten realizar pruebas no funcionales difíciles o imposibles manualmente.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e02-q39",
    "enunciado": "¿Cuál de estas expectativas sobre automatización constituye un riesgo?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Reducir reintroducción manual de datos.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Obtener retroalimentación más rápida.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Obtener datos agregados para informes.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Suponer que comprar una herramienta sustituirá pensamiento crítico humano.",
        "correcta": true,
        "explicacion": "Correcto. La confianza excesiva y expectativas irreales son riesgos."
      }
    ],
    "nota": "La confianza excesiva y expectativas irreales son riesgos.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e02-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos funciones corresponden a herramientas de diseño de pruebas e implementación?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "Es una función explícita de esta categoría. También es una función explícita.",
    "opciones": [
      {
        "texto": "Decidir la aceptación del producto por los implicados.",
        "correcta": false,
        "explicacion": "Incorrecto. La herramienta no sustituye decisiones de aceptación."
      },
      {
        "texto": "Gestionar exclusivamente incidencias y versiones.",
        "correcta": false,
        "explicacion": "Incorrecto. Es función de gestión."
      },
      {
        "texto": "Facilitar únicamente mensajes entre participantes.",
        "correcta": false,
        "explicacion": "Incorrecto. Es función de colaboración."
      },
      {
        "texto": "Generar datos de prueba.",
        "correcta": true,
        "explicacion": "Correcto. Es una función explícita de esta categoría."
      },
      {
        "texto": "Generar procedimientos de prueba.",
        "correcta": true,
        "explicacion": "Correcto. También es una función explícita."
      }
    ],
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
