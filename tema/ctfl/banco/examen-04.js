/* Banco migrado del examen de práctica 4. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e04-q01",
    "enunciado": "¿Cuál de los siguientes es un objetivo de la prueba de software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-objetivo-de-la-prueba-de-softwa",
    "opciones": [
      {
        "texto": "Reemplazar los procesos de mejora de la calidad del proyecto",
        "correcta": false,
        "explicacion": "No. La prueba complementa, pero no reemplaza, los procesos de aseguramiento de la calidad."
      },
      {
        "texto": "Detectar defectos y proporcionar información sobre el nivel de calidad",
        "correcta": true,
        "explicacion": "Correcto. Detectar defectos, evaluar productos de trabajo y proporcionar información para decisiones informadas son objetivos característicos."
      },
      {
        "texto": "Corregir la causa raíz de los defectos encontrados",
        "correcta": false,
        "explicacion": "No. Corregir la causa del fallo es depuración, una actividad distinta de probar, con independencia del rol que la realice."
      },
      {
        "texto": "Demostrar que el software funciona en todas las situaciones posibles",
        "correcta": false,
        "explicacion": "No. Es imposible probar todas las situaciones (pruebas exhaustivas imposibles); la prueba muestra la presencia, no la ausencia de defectos."
      }
    ],
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e04-q02",
    "enunciado": "Durante una prueba dinámica, un informe muestra totales incorrectos. Se comprueba que una persona confundió la regla de cálculo al escribir una condición. ¿Cuál es la clasificación correcta?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La persona es el error; la condición es el fallo",
        "correcta": false,
        "explicacion": "Incorrecto. Una persona no es un error; la condición defectuosa no es el comportamiento observado."
      },
      {
        "texto": "El total incorrecto es el error; la condición es la causa raíz",
        "correcta": false,
        "explicacion": "Incorrecto. El total incorrecto es la manifestación observable; no se ha establecido una causa raíz fundamental."
      },
      {
        "texto": "Confundir la regla al programar es el error; la condición incorrecta es el defecto; el total incorrecto observado es el fallo",
        "correcta": true,
        "explicacion": "Correcto. Se distingue la acción humana del defecto del producto y de su manifestación."
      },
      {
        "texto": "La condición es el fallo; la persona es el defecto",
        "correcta": false,
        "explicacion": "Incorrecto. La condición es el defecto y el fallo se observa al ejecutar."
      }
    ],
    "nota": "Se distingue la acción humana del defecto del producto y de su manifestación.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e04-q03",
    "enunciado": "¿Qué diferencia principal hay entre el rol de gestión de prueba y el rol de prueba según el syllabus?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.5, p. 24; FL-1.4.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El primero se concentra en planificación, monitorización, control y compleción; el segundo en análisis, diseño, implementación y ejecución",
        "correcta": true,
        "explicacion": "Correcto. Gestión asume responsabilidad general del proceso; prueba asume el aspecto de ingeniería técnica."
      },
      {
        "texto": "El primero corrige todos los defectos; el segundo sólo aprueba presupuestos",
        "correcta": false,
        "explicacion": "Incorrecto. No es la división de responsabilidades definida."
      },
      {
        "texto": "El rol de prueba no realiza actividades técnicas",
        "correcta": false,
        "explicacion": "Incorrecto. El rol de prueba se centra en actividades técnicas."
      },
      {
        "texto": "Deben asignarse siempre a dos personas diferentes",
        "correcta": false,
        "explicacion": "Incorrecto. Una persona puede asumir ambos roles y su reparto depende del contexto."
      }
    ],
    "nota": "Gestión asume responsabilidad general del proceso; prueba asume el aspecto de ingeniería técnica.",
    "objetivo": "FL-1.4.5"
  },
  {
    "id": "ctfl-e04-q04",
    "enunciado": "El panel muestra que la ejecución está retrasada respecto al plan. A partir de esa información el equipo decide cambiar el calendario y reasignar recursos. ¿Cómo se clasifican respectivamente esas acciones?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.1, pp. 21–22; FL-1.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Diseño y análisis",
        "correcta": false,
        "explicacion": "Incorrecto. El diseño y análisis elaboran casos y condiciones."
      },
      {
        "texto": "Monitorización y control",
        "correcta": true,
        "explicacion": "Correcto. Monitorizar comprueba el avance; controlar adopta las medidas necesarias para los objetivos."
      },
      {
        "texto": "Implementación y compleción",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe preparar productos ni cerrar pruebas."
      },
      {
        "texto": "Ejecución y diseño",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe ejecutar casos ni diseñarlos."
      }
    ],
    "nota": "Monitorizar comprueba el avance; controlar adopta las medidas necesarias para los objetivos.",
    "objetivo": "FL-1.4.1"
  },
  {
    "id": "ctfl-e04-q05",
    "enunciado": "¿Qué utilidad tiene la trazabilidad que conecta la base de prueba con los productos de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.4, p. 24; FL-1.4.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para sustituir la documentación de diseño",
        "correcta": false,
        "explicacion": "No. La trazabilidad es un vínculo entre artefactos, no un sustituto de la documentación."
      },
      {
        "texto": "Para evaluar el impacto de los cambios y determinar la cobertura alcanzada",
        "correcta": true,
        "explicacion": "Correcto. La trazabilidad conecta base de prueba, condiciones, casos y resultados; sirve para evaluar el impacto de los cambios, medir la cobertura y analizar el riesgo residual."
      },
      {
        "texto": "Para garantizar la ausencia total de defectos",
        "correcta": false,
        "explicacion": "No. Ninguna técnica garantiza la ausencia de defectos; eso contradice los principios de la prueba."
      },
      {
        "texto": "Para eliminar la necesidad de prueba de regresión",
        "correcta": false,
        "explicacion": "No. Al contrario, la trazabilidad ayuda a decidir QUÉ re-probar, pero no elimina la regresión."
      }
    ],
    "objetivo": "FL-1.4.4"
  },
  {
    "id": "ctfl-e04-q06",
    "enunciado": "¿Qué responsabilidad establece el syllabus para el aseguramiento de la calidad?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.2, p. 18; FL-1.2.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo el responsable de calidad mejora los procesos",
        "correcta": false,
        "explicacion": "Incorrecto. El aseguramiento de la calidad no se restringe a un cargo."
      },
      {
        "texto": "Sólo los probadores son responsables de los procesos de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Toda persona implicada tiene responsabilidad en AC."
      },
      {
        "texto": "Se limita a comprobar el producto terminado",
        "correcta": false,
        "explicacion": "Incorrecto. AC es preventivo y orientado a procesos."
      },
      {
        "texto": "Es responsabilidad de todas las personas del proyecto y se aplica a procesos de desarrollo y prueba",
        "correcta": true,
        "explicacion": "Correcto. El aseguramiento mejora procesos y recibe información de las pruebas."
      }
    ],
    "nota": "El aseguramiento mejora procesos y recibe información de las pruebas.",
    "objetivo": "FL-1.2.2"
  },
  {
    "id": "ctfl-e04-q07",
    "enunciado": "¿Cuál es una desventaja potencial de aumentar la independencia del equipo de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aumenta el sesgo al evaluar el producto",
        "correcta": false,
        "explicacion": "No. La ventaja típica son perspectivas y sesgos diferentes que pueden ayudar a descubrir otros defectos; no se garantiza una reducción uniforme del sesgo."
      },
      {
        "texto": "Se elimina la necesidad de probar",
        "correcta": false,
        "explicacion": "No. Seguir probando es imprescindible; la independencia cambia quién prueba, no si se prueba."
      },
      {
        "texto": "Se pierden los datos de rendimiento de la prueba",
        "correcta": false,
        "explicacion": "No. La independencia no hace desaparecer las métricas."
      },
      {
        "texto": "Puede reducirse la colaboración y la comunicación con quienes desarrollan",
        "correcta": true,
        "explicacion": "Correcto. La independencia aporta perspectivas distintas, pero el aislamiento puede dificultar la comunicación y colaboración con desarrollo."
      }
    ],
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e04-q08",
    "enunciado": "¿Qué nivel de prueba se centra en las interfaces entre el sistema bajo prueba y los sistemas externos?",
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
        "explicacion": "Correcto. La integración de sistemas verifica las interfaces y el comportamiento entre el sistema completo y sus homólogos externos."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La de componente prueba un componente aislado, sin sistemas externos."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario/negocio; no se centra en interfaces técnicas externas."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La prueba de sistema se centra en el comportamiento general del sistema; el objetivo principal descrito es la interfaz con otros sistemas."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e04-q09",
    "enunciado": "En un modelo secuencial, todavía no existe código ejecutable. En otro proyecto, cada iteración produce un incremento funcional. ¿Cómo puede afectar esto a la prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.1, p. 29; FL-2.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "En ambos se ejecutan necesariamente todos los niveles desde el primer día",
        "correcta": false,
        "explicacion": "Incorrecto. La disponibilidad de código ejecutable y productos de trabajo condiciona la ejecución."
      },
      {
        "texto": "En modelos secuenciales no se puede revisar ningún requisito",
        "correcta": false,
        "explicacion": "Incorrecto. Los borradores de requisitos permiten pruebas estáticas tempranas."
      },
      {
        "texto": "El secuencial puede iniciar revisión, análisis y diseño antes de ejecutar; el iterativo puede probar estática y dinámicamente los incrementos de cada iteración",
        "correcta": true,
        "explicacion": "Correcto. El modelo afecta a cronología, alcance y necesidad de retroalimentación y regresión."
      },
      {
        "texto": "El iterativo excluye regresión",
        "correcta": false,
        "explicacion": "Incorrecto. Entregar incrementos frecuentemente favorece regresión extensiva."
      }
    ],
    "nota": "El modelo afecta a cronología, alcance y necesidad de retroalimentación y regresión.",
    "objetivo": "FL-2.1.1"
  },
  {
    "id": "ctfl-e04-q10",
    "enunciado": "¿Cuál de los siguientes es un riesgo de DevOps para una organización?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.4, pp. 30–31; FL-2.1.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Recibir retroalimentación rápida sobre la calidad",
        "correcta": false,
        "explicacion": "No es un riesgo, es una ventaja de DevOps."
      },
      {
        "texto": "La disminución de la visibilidad de la calidad",
        "correcta": false,
        "explicacion": "No. DevOps suele AUMENTAR la visibilidad de la calidad, no disminuirla."
      },
      {
        "texto": "La necesidad de introducir y mantener las herramientas y tuberías de CI/CD",
        "correcta": true,
        "explicacion": "Correcto. DevOps implica mantener infraestructura y scripts de integración y entrega continuas, lo que exige esfuerzo y conocimientos; es un riesgo típico."
      },
      {
        "texto": "La automatización de pruebas repetitivas",
        "correcta": false,
        "explicacion": "No. Automatizar pruebas repetitivas reduce su ejecución manual; establecer y mantener esa automatización puede ser un reto."
      }
    ],
    "objetivo": "FL-2.1.4"
  },
  {
    "id": "ctfl-e04-q11",
    "enunciado": "Se propone incorporar análisis estático y pruebas de componente en la integración continua. ¿Qué consideración sobre el desplazamiento a la izquierda es correcta?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.5, pp. 31–32; FL-2.1.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Siempre reduce el esfuerzo inicial a cero",
        "correcta": false,
        "explicacion": "Incorrecto. El inicio puede requerir inversión adicional."
      },
      {
        "texto": "Puede requerir formación y esfuerzo iniciales adicionales, con ahorro esperado posterior",
        "correcta": true,
        "explicacion": "Correcto. El syllabus contempla costes iniciales y ahorro posterior esperado, no garantizado."
      },
      {
        "texto": "Obliga a dejar de ejecutar pruebas de sistema",
        "correcta": false,
        "explicacion": "Incorrecto. No implica descuidar pruebas posteriores."
      },
      {
        "texto": "Impide obtener retroalimentación rápida",
        "correcta": false,
        "explicacion": "Incorrecto. La integración continua favorece retroalimentación rápida."
      }
    ],
    "nota": "El syllabus contempla costes iniciales y ahorro posterior esperado, no garantizado.",
    "objetivo": "FL-2.1.5"
  },
  {
    "id": "ctfl-e04-q12",
    "enunciado": "Se modifica el código para solucionar un fallo. Por restricciones de tiempo, el equipo repite únicamente los pasos que reproducían el fallo y comprueba que ya no ocurre. ¿Cómo se clasifica esa comprobación?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de confirmación limitada al fallo original",
        "correcta": true,
        "explicacion": "Correcto. El temario permite limitar la confirmación a esos pasos cuando hay poco tiempo o dinero; no sustituye evaluar regresión según riesgo."
      },
      {
        "texto": "Prueba exhaustiva de regresión",
        "correcta": false,
        "explicacion": "Incorrecto. No se verifican otros posibles efectos adversos."
      },
      {
        "texto": "Prueba de aceptación obligatoria",
        "correcta": false,
        "explicacion": "Incorrecto. El supuesto no valida necesidades de negocio ni preparación para despliegue."
      },
      {
        "texto": "Una revisión estática",
        "correcta": false,
        "explicacion": "Incorrecto. Se ejecuta el software."
      }
    ],
    "nota": "El temario permite limitar la confirmación a esos pasos cuando hay poco tiempo o dinero; no sustituye evaluar regresión según riesgo.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e04-q13",
    "enunciado": "Una aplicación llega al final de su vida útil y la organización debe conservar sus datos durante un periodo prolongado. ¿Qué actividad puede ser necesaria como prueba de mantenimiento?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.3.1, p. 36; FL-2.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Dejar de probar todo en cuanto se retire el servicio",
        "correcta": false,
        "explicacion": "Incorrecto. La retirada también puede desencadenar pruebas."
      },
      {
        "texto": "Sólo comprobar la nueva interfaz gráfica",
        "correcta": false,
        "explicacion": "Incorrecto. La retirada no exige por sí misma una nueva interfaz."
      },
      {
        "texto": "Probar que no hay usuarios conectados y descartar los datos",
        "correcta": false,
        "explicacion": "Incorrecto. Debe considerarse el requisito de retención de datos."
      },
      {
        "texto": "Probar el archivo de datos y, cuando se requiera, los procedimientos de recuperación y restauración",
        "correcta": true,
        "explicacion": "Correcto. Los procedimientos de archivo, recuperación y restauración pueden necesitar pruebas en la retirada."
      }
    ],
    "nota": "Los procedimientos de archivo, recuperación y restauración pueden necesitar pruebas en la retirada.",
    "objetivo": "FL-2.3.1"
  },
  {
    "id": "ctfl-e04-q14",
    "enunciado": "¿Qué conjunto contiene únicamente ejemplos de productos de trabajo revisables según el syllabus?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.1, p. 38; FL-3.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Únicamente código compilado.",
        "correcta": false,
        "explicacion": "Incorrecto. También son revisables productos no ejecutables."
      },
      {
        "texto": "Resultados de una ejecución todavía no realizada.",
        "correcta": false,
        "explicacion": "Incorrecto. Todavía no existen como productos de trabajo."
      },
      {
        "texto": "Requisitos, planes de prueba, casos de prueba y modelos.",
        "correcta": true,
        "explicacion": "Correcto. Todos pueden leerse y comprenderse."
      },
      {
        "texto": "Sólo binarios de terceros cuyo análisis no está permitido.",
        "correcta": false,
        "explicacion": "Incorrecto. Ese supuesto puede excluir prueba estática."
      }
    ],
    "nota": "Todos pueden leerse y comprenderse.",
    "objetivo": "FL-3.1.1"
  },
  {
    "id": "ctfl-e04-q15",
    "enunciado": "Se establece qué documento revisar, qué características de calidad evaluar, los criterios de salida y el esfuerzo previsto. ¿Qué actividad es?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Corrección y suministro de información.",
        "correcta": false,
        "explicacion": "Incorrecto. Sigue correcciones e informa."
      },
      {
        "texto": "Planificación.",
        "correcta": true,
        "explicacion": "Correcto. Define alcance, propósito, criterios de salida, esfuerzo y plazos."
      },
      {
        "texto": "Inicio.",
        "correcta": false,
        "explicacion": "Incorrecto. Prepara a participantes y proporciona acceso."
      },
      {
        "texto": "Revisión individual.",
        "correcta": false,
        "explicacion": "Incorrecto. Identifica anomalías en el producto."
      }
    ],
    "nota": "Define alcance, propósito, criterios de salida, esfuerzo y plazos.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e04-q16",
    "enunciado": "¿Qué rol asume responsabilidad general de una revisión y decide quién participará y cuándo y dónde tendrá lugar?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Líder de la revisión.",
        "correcta": true,
        "explicacion": "Correcto. Organiza la revisión y tiene responsabilidad general."
      },
      {
        "texto": "Moderador.",
        "correcta": false,
        "explicacion": "Incorrecto. Asegura funcionamiento eficaz de reuniones."
      },
      {
        "texto": "Escriba.",
        "correcta": false,
        "explicacion": "Incorrecto. Registra anomalías y decisiones."
      },
      {
        "texto": "Autor.",
        "correcta": false,
        "explicacion": "Incorrecto. Crea y corrige el producto."
      }
    ],
    "nota": "Organiza la revisión y tiene responsabilidad general.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e04-q17",
    "enunciado": "Un compañero examina un borrador sin seguir un proceso definido ni exigir salida formal documentada. ¿Qué tipo describe?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Inspección.",
        "correcta": false,
        "explicacion": "Incorrecto. Requiere proceso genérico completo."
      },
      {
        "texto": "Revisión técnica necesariamente.",
        "correcta": false,
        "explicacion": "Incorrecto. Requiere revisores cualificados y moderador."
      },
      {
        "texto": "Revisión guiada necesariamente.",
        "correcta": false,
        "explicacion": "Incorrecto. No se indica dirección por el autor."
      },
      {
        "texto": "Revisión informal.",
        "correcta": true,
        "explicacion": "Correcto. Su objetivo principal es detectar anomalías sin exigir proceso definido ni salida formal."
      }
    ],
    "nota": "Su objetivo principal es detectar anomalías sin exigir proceso definido ni salida formal.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e04-q18",
    "enunciado": "¿Qué práctica contribuye al éxito de una revisión de un documento extenso?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.5, p. 43; FL-3.2.5 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prohibir retroalimentación al autor.",
        "correcta": false,
        "explicacion": "Incorrecto. La retroalimentación favorece mejora."
      },
      {
        "texto": "Evitar apoyo de dirección.",
        "correcta": false,
        "explicacion": "Incorrecto. Ese apoyo contribuye al éxito."
      },
      {
        "texto": "Dividirlo en fragmentos pequeños y dar tiempo de preparación.",
        "correcta": true,
        "explicacion": "Correcto. Ayuda a mantener concentración de revisores."
      },
      {
        "texto": "Medir desempeño individual como objetivo.",
        "correcta": false,
        "explicacion": "Incorrecto. Evaluar personas no debe ser objetivo."
      }
    ],
    "nota": "Ayuda a mantener concentración de revisores.",
    "objetivo": "FL-3.2.5"
  },
  {
    "id": "ctfl-e04-q19",
    "enunciado": "¿A qué categoría de técnicas pertenecen la partición de equivalencia (PE) y el análisis del valor frontera (AVF)?",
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
        "explicacion": "No. La caja blanca usa la estructura interna del código."
      },
      {
        "texto": "Basadas en la experiencia",
        "correcta": false,
        "explicacion": "No. Las basadas en experiencia (exploratoria, predicción de errores, listas) se apoyan en el conocimiento del tester."
      },
      {
        "texto": "Colaborativas",
        "correcta": false,
        "explicacion": "No. Las colaborativas (ATDD, historias) se orientan a acordar el comportamiento deseado."
      },
      {
        "texto": "Caja negra",
        "correcta": true,
        "explicacion": "Correcto. Ambas derivan sus valores de prueba de la especificación del sistema, independientemente de la implementación: son técnicas de caja negra."
      }
    ],
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e04-q20",
    "enunciado": "Un campo de código de descuento recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 10, válido de 10 a 50 inclusive y mayor que 50. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 9, 30, 51; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "10, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "9, 10, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "9, 30",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      },
      {
        "texto": "9, 30, 51",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 9, 30 y 51, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e04-q21",
    "enunciado": "Un campo de código de descuento recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 10, válido de 10 a 50 inclusive y mayor que 50. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 9, 10, 50, 51; todos los valores frontera.",
    "opciones": [
      {
        "texto": "9, 10, 50, 51",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 9, 10, 50, 51. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "9, 30, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 10, 50."
      },
      {
        "texto": "9, 10, 30, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 30 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "10, 11, 49, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 9, 51."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e04-q22",
    "enunciado": "Un campo de código de descuento recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 10, válido de 10 a 50 inclusive y mayor que 50. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 8, 9, 10, 11, 49, 50, 51, 52; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "9, 10, 11, 49, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 8, 52."
      },
      {
        "texto": "8, 9, 10, 11, 49, 50, 51, 52",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 9, 10, 50, 51. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 8, 9, 10, 11, 49, 50, 51, 52."
      },
      {
        "texto": "9, 10, 50, 51",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 8, 11, 49, 52."
      },
      {
        "texto": "10, 11, 49, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 8, 9, 51, 52."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e04-q23",
    "enunciado": "Un club utiliza una tabla de decisión minimizada para la entrada. Condiciones (en este orden): socio activo, invitado. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: V- → libre; R2: FV → libre; R3: FF → de pago. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): VV, FF. ¿Cuál de los siguientes vectores añadiría la cobertura de una regla aún no practicada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 3. Reglas ya cubiertas: R1, R3.",
    "opciones": [
      {
        "texto": "FV",
        "correcta": true,
        "explicacion": "Correcto. FV practica R2, aún no cubierta."
      },
      {
        "texto": "VF",
        "correcta": false,
        "explicacion": "Incorrecto. VF practica R1, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "FF",
        "correcta": false,
        "explicacion": "Incorrecto. FF practica R3, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "VV",
        "correcta": false,
        "explicacion": "Incorrecto. VV practica R1, ya cubierta por los casos ejecutados."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e04-q24",
    "enunciado": "Aplicación de juego. Estados: Inicio, Jugando, EnPausa, Fin. Estado inicial: Inicio; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Inicio — iniciar → Jugando; Jugando — pausar → EnPausa; EnPausa — reanudar → Jugando; Jugando — finalizar → Fin; EnPausa — finalizar → Fin. No existen otras transiciones válidas. ¿Qué secuencia de eventos válida logra la mayor cobertura de transiciones válidas únicas?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 5.",
    "opciones": [
      {
        "texto": "iniciar, finalizar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 2 de 5 transiciones válidas distintas. La mayor cobertura disponible es 4/5."
      },
      {
        "texto": "iniciar, pausar, finalizar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 3 de 5 transiciones válidas distintas. La mayor cobertura disponible es 4/5."
      },
      {
        "texto": "iniciar, pausar, reanudar, finalizar",
        "correcta": true,
        "explicacion": "Correcto. La secuencia practica 4 de 5 transiciones válidas distintas. La mayor cobertura disponible es 4/5."
      },
      {
        "texto": "iniciar, pausar, reanudar, pausar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 3 de 5 transiciones válidas distintas. La mayor cobertura disponible es 4/5."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e04-q25",
    "enunciado": "En el grafo de flujo de control, ¿qué se considera una rama según CTFL v4.0?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Una transferencia condicional o incondicional entre nodos",
        "correcta": true,
        "explicacion": "Correcto. Las ramas son transferencias de control y pueden ser condicionales o incondicionales."
      },
      {
        "texto": "Sólo el resultado verdadero de una decisión",
        "correcta": false,
        "explicacion": "Incorrecto. También existen resultados falsos y transferencias incondicionales."
      },
      {
        "texto": "Sólo una línea de código con if",
        "correcta": false,
        "explicacion": "Incorrecto. Una línea de código no es la definición de rama."
      },
      {
        "texto": "Cualquier caso de prueba ejecutado",
        "correcta": false,
        "explicacion": "Incorrecto. Un caso de prueba puede practicar varias ramas."
      }
    ],
    "nota": "Las ramas son transferencias de control y pueden ser condicionales o incondicionales.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e04-q26",
    "enunciado": "Un programa contiene IF x > 0 THEN A; ENDIF. Una prueba con x = 1 ejecuta A y todas las sentencias ejecutables. ¿Qué limita la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No se ha practicado ninguna sentencia",
        "correcta": false,
        "explicacion": "Incorrecto. El enunciado afirma que se han practicado todas."
      },
      {
        "texto": "Puede faltar la rama correspondiente a x no positivo",
        "correcta": true,
        "explicacion": "Correcto. La rama que evita A no se practica con x = 1, aunque las sentencias estén cubiertas."
      },
      {
        "texto": "Se ha probado necesariamente toda la lógica",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de sentencia no garantiza toda la lógica de decisión."
      },
      {
        "texto": "El resultado falso debe ejecutar A",
        "correcta": false,
        "explicacion": "Incorrecto. Con x no positivo no se ejecuta A."
      }
    ],
    "nota": "La rama que evita A no se practica con x = 1, aunque las sentencias estén cubiertas.",
    "objetivo": "FL-4.3.1"
  },
  {
    "id": "ctfl-e04-q27",
    "enunciado": "Después de una sesión exploratoria, el probador y los implicados debaten los resultados y descubrimientos. ¿Qué finalidad tiene esa actividad?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Impedir documentar lo aprendido",
        "correcta": false,
        "explicacion": "Incorrecto. Las hojas de sesión y el debate ayudan a conservar los descubrimientos."
      },
      {
        "texto": "Convertir todos los hallazgos automáticamente en defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Un hallazgo debe valorarse; no siempre es un defecto."
      },
      {
        "texto": "Recapitular los resultados de la sesión y compartir lo aprendido",
        "correcta": true,
        "explicacion": "Correcto. La recapitulación es una actividad habitual del enfoque basado en sesiones."
      },
      {
        "texto": "Demostrar que ya se ejecutaron todas las pruebas posibles",
        "correcta": false,
        "explicacion": "Incorrecto. El debate no demuestra exhaustividad."
      }
    ],
    "nota": "La recapitulación es una actividad habitual del enfoque basado en sesiones.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e04-q28",
    "enunciado": "¿Qué caracteriza a los ataques de defecto como forma metódica de predicción de errores?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.1, p. 53; FL-4.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Generar todos los caminos del código",
        "correcta": false,
        "explicacion": "Incorrecto. Eso corresponde a otro objetivo de cobertura estructural."
      },
      {
        "texto": "Crear o adquirir una lista de posibles errores, defectos y fallos y diseñar pruebas para exponerlos",
        "correcta": true,
        "explicacion": "Correcto. Se utilizan conocimientos y datos de defectos para orientar pruebas que los expongan o provoquen fallos."
      },
      {
        "texto": "Probar únicamente condiciones de salida",
        "correcta": false,
        "explicacion": "Incorrecto. No se limitan a criterios de salida."
      },
      {
        "texto": "Ejecutar casos de prueba elegidos al azar sin considerar defectos conocidos",
        "correcta": false,
        "explicacion": "Incorrecto. La lista de posibles problemas orienta el diseño."
      }
    ],
    "nota": "Se utilizan conocimientos y datos de defectos para orientar pruebas que los expongan o provoquen fallos.",
    "objetivo": "FL-4.4.1"
  },
  {
    "id": "ctfl-e04-q29",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como comprador quiero reservar existencias sin adquirir más unidades de las disponibles. Criterios de aceptación: C1: stock 8 y petición 3 → reserva confirmada y stock 5; C2: stock 8 y petición 8 → reserva confirmada y stock 0; C3: stock 8 y petición 9 → reserva rechazada y stock 8. La suite contiene casos correctos para C1, C3. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "stock 8 y petición 8 → reserva confirmada y stock 0",
        "correcta": true,
        "explicacion": "Correcto. Cubre C2, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "stock 8 y petición 8 → reserva rechazada y stock 8",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C2: reserva confirmada y stock 0."
      },
      {
        "texto": "stock 8 y petición 9 → reserva rechazada y stock 8",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C3, ya cubierto."
      },
      {
        "texto": "stock 8 y petición 3 → reserva confirmada y stock 5",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      }
    ],
    "nota": "Cubre C2, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e04-q30",
    "enunciado": "¿Cuál de las siguientes formulaciones expresa una historia de usuario con el formato habitual del syllabus?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Como cliente, quiero consultar mis recibos para controlar mis gastos",
        "correcta": true,
        "explicacion": "Correcto. Identifica rol, objetivo y valor de negocio; puede ir seguida de criterios de aceptación."
      },
      {
        "texto": "Dado un recibo, cuando lo descargo, entonces se genera un PDF",
        "correcta": false,
        "explicacion": "Incorrecto. Es un criterio orientado al escenario, no la estructura de historia pedida."
      },
      {
        "texto": "Si la variable es nula, retornar un error",
        "correcta": false,
        "explicacion": "Incorrecto. Es lógica de implementación."
      },
      {
        "texto": "Prioridad alta, duración estimada dos días",
        "correcta": false,
        "explicacion": "Incorrecto. Son datos de planificación, no una formulación completa de la historia."
      }
    ],
    "nota": "Identifica rol, objetivo y valor de negocio; puede ir seguida de criterios de aceptación.",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e04-q31",
    "enunciado": "Una historia fija de antemano todos los detalles técnicos y no permite debatir alternativas con el equipo. ¿Qué criterio INVEST contradice más directamente este planteamiento?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Independiente",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe su dependencia de otras historias."
      },
      {
        "texto": "Estimable",
        "correcta": false,
        "explicacion": "Incorrecto. No se indica si es posible estimarla."
      },
      {
        "texto": "Comprobable",
        "correcta": false,
        "explicacion": "Incorrecto. No se indica si es posible probarla."
      },
      {
        "texto": "Negociable",
        "correcta": true,
        "explicacion": "Correcto. Una historia negociable permite aclarar y acordar detalles mediante la conversación entre perspectivas."
      }
    ],
    "nota": "Una historia negociable permite aclarar y acordar detalles mediante la conversación entre perspectivas.",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e04-q32",
    "enunciado": "Se redacta un criterio de aceptación como una tabla que relaciona cada modalidad de entrega con sus opciones permitidas. ¿Qué afirmación es correcta?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.2, p. 56; FL-4.5.2 (K2).",
    "origen": "autorada",
    "varianteDe": "en-que-formato-se-expresan-habitualmente-los-criterios-de-ac",
    "opciones": [
      {
        "texto": "Es inválido porque no usa Dado/Cuando/Entonces",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus admite formatos orientados a reglas y otros formatos claros."
      },
      {
        "texto": "Es un formato orientado a reglas, válido si es inequívoco",
        "correcta": true,
        "explicacion": "Correcto. Las correspondencias tabuladas entrada-salida son un ejemplo de criterio orientado a reglas."
      },
      {
        "texto": "Es necesariamente una prueba de caja blanca",
        "correcta": false,
        "explicacion": "Incorrecto. La tabla describe comportamiento, no estructura interna."
      },
      {
        "texto": "Es una historia de usuario completa por sí sola",
        "correcta": false,
        "explicacion": "Incorrecto. El criterio complementa la historia; no sustituye necesariamente su objetivo y valor."
      }
    ],
    "nota": "Las correspondencias tabuladas entrada-salida son un ejemplo de criterio orientado a reglas.",
    "objetivo": "FL-4.5.2"
  },
  {
    "id": "ctfl-e04-q33",
    "enunciado": "Una aseguradora aplica las siguientes reglas mutuamente excluyentes de cálculo de prima. Condiciones (en este orden): edad superior a 65, conductor novel, siniestros previos. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: V-- → prima alta; R2: FV- → prima media; R3: FFV → recargo; R4: FFF → prima base. Las combinaciones no representadas son inviables. Para el vector FFV, ¿cuál es la acción esperada del caso de prueba?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. ",
    "opciones": [
      {
        "texto": "prima base",
        "correcta": false,
        "explicacion": "Incorrecto. FFV satisface R3, cuya acción es «recargo»."
      },
      {
        "texto": "prima alta",
        "correcta": false,
        "explicacion": "Incorrecto. FFV satisface R3, cuya acción es «recargo»."
      },
      {
        "texto": "recargo",
        "correcta": true,
        "explicacion": "Correcto. FFV satisface R3, cuya acción es «recargo»."
      },
      {
        "texto": "prima media",
        "correcta": false,
        "explicacion": "Incorrecto. FFV satisface R3, cuya acción es «recargo»."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e04-q34",
    "enunciado": "¿Cuál sería un elemento apropiado de una lista de comprobación para una revisión manual de usabilidad de un formulario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.3, p. 54; FL-4.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "¿Es toda la aplicación perfecta?",
        "correcta": false,
        "explicacion": "Incorrecto. Es demasiado general y no se puede comprobar directamente."
      },
      {
        "texto": "¿Está disponible el entorno de prueba antes de empezar?",
        "correcta": false,
        "explicacion": "Incorrecto. Es más adecuado como criterio de entrada."
      },
      {
        "texto": "¿Pueden distinguirse visualmente los mensajes de error del texto ordinario, sin depender sólo del color?",
        "correcta": true,
        "explicacion": "Correcto. Es una condición concreta, independiente y comprobable directamente en la actividad manual descrita."
      },
      {
        "texto": "¿Se ejecutó automáticamente la compilación en CI?",
        "correcta": false,
        "explicacion": "Incorrecto. Es una comprobación automatizable, que el syllabus recomienda no introducir en estas listas."
      }
    ],
    "nota": "Es una condición concreta, independiente y comprobable directamente en la actividad manual descrita.",
    "objetivo": "FL-4.4.3"
  },
  {
    "id": "ctfl-e04-q35",
    "enunciado": "La migración de un catálogo podría dejar precios erróneos en el producto. Además, el proveedor podría entregar los datos de prueba después de la fecha acordada. ¿Cómo se clasifican ambos riesgos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2). Contrastado con CTFL v4.0.1, §5.2.2, p. 52.",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-riesgo-de-producto",
    "opciones": [
      {
        "texto": "Ambos son de proyecto porque los dos aparecen durante la migración.",
        "correcta": false,
        "explicacion": "No. La clasificación depende de qué se vea amenazado, no de cuándo surge: los precios erróneos afectan al producto."
      },
      {
        "texto": "Ambos son de producto porque los retrasos pueden acabar afectando a su calidad.",
        "correcta": false,
        "explicacion": "No. Que un retraso pueda tener consecuencias posteriores no cambia que la entrega tardía de datos amenaza directamente el calendario del proyecto."
      },
      {
        "texto": "Los precios erróneos son un riesgo de proyecto; la entrega tardía es un riesgo de producto.",
        "correcta": false,
        "explicacion": "No. Está invertido: un dato erróneo utilizado por el producto afecta a su corrección; la entrega tardía de datos de prueba afecta a la planificación."
      },
      {
        "texto": "Los precios erróneos son un riesgo de producto; la entrega tardía es un riesgo de proyecto.",
        "correcta": true,
        "explicacion": "Correcto. El primer riesgo afecta a la corrección del catálogo que usa el cliente. El segundo afecta al calendario y a la ejecución del proyecto."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e04-q36",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 4, 9 y 20 horas-persona, respectivamente. ¿Cuál es la estimación ponderada de tres puntos en horas-persona?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "E = (a + 4m + b)/6 = (4 + 4 × 9 + 20)/6 = 10 horas-persona.",
    "opciones": [
      {
        "texto": "10",
        "correcta": true,
        "explicacion": "Correcto. E = (a + 4m + b)/6 = (4 + 4 × 9 + 20)/6 = 10 horas-persona."
      },
      {
        "texto": "9",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 9 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (4 + 4 × 9 + 20)/6 = 10 horas-persona."
      },
      {
        "texto": "11",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 11 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (4 + 4 × 9 + 20)/6 = 10 horas-persona."
      },
      {
        "texto": "12",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 12 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (4 + 4 × 9 + 20)/6 = 10 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e04-q37",
    "enunciado": "Se aplica priorización basada en riesgo (mayor nivel de riesgo primero). Casos: A: riesgo 10, depende de C; B: riesgo 4, sin dependencias; C: riesgo 7, sin dependencias; D: riesgo 2, sin dependencias. Casos ya ejecutados: ninguno. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "C tiene 7 puntos de riesgo; el máximo entre los casos disponibles es 7 (C).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A todavía depende de C."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B tiene 4 puntos de riesgo; el máximo entre los casos disponibles es 7 (C)."
      },
      {
        "texto": "C",
        "correcta": true,
        "explicacion": "Correcto. C tiene 7 puntos de riesgo; el máximo entre los casos disponibles es 7 (C)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 2 puntos de riesgo; el máximo entre los casos disponibles es 7 (C)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e04-q38",
    "enunciado": "Un equipo ejecuta pruebas automatizadas de componentes e integración de componentes en cada integración continua para guiar el desarrollo. ¿A qué cuadrante corresponden según el modelo del syllabus?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.7, pp. 63–64; FL-5.1.7 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Q1",
        "correcta": true,
        "explicacion": "Correcto. Q1 está orientado a tecnología y apoya al equipo."
      },
      {
        "texto": "Q2",
        "correcta": false,
        "explicacion": "Incorrecto. Q2 está orientado a negocio y apoya al equipo."
      },
      {
        "texto": "Q3",
        "correcta": false,
        "explicacion": "Incorrecto. Q3 está orientado a negocio y critica el producto."
      },
      {
        "texto": "Q4",
        "correcta": false,
        "explicacion": "Incorrecto. Q4 está orientado a tecnología y critica el producto."
      }
    ],
    "nota": "Q1 está orientado a tecnología y apoya al equipo.",
    "objetivo": "FL-5.1.7"
  },
  {
    "id": "ctfl-e04-q39",
    "enunciado": "¿Qué debe incluir el informe de compleción de la prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Solo los casos de prueba que pasaron",
        "correcta": false,
        "explicacion": "No. Debe informar también de los fallidos y del estado global."
      },
      {
        "texto": "Únicamente el presupuesto invertido",
        "correcta": false,
        "explicacion": "No. El presupuesto no es el contenido central de este informe."
      },
      {
        "texto": "El código fuente del sistema",
        "correcta": false,
        "explicacion": "No. El código no forma parte del informe de compleción."
      },
      {
        "texto": "Resumen de las pruebas realizadas y de los defectos no resueltos",
        "correcta": true,
        "explicacion": "Correcto. El informe de compleción resume las pruebas realizadas, métricas, defectos no resueltos, riesgos no mitigados y lecciones aprendidas."
      }
    ],
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e04-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos actividades corresponden al apoyo de herramientas DevOps en el catálogo?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "Forma parte del canal DevOps. Son prácticas técnicas apoyadas.",
    "opciones": [
      {
        "texto": "Medir directamente usabilidad mediante observación manual como única función.",
        "correcta": false,
        "explicacion": "Incorrecto. No es el apoyo DevOps descrito."
      },
      {
        "texto": "Construcción automatizada del software.",
        "correcta": true,
        "explicacion": "Correcto. Forma parte del canal DevOps."
      },
      {
        "texto": "Integración continua y entrega continua.",
        "correcta": true,
        "explicacion": "Correcto. Son prácticas técnicas apoyadas."
      },
      {
        "texto": "Evaluar manualmente si una historia aporta valor.",
        "correcta": false,
        "explicacion": "Incorrecto. Es actividad humana de colaboración y análisis."
      },
      {
        "texto": "Generar datos de prueba como única función.",
        "correcta": false,
        "explicacion": "Incorrecto. Es diseño e implementación."
      }
    ],
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
