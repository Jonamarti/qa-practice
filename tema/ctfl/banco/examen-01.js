/* Banco migrado del examen de práctica 1. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e01-q01",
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
        "texto": "Encontrar tantos fallos como sea posible para demostrar que el software funciona",
        "correcta": false,
        "explicacion": "No. La prueba no intenta demostrar que el software funciona; de hecho, las pruebas demuestran la presencia de defectos, no su ausencia. Además, el objetivo no es \"maximizar fallos\", sino proporcionar información sobre la calidad."
      },
      {
        "texto": "Ofrecer datos objetivos sobre la calidad del software que se está probando",
        "correcta": true,
        "explicacion": "Correcto. Evaluar productos de trabajo y proporcionar información a los implicados para tomar decisiones informadas son objetivos de prueba."
      },
      {
        "texto": "Garantizar que el software está libre de defectos antes de la entrega",
        "correcta": false,
        "explicacion": "No. Garantizar la ausencia total de defectos contradice el principio de que la prueba muestra la presencia, no la ausencia de defectos. Las pruebas exhaustivas son imposibles."
      },
      {
        "texto": "Demostrar la ausencia total de defectos en el sistema",
        "correcta": false,
        "explicacion": "No. Es imposible demostrar la ausencia total de defectos: siempre pueden existir defectos no detectados (principio de las pruebas exhaustivas imposibles)."
      }
    ],
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e01-q02",
    "enunciado": "Una prueba dinámica revela que un pedido válido no puede confirmarse. ¿Qué distingue las actividades de prueba y depuración?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.2, p. 17; FL-1.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La prueba reproduce el comportamiento para evaluar y revelar fallos; la depuración reproduce el fallo, diagnostica y corrige su causa",
        "correcta": true,
        "explicacion": "Correcto. Son actividades distintas; tras corregir, la prueba de confirmación comprueba si se resolvió el problema."
      },
      {
        "texto": "La prueba debe modificar el código para que el resultado pase",
        "correcta": false,
        "explicacion": "Incorrecto. Corregir la causa del fallo es depuración, no la actividad de prueba."
      },
      {
        "texto": "Depurar es medir la cobertura de requisitos",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura es una medida de prueba."
      },
      {
        "texto": "La diferencia depende exclusivamente de quién realiza la actividad",
        "correcta": false,
        "explicacion": "Incorrecto. Los roles no definen por sí solos la actividad."
      }
    ],
    "nota": "Son actividades distintas; tras corregir, la prueba de confirmación comprueba si se resolvió el problema.",
    "objetivo": "FL-1.1.2"
  },
  {
    "id": "ctfl-e01-q03",
    "enunciado": "Por presión de tiempo, una persona interpreta mal una regla y escribe una condición invertida. Al ejecutar el programa, se aplica un descuento incorrecto. ¿Qué clasificación es adecuada si el análisis confirma que la presión de tiempo es la razón fundamental?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Presión = defecto; equivocación = fallo; condición = error; descuento = causa raíz",
        "correcta": false,
        "explicacion": "Incorrecto. La presión es un factor causal, no un defecto del producto."
      },
      {
        "texto": "Presión = causa raíz; interpretación equivocada = error; condición invertida = defecto; descuento incorrecto observado = fallo",
        "correcta": true,
        "explicacion": "Correcto. La equivocación humana introduce un defecto del producto de trabajo que, bajo las condiciones descritas, da lugar al fallo observado."
      },
      {
        "texto": "Presión = fallo; interpretación = defecto; condición = causa raíz; descuento = error",
        "correcta": false,
        "explicacion": "Incorrecto. La condición invertida es el defecto y el descuento incorrecto es el fallo."
      },
      {
        "texto": "Presión = error; interpretación = fallo; condición = defecto; descuento = causa raíz",
        "correcta": false,
        "explicacion": "Incorrecto. La causa raíz es la razón fundamental confirmada, no el resultado observable."
      }
    ],
    "nota": "La equivocación humana introduce un defecto del producto de trabajo que, bajo las condiciones descritas, da lugar al fallo observado.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e01-q04",
    "enunciado": "Un equipo pretende probar todas las combinaciones de un sistema complejo, aunque el número es inabarcable. ¿Qué principio orienta mejor la decisión?",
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
        "explicacion": "Incorrecto. El desgaste afecta a la detección de nuevos defectos al repetir pruebas."
      },
      {
        "texto": "Los defectos se agrupan",
        "correcta": false,
        "explicacion": "Incorrecto. La agrupación describe la concentración de defectos o fallos."
      },
      {
        "texto": "La prueba exhaustiva es imposible salvo en casos triviales",
        "correcta": true,
        "explicacion": "Correcto. En sistemas no triviales se seleccionan y priorizan pruebas usando técnicas y riesgos."
      },
      {
        "texto": "La falacia de la ausencia de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La falacia se refiere a que verificar requisitos no garantiza satisfacer necesidades."
      }
    ],
    "nota": "En sistemas no triviales se seleccionan y priorizan pruebas usando técnicas y riesgos.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e01-q05",
    "enunciado": "Según el principio de \"agrupación de defectos\", ¿qué afirma la experiencia en la mayoría de los proyectos?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Todos los módulos tienen la misma cantidad de defectos",
        "correcta": false,
        "explicacion": "No. La experiencia muestra justo lo contrario: los defectos no se reparten de forma uniforme entre los módulos."
      },
      {
        "texto": "Un pequeño número de módulos contiene la mayoría de los defectos",
        "correcta": true,
        "explicacion": "Correcto. Una pequeña parte de los componentes suele contener la mayoría de defectos descubiertos o causar la mayoría de fallos operativos; ilustra el principio de Pareto, sin exigir un porcentaje fijo."
      },
      {
        "texto": "Los defectos se distribuyen uniformemente entre todos los módulos",
        "correcta": false,
        "explicacion": "No. Contradice el principio: la distribución de defectos no es uniforme, sino concentrada en unas pocas áreas."
      },
      {
        "texto": "Los módulos más grandes siempre tienen más defectos",
        "correcta": false,
        "explicacion": "No. El tamaño por sí solo no garantiza mayor número de defectos; la agrupación se observa o estima y sirve para orientar la prueba basada en riesgos."
      }
    ],
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e01-q06",
    "enunciado": "Los casos ya están diseñados. El equipo prepara datos, crea guiones, agrupa casos en procedimientos y comprueba la configuración del entorno. ¿A qué actividad corresponde principalmente ese trabajo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.1, pp. 21–22; FL-1.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. El análisis identifica y prioriza condiciones a partir de la base de prueba."
      },
      {
        "texto": "Compleción de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La compleción archiva productos y extrae lecciones en hitos."
      },
      {
        "texto": "Monitorización de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La monitorización compara el avance con el plan."
      },
      {
        "texto": "Implementación de la prueba",
        "correcta": true,
        "explicacion": "Correcto. La implementación prepara los productos y el entorno necesarios para ejecutar los casos."
      }
    ],
    "nota": "La implementación prepara los productos y el entorno necesarios para ejecutar los casos.",
    "objetivo": "FL-1.4.1"
  },
  {
    "id": "ctfl-e01-q07",
    "enunciado": "¿Qué aporta la trazabilidad que vincula la base de prueba con los productos de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.4, p. 24; FL-1.4.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Garantiza que todos los defectos serán encontrados",
        "correcta": false,
        "explicacion": "No. La trazabilidad no garantiza encontrar todos los defectos; eso contradice el principio de que las pruebas muestran la presencia, no la ausencia de defectos."
      },
      {
        "texto": "Permite evaluar el impacto de los cambios y determinar la cobertura alcanzada",
        "correcta": true,
        "explicacion": "Correcto. La trazabilidad conecta base de prueba, condiciones, casos y resultados; permite evaluar el impacto de los cambios, determinar la cobertura alcanzada y analizar el riesgo residual."
      },
      {
        "texto": "Asegura que el presupuesto del proyecto no se exceda",
        "correcta": false,
        "explicacion": "No. La trazabilidad no controla el presupuesto; eso es parte de la gestión del proyecto/prueba."
      },
      {
        "texto": "Elimina la necesidad de realizar pruebas de regresión",
        "correcta": false,
        "explicacion": "No. Al contrario, la trazabilidad ayuda a determinar QUÉ re-probar ante un cambio, pero no elimina la necesidad de la regresión."
      }
    ],
    "objetivo": "FL-1.4.4"
  },
  {
    "id": "ctfl-e01-q08",
    "enunciado": "¿Cuál de los siguientes es un nivel de prueba según ISTQB?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de código",
        "correcta": false,
        "explicacion": "No. \"Prueba de código\" no es un nivel de prueba ISTQB. Los niveles son: componente, integración de componentes, sistema, integración de sistemas y aceptación."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": true,
        "explicacion": "Correcto. La prueba de sistema es un nivel de prueba: verifica el comportamiento del sistema completo, tanto funcional como no funcional."
      },
      {
        "texto": "Prueba de base de datos",
        "correcta": false,
        "explicacion": "No. Una base de datos puede formar parte del objeto de prueba; no identifica por sí misma uno de los cinco niveles."
      },
      {
        "texto": "Prueba de interfaz de usuario",
        "correcta": false,
        "explicacion": "No. La interfaz de usuario puede utilizarse para pruebas en diferentes niveles."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e01-q09",
    "enunciado": "Un equipo comprueba la comunicación entre el componente de cálculo de precios y el de descuentos dentro de una misma aplicación. ¿Qué nivel de prueba describe principalmente esta actividad?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Componente",
        "correcta": false,
        "explicacion": "Incorrecto. Componente se centra en elementos aislados."
      },
      {
        "texto": "Sistema",
        "correcta": false,
        "explicacion": "Incorrecto. Sistema se centra en el comportamiento y capacidades del sistema completo."
      },
      {
        "texto": "Integración de componentes",
        "correcta": true,
        "explicacion": "Correcto. La integración de componentes se centra en interfaces e interacciones entre componentes."
      },
      {
        "texto": "Integración de sistemas",
        "correcta": false,
        "explicacion": "Incorrecto. La integración de sistemas trata interfaces con otros sistemas o servicios externos."
      }
    ],
    "nota": "La integración de componentes se centra en interfaces e interacciones entre componentes.",
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e01-q10",
    "enunciado": "Un defecto en la validación de una factura se corrige modificando dos condiciones del código. Se ejecutan los casos que fallaban y se añaden otros para cubrir los cambios necesarios para corregirlo. ¿Qué describe mejor la finalidad de esas pruebas?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Confirmar que el defecto original se ha corregido",
        "correcta": true,
        "explicacion": "Correcto. La confirmación puede incluir casos previamente fallidos y pruebas nuevas relacionadas con la corrección."
      },
      {
        "texto": "Demostrar que no queda ningún defecto en todo el producto",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba no puede demostrar ausencia total de defectos."
      },
      {
        "texto": "Evaluar exclusivamente la preparación para el despliegue",
        "correcta": false,
        "explicacion": "Incorrecto. La preparación para el despliegue es objetivo de aceptación."
      },
      {
        "texto": "Medir la productividad del equipo",
        "correcta": false,
        "explicacion": "Incorrecto. No mide productividad."
      }
    ],
    "nota": "La confirmación puede incluir casos previamente fallidos y pruebas nuevas relacionadas con la corrección.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e01-q11",
    "enunciado": "¿Cuál de las siguientes es una ventaja de DevOps para la prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.4, pp. 30–31; FL-2.1.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Elimina la necesidad de pruebas manuales por completo",
        "correcta": false,
        "explicacion": "No. DevOps no elimina las pruebas manuales; automatiza muchas, pero el criterio y la exploración manual siguen siendo necesarios."
      },
      {
        "texto": "Proporciona retroalimentación rápida sobre la calidad del código",
        "correcta": true,
        "explicacion": "Correcto. DevOps promueve colaboración entre desarrollo, prueba y operaciones, integración y entrega continuas y retroalimentación rápida sobre el código y los efectos de los cambios."
      },
      {
        "texto": "Reduce la necesidad de integración continua",
        "correcta": false,
        "explicacion": "No. DevOps promueve prácticas como integración y entrega continuas."
      },
      {
        "texto": "Aumenta la necesidad de pruebas repetitivas manuales",
        "correcta": false,
        "explicacion": "No. DevOps tiende a automatizar las pruebas repetitivas para que sean rápidas y frecuentes."
      }
    ],
    "objetivo": "FL-2.1.4"
  },
  {
    "id": "ctfl-e01-q12",
    "enunciado": "Se revisan especificaciones, se preparan casos antes de implementar y se ejecutan pruebas de componente al integrar código. ¿Qué afirmación sobre el desplazamiento a la izquierda es correcta?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.5, pp. 31–32; FL-2.1.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Obliga a eliminar las pruebas de sistema y aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Las pruebas posteriores siguen siendo necesarias según el contexto."
      },
      {
        "texto": "Sólo consiste en adelantar la ejecución de pruebas dinámicas",
        "correcta": false,
        "explicacion": "Incorrecto. También incluye revisiones, diseño y análisis estático."
      },
      {
        "texto": "No requiere esfuerzo adicional al principio del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. Puede implicar formación, costes y esfuerzo iniciales adicionales."
      },
      {
        "texto": "Adelanta actividades de prueba sin descuidar las que correspondan a etapas posteriores",
        "correcta": true,
        "explicacion": "Correcto. Adelantar las actividades permite detectar problemas antes, sin suprimir otros niveles."
      }
    ],
    "nota": "Adelantar las actividades permite detectar problemas antes, sin suprimir otros niveles.",
    "objetivo": "FL-2.1.5"
  },
  {
    "id": "ctfl-e01-q13",
    "enunciado": "¿Qué tipo de prueba evalúa atributos como eficiencia de desempeño, usabilidad y seguridad?",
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
        "explicacion": "No. La prueba funcional evalúa QUÉ hace el sistema (funciones y reglas de negocio), no \"cómo se comporta\"."
      },
      {
        "texto": "Prueba no funcional",
        "correcta": true,
        "explicacion": "Correcto. Eficiencia de desempeño, usabilidad y seguridad figuran entre las características de calidad no funcionales."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. Sistema es un nivel de prueba; también pueden evaluarse características no funcionales en otros niveles."
      },
      {
        "texto": "Prueba de caja blanca",
        "correcta": false,
        "explicacion": "No. Caja blanca describe una base estructural, no la característica de calidad que se evalúa; puede combinarse con objetivos no funcionales."
      }
    ],
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e01-q14",
    "enunciado": "Una revisión encuentra reglas contradictorias y una prueba dinámica revela un cálculo incorrecto. ¿Qué diferencia explica los hallazgos?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.3, pp. 39–40; FL-3.1.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Todos los defectos están en código.",
        "correcta": false,
        "explicacion": "Incorrecto. También existen en otros productos de trabajo."
      },
      {
        "texto": "La revisión encuentra directamente un defecto y la dinámica provoca un fallo que se analiza después.",
        "correcta": true,
        "explicacion": "Correcto. La estática no necesita ejecutar el software; a partir de los fallos dinámicos se determinan defectos."
      },
      {
        "texto": "Ambas necesitan ejecutar el sistema.",
        "correcta": false,
        "explicacion": "Incorrecto. Una revisión no ejecuta el software."
      },
      {
        "texto": "Sólo la dinámica detecta defectos.",
        "correcta": false,
        "explicacion": "Incorrecto. La estática los identifica directamente."
      }
    ],
    "nota": "La estática no necesita ejecutar el software; a partir de los fallos dinámicos se determinan defectos.",
    "objetivo": "FL-3.1.3"
  },
  {
    "id": "ctfl-e01-q15",
    "enunciado": "Según el proceso genérico del syllabus, ¿qué orden tienen las cinco actividades de revisión?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación; inicio; revisión individual; comunicación y análisis; corrección y suministro de información.",
        "correcta": true,
        "explicacion": "Correcto. Se define alcance, se prepara a participantes, se registran y analizan anomalías y se sigue su corrección."
      },
      {
        "texto": "Inicio; planificación; revisión individual; comunicación y análisis; corrección y suministro de información.",
        "correcta": false,
        "explicacion": "Incorrecto. La planificación precede al inicio."
      },
      {
        "texto": "Planificación; revisión individual; inicio; comunicación y análisis; corrección y suministro de información.",
        "correcta": false,
        "explicacion": "Incorrecto. El inicio prepara a los revisores antes de la revisión individual."
      },
      {
        "texto": "Planificación; inicio; corrección y suministro de información; revisión individual; comunicación y análisis.",
        "correcta": false,
        "explicacion": "Incorrecto. La corrección se sigue tras analizar anomalías."
      }
    ],
    "nota": "Se define alcance, se prepara a participantes, se registran y analizan anomalías y se sigue su corrección.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e01-q16",
    "enunciado": "Se exige seguir el proceso genérico completo y recopilar métricas para mejorar el proceso. ¿Qué tipo de revisión encaja mejor?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisión informal.",
        "correcta": false,
        "explicacion": "Incorrecto. No exige proceso definido ni salida formal documentada."
      },
      {
        "texto": "Revisión guiada.",
        "correcta": false,
        "explicacion": "Incorrecto. La dirige el autor; no se exige revisión individual previa."
      },
      {
        "texto": "Revisión técnica.",
        "correcta": false,
        "explicacion": "Incorrecto. Busca consenso y decisiones técnicas; la inspección es el tipo más formal."
      },
      {
        "texto": "Inspección.",
        "correcta": true,
        "explicacion": "Correcto. Es la más formal y sigue el proceso completo, recopilando métricas."
      }
    ],
    "nota": "Es la más formal y sigue el proceso completo, recopilando métricas.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e01-q17",
    "enunciado": "¿Qué rol facilita las reuniones de revisión, gestiona el tiempo y fomenta un entorno seguro de participación?",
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
        "explicacion": "Incorrecto. Decide qué se revisa y aporta recursos."
      },
      {
        "texto": "Escriba.",
        "correcta": false,
        "explicacion": "Incorrecto. Recopila anomalías y registra información."
      },
      {
        "texto": "Moderador o facilitador.",
        "correcta": true,
        "explicacion": "Correcto. Asegura funcionamiento eficaz de las reuniones, incluida la mediación."
      },
      {
        "texto": "Líder de la revisión.",
        "correcta": false,
        "explicacion": "Incorrecto. Asume responsabilidad general, selecciona participantes y organiza cuándo y dónde."
      }
    ],
    "nota": "Asegura funcionamiento eficaz de las reuniones, incluida la mediación.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e01-q18",
    "enunciado": "¿Cuál es un factor de éxito de las revisiones?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.5, p. 43; FL-3.2.5 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No definir criterios de salida medibles.",
        "correcta": false,
        "explicacion": "Incorrecto. Se recomiendan objetivos claros y criterios medibles."
      },
      {
        "texto": "Proporcionar tiempo suficiente para prepararse.",
        "correcta": true,
        "explicacion": "Correcto. La preparación es un factor explícito de éxito."
      },
      {
        "texto": "Evaluar el rendimiento individual como objetivo.",
        "correcta": false,
        "explicacion": "Incorrecto. Evaluar participantes nunca debe ser un objetivo."
      },
      {
        "texto": "Evitar formar a los participantes.",
        "correcta": false,
        "explicacion": "Incorrecto. La formación adecuada contribuye al éxito."
      }
    ],
    "nota": "La preparación es un factor explícito de éxito.",
    "objetivo": "FL-3.2.5"
  },
  {
    "id": "ctfl-e01-q19",
    "enunciado": "¿En qué se diferencian las técnicas de caja negra de las técnicas de caja blanca?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las de caja negra se basan en la estructura interna; las de caja blanca en la especificación",
        "correcta": false,
        "explicacion": "No. Está invertido: la caja negra se apoya en la especificación y las de caja blanca en la estructura interna."
      },
      {
        "texto": "Las de caja negra se basan en la especificación; las de caja blanca en la estructura interna",
        "correcta": true,
        "explicacion": "Correcto. Las técnicas de caja negra derivan valores de prueba de la especificación/requisitos sin mirar la implementación; las de caja blanca se basan en el código o arquitectura interna."
      },
      {
        "texto": "Las de caja negra solo las usan desarrolladores; las de caja blanca solo los testers",
        "correcta": false,
        "explicacion": "No. No están restringidas por rol; la elección depende de la técnica y el nivel de prueba, no de quién la aplica."
      },
      {
        "texto": "No hay diferencia, son términos intercambiables",
        "correcta": false,
        "explicacion": "No. Son categorías distintas: se diferencian en la fuente de información (especificación vs estructura interna) de la que derivan los casos de prueba."
      }
    ],
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e01-q20",
    "enunciado": "Un campo numérico recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 1, válido de 1 a 100 inclusive y mayor que 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 0, 50, 101; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "0, 50, 101",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 0, 50 y 101, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "1, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "0, 1, 100, 101",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "0, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e01-q21",
    "enunciado": "Un campo numérico recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 1, válido de 1 a 100 inclusive y mayor que 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 0, 1, 100, 101; todos los valores frontera.",
    "opciones": [
      {
        "texto": "0, 50, 101",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 1, 100."
      },
      {
        "texto": "0, 1, 100, 101",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 0, 1, 100, 101. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "0, 1, 50, 100, 101",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 50 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "1, 2, 99, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 0, 101."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e01-q22",
    "enunciado": "Un campo numérico recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 1, válido de 1 a 100 inclusive y mayor que 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: -1, 0, 1, 2, 99, 100, 101, 102; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "0, 1, 2, 99, 100, 101",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: -1, 102."
      },
      {
        "texto": "0, 1, 100, 101",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos -1, 2, 99, 102."
      },
      {
        "texto": "-1, 0, 1, 2, 99, 100, 101, 102",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 0, 1, 100, 101. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es -1, 0, 1, 2, 99, 100, 101, 102."
      },
      {
        "texto": "1, 2, 99, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan -1, 0, 101, 102."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e01-q23",
    "enunciado": "Una tienda decide si cobra el envío. Condiciones (en este orden): cliente premium, compra superior a 100 €. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV → gratis; R2: VF → gratis; R3: FV → gratis; R4: FF → con cargo. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): VV, VF, FF. ¿Cuál de los siguientes vectores añadiría la cobertura de una regla aún no practicada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. Reglas ya cubiertas: R1, R2, R4.",
    "opciones": [
      {
        "texto": "FF",
        "correcta": false,
        "explicacion": "Incorrecto. FF practica R4, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "FV",
        "correcta": true,
        "explicacion": "Correcto. FV practica R3, aún no cubierta."
      },
      {
        "texto": "VF",
        "correcta": false,
        "explicacion": "Incorrecto. VF practica R2, ya cubierta por los casos ejecutados."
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
    "id": "ctfl-e01-q24",
    "enunciado": "¿Qué relación existe entre la cobertura de rama y la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "varianteDe": "que-cobertura-es-mas-fuerte-subsume-a-la-otra",
    "opciones": [
      {
        "texto": "El 100 % de rama garantiza el 100 % de sentencia",
        "correcta": true,
        "explicacion": "Correcto. Al practicar todas las ramas del flujo de control se practican todas las sentencias ejecutables."
      },
      {
        "texto": "El 100 % de sentencia garantiza el 100 % de rama",
        "correcta": false,
        "explicacion": "Incorrecto. Una sentencia puede ejecutarse aunque no se practiquen todas las ramas."
      },
      {
        "texto": "Ambas miden únicamente decisiones",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de sentencia mide sentencias ejecutables; la de rama mide transferencias de control."
      },
      {
        "texto": "No existe relación entre ellas",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de rama subsume a la de sentencia."
      }
    ],
    "nota": "Al practicar todas las ramas del flujo de control se practican todas las sentencias ejecutables.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e01-q25",
    "enunciado": "¿Qué diferencia a la prueba exploratoria de la simple ejecución de un guion detallado ya definido?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Diseñar, ejecutar y evaluar pruebas mientras se aprende sobre el objeto de prueba",
        "correcta": true,
        "explicacion": "Correcto. El aprendizaje orienta el diseño, la ejecución y la evaluación simultáneos."
      },
      {
        "texto": "No registrar los descubrimientos en ningún caso",
        "correcta": false,
        "explicacion": "Incorrecto. Es posible documentar pasos y hallazgos mediante hojas de sesión."
      },
      {
        "texto": "Exigir un contrato y una sesión formal en toda prueba exploratoria",
        "correcta": false,
        "explicacion": "Incorrecto. Las sesiones con contrato son una forma de estructurarla, no una condición universal."
      },
      {
        "texto": "Ejecutar pruebas sin objetivos ni evaluar resultados",
        "correcta": false,
        "explicacion": "Incorrecto. Explorar implica evaluar y aprender; puede haber objetivos y documentación."
      }
    ],
    "nota": "El aprendizaje orienta el diseño, la ejecución y la evaluación simultáneos.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e01-q26",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como cliente quiero recuperar un recibo para consultarlo. Criterios de aceptación: C1: recibo propio existente → mostrar recibo; C2: recibo propio inexistente → mostrar aviso de no encontrado; C3: recibo de otro cliente → denegar acceso. La suite contiene casos correctos para C1, C2. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "recibo propio existente → mostrar recibo",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      },
      {
        "texto": "recibo de otro cliente → mostrar recibo",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C3: denegar acceso."
      },
      {
        "texto": "recibo de otro cliente → denegar acceso",
        "correcta": true,
        "explicacion": "Correcto. Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "recibo propio inexistente → mostrar aviso de no encontrado",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      }
    ],
    "nota": "Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e01-q27",
    "enunciado": "Una historia incluye un criterio escrito como «Dado un usuario autenticado, cuando solicita su recibo, entonces puede visualizarlo» y otro como una tabla que relaciona tipos de pedido con estados permitidos. ¿Cómo se clasifican respectivamente?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.2, p. 56; FL-4.5.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ambos orientados a reglas",
        "correcta": false,
        "explicacion": "Incorrecto. El primer criterio describe una secuencia contextualizada."
      },
      {
        "texto": "Orientado a reglas y orientado al escenario",
        "correcta": false,
        "explicacion": "Incorrecto. El orden está invertido."
      },
      {
        "texto": "Orientado al escenario y orientado a reglas",
        "correcta": true,
        "explicacion": "Correcto. Dado/Cuando/Entonces ejemplifica un escenario; la tabla de correspondencias expresa reglas."
      },
      {
        "texto": "Ninguno puede ser un criterio de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos formatos pueden expresar condiciones de aceptación inequívocas."
      }
    ],
    "nota": "Dado/Cuando/Entonces ejemplifica un escenario; la tabla de correspondencias expresa reglas.",
    "objetivo": "FL-4.5.2"
  },
  {
    "id": "ctfl-e01-q28",
    "enunciado": "Máquina expendedora. Estados: Esperando, MonedaInsertada, ProductoSeleccionado, Entregado. Estado inicial: Esperando; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Esperando — insertar → MonedaInsertada; MonedaInsertada — seleccionar → ProductoSeleccionado; ProductoSeleccionado — entregar → Entregado; MonedaInsertada — cancelar → Esperando; ProductoSeleccionado — cancelar → Esperando. No existen otras transiciones válidas. Caso ejecutado: insertar, seleccionar, cancelar, insertar, seleccionar, entregar. ¿Qué fracción de las transiciones válidas únicas cubre el caso?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 5.",
    "opciones": [
      {
        "texto": "3/5",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican 4 de 5 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      },
      {
        "texto": "5/5",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican 4 de 5 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      },
      {
        "texto": "4/5",
        "correcta": true,
        "explicacion": "Correcto. Se practican 4 de 5 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      },
      {
        "texto": "2/5",
        "correcta": false,
        "explicacion": "Incorrecto. Se practican 4 de 5 transiciones válidas distintas; las repeticiones no incrementan la cobertura."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e01-q29",
    "enunciado": "¿Cuál de los siguientes es un riesgo de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-riesgo-de-producto",
    "opciones": [
      {
        "texto": "La dirección traslada a dos probadores a otro proyecto",
        "correcta": false,
        "explicacion": "No. Eso es un riesgo de proyecto: afecta a la disponibilidad de recursos y a la planificación."
      },
      {
        "texto": "Falta de presupuesto para herramientas de prueba",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto: amenaza la ejecución y la financiación, no a la calidad del producto."
      },
      {
        "texto": "El sistema tarda en responder más de lo pactado con el usuario",
        "correcta": true,
        "explicacion": "Correcto. Es un riesgo de producto: amenaza la calidad del propio sistema (incumplimiento de un requisito no funcional de rendimiento)."
      },
      {
        "texto": "Los implicados tienen expectativas imprecisas",
        "correcta": false,
        "explicacion": "No. Las expectativas imprecisas de los implicados son un riesgo de proyecto (pueden cambiar el alcance y generar retrabajo)."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e01-q30",
    "enunciado": "Se estima que un riesgo de producto tiene una probabilidad del 25 % y un impacto económico de 8000 euros si se materializa. En un análisis cuantitativo, ¿cuál es su nivel de riesgo, expresado en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-riesgo-de-proyecto",
    "opciones": [
      {
        "texto": "200",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 200 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,25 × 8000 = 2000 euros."
      },
      {
        "texto": "32000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 32000 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,25 × 8000 = 2000 euros."
      },
      {
        "texto": "8000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 8000 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,25 × 8000 = 2000 euros."
      },
      {
        "texto": "2000",
        "correcta": true,
        "explicacion": "Correcto. Nivel = probabilidad × impacto = 0,25 × 8000 = 2000 euros."
      }
    ],
    "nota": "Nivel = probabilidad × impacto = 0,25 × 8000 = 2000 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e01-q31",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 2, 11 y 14 horas-persona, respectivamente. Con la versión ponderada de la estimación de tres puntos del syllabus, ¿cuál es la desviación estándar en horas-persona? Redondea a dos decimales si es necesario.",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "SD = (b − a)/6 = (14 − 2)/6 = 2 horas-persona. La estimación ponderada E es 10, no SD.",
    "opciones": [
      {
        "texto": "2",
        "correcta": true,
        "explicacion": "Correcto. SD = (b − a)/6 = (14 − 2)/6 = 2 horas-persona. La estimación ponderada E es 10, no SD."
      },
      {
        "texto": "1",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 1 no corresponde al procedimiento indicado. SD = (b − a)/6 = (14 − 2)/6 = 2 horas-persona. La estimación ponderada E es 10, no SD."
      },
      {
        "texto": "3",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 3 no corresponde al procedimiento indicado. SD = (b − a)/6 = (14 − 2)/6 = 2 horas-persona. La estimación ponderada E es 10, no SD."
      },
      {
        "texto": "4",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 4 no corresponde al procedimiento indicado. SD = (b − a)/6 = (14 − 2)/6 = 2 horas-persona. La estimación ponderada E es 10, no SD."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e01-q32",
    "enunciado": "Se aplica priorización basada en riesgo (mayor nivel de riesgo primero). Casos: A: riesgo 9, sin dependencias; B: riesgo 6, sin dependencias; C: riesgo 3, sin dependencias; D: riesgo 1, sin dependencias. Casos ya ejecutados: ninguno. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "A tiene 9 puntos de riesgo; el máximo entre los casos disponibles es 9 (A).",
    "opciones": [
      {
        "texto": "A",
        "correcta": true,
        "explicacion": "Correcto. A tiene 9 puntos de riesgo; el máximo entre los casos disponibles es 9 (A)."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B tiene 6 puntos de riesgo; el máximo entre los casos disponibles es 9 (A)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 3 puntos de riesgo; el máximo entre los casos disponibles es 9 (A)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 1 puntos de riesgo; el máximo entre los casos disponibles es 9 (A)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e01-q33",
    "enunciado": "En el modelo de pirámide de prueba con capas de componente, integración y E2E, ¿qué pruebas suelen ser más numerosas?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pruebas de sistema",
        "correcta": false,
        "explicacion": "Incorrecto. Las pruebas de nivel superior suelen abarcar más funcionalidad y necesitarse en menor número que las de componente."
      },
      {
        "texto": "Pruebas de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Las pruebas de nivel superior suelen abarcar más funcionalidad y necesitarse en menor número que las de componente."
      },
      {
        "texto": "Pruebas de componente (unitarias)",
        "correcta": true,
        "explicacion": "Correcto. Las pruebas de componente son pequeñas, aisladas y rápidas; suelen necesitarse muchas. La nomenclatura y el número de capas pueden variar entre modelos."
      },
      {
        "texto": "Pruebas de integración de sistemas",
        "correcta": false,
        "explicacion": "Incorrecto. Las pruebas de nivel superior suelen abarcar más funcionalidad y necesitarse en menor número que las de componente."
      }
    ],
    "nota": "La pirámide es un modelo orientativo; no prescribe un número fijo de capas.",
    "objetivo": "FL-5.1.6"
  },
  {
    "id": "ctfl-e01-q34",
    "enunciado": "Según la clasificación de métricas del apartado 5.3.1 del syllabus, ¿cuál de las siguientes es una métrica de calidad de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1). Contrastado con CTFL v4.0.1, §5.3.1, p. 54.",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-calidad-de-producto",
    "opciones": [
      {
        "texto": "Número de casos de prueba ejecutados",
        "correcta": false,
        "explicacion": "No. Es una métrica de avance de la prueba (progreso del esfuerzo), no de la calidad del producto."
      },
      {
        "texto": "Número de defectos encontrados",
        "correcta": false,
        "explicacion": "No. En esta clasificación pertenece a las métricas de defectos, aunque aporta información sobre la calidad."
      },
      {
        "texto": "Tiempo medio hasta el fallo (MTTF)",
        "correcta": true,
        "explicacion": "Correcto. El tiempo medio hasta el fallo es un indicador de fiabilidad del producto y se enumera en esta categoría del apartado 5.3.1."
      },
      {
        "texto": "Horas invertidas en pruebas",
        "correcta": false,
        "explicacion": "No. Las horas invertidas en pruebas miden el esfuerzo y se clasifican como avance del proyecto."
      }
    ],
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e01-q35",
    "enunciado": "¿Qué documento se produce al finalizar las actividades de prueba de un proyecto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Informe de avance de la prueba",
        "correcta": false,
        "explicacion": "No. El informe de avance se emite DURANTE la prueba para reportar el estado, no al finalizarla."
      },
      {
        "texto": "Informe de compleción de la prueba",
        "correcta": true,
        "explicacion": "Correcto. Al finalizar las actividades de prueba se entrega el informe de compleción: resumen de pruebas, métricas, defectos no resueltos, riesgos no mitigados y lecciones aprendidas."
      },
      {
        "texto": "Plan de prueba",
        "correcta": false,
        "explicacion": "No. El plan documenta objetivos, recursos y enfoque, y puede actualizarse durante el proyecto; no es el informe de cierre."
      },
      {
        "texto": "Informe de defectos",
        "correcta": false,
        "explicacion": "No. El informe de defectos describe defectos individuales a lo largo del proceso; no es el documento de cierre de la prueba."
      }
    ],
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e01-q36",
    "enunciado": "¿Cuál de las siguientes opciones describe la gestión de la configuración en el contexto de pruebas?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.4.1, p. 71; FL-5.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Definir los objetivos de prueba del proyecto",
        "correcta": false,
        "explicacion": "No. Definir objetivos es parte de la planificación de la prueba, no de la gestión de configuración."
      },
      {
        "texto": "Controlar las versiones de los productos de prueba y asegurar que todos trabajan con la versión correcta",
        "correcta": true,
        "explicacion": "Correcto. La gestión de configuración identifica, versiona y controla los productos de prueba (planes, casos, scripts, datos) y garantiza que todos trabajan con la versión correcta."
      },
      {
        "texto": "Estimar el esfuerzo necesario para las pruebas",
        "correcta": false,
        "explicacion": "No. Estimar es una técnica de planificación (tres puntos, póker), no gestión de configuración."
      },
      {
        "texto": "Identificar los riesgos del proyecto",
        "correcta": false,
        "explicacion": "No. Identificar riesgos es parte de la gestión de riesgos."
      }
    ],
    "objetivo": "FL-5.4.1"
  },
  {
    "id": "ctfl-e01-q37",
    "enunciado": "Al probar el registro en la versión 2.4 con Chrome, al enviar un correo válido aparece un error 500, cuando debería crearse la cuenta. El informe ya tiene autor, fecha y estado inicial. ¿Qué descripción adicional permite reproducir y entender mejor la anomalía?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La aplicación está mal",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan contexto, pasos y resultados."
      },
      {
        "texto": "Versión 2.4, Chrome; introducir correo válido y pulsar Registrar; esperado: cuenta creada; real: error 500; adjuntar registro de red",
        "correcta": true,
        "explicacion": "Correcto. Incluye identificación del entorno, pasos, resultados esperado/real y evidencia pertinente."
      },
      {
        "texto": "Asignar la incidencia al desarrollador principal sin indicar pasos",
        "correcta": false,
        "explicacion": "Incorrecto. Asignar un responsable no describe la anomalía."
      },
      {
        "texto": "Registrar únicamente la severidad como alta",
        "correcta": false,
        "explicacion": "Incorrecto. La severidad no sustituye la descripción reproducible."
      }
    ],
    "nota": "Incluye identificación del entorno, pasos, resultados esperado/real y evidencia pertinente.",
    "objetivo": "FL-5.5.1"
  },
  {
    "id": "ctfl-e01-q38",
    "enunciado": "Se necesita encontrar código inalcanzable y desviaciones de estándares sin ejecutar el objeto. ¿Qué grupo de herramientas apoya esa actividad?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramientas de pruebas no funcionales de carga.",
        "correcta": false,
        "explicacion": "Incorrecto. Apoyan pruebas difíciles de realizar manualmente bajo carga."
      },
      {
        "texto": "Herramientas de prueba estática.",
        "correcta": true,
        "explicacion": "Correcto. Apoyan revisiones y análisis estáticos."
      },
      {
        "texto": "Herramientas de ejecución y cobertura.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan ejecución y medición de cobertura."
      },
      {
        "texto": "Herramientas de colaboración.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan comunicación."
      }
    ],
    "nota": "Apoyan revisiones y análisis estáticos.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e01-q39",
    "enunciado": "¿Cuál es un riesgo potencial de la automatización?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Subestimar esfuerzo de introducción de herramienta y mantenimiento de guiones.",
        "correcta": true,
        "explicacion": "Correcto. La introducción, formación y cambio de proceso requieren recursos."
      },
      {
        "texto": "Reducir trabajo manual repetitivo.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un beneficio potencial."
      },
      {
        "texto": "Obtener medidas complejas de cobertura.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un beneficio potencial."
      },
      {
        "texto": "Facilitar acceso a estadísticas.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un beneficio potencial."
      }
    ],
    "nota": "La introducción, formación y cambio de proceso requieren recursos.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e01-q40",
    "enunciado": "Se necesita orquestar compilaciones automáticas, integración y entrega continuas. ¿Qué grupo presta apoyo específico?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramientas de prueba estática.",
        "correcta": false,
        "explicacion": "Incorrecto. Apoyan revisiones y análisis."
      },
      {
        "texto": "Herramientas de diseño e implementación.",
        "correcta": false,
        "explicacion": "Incorrecto. Generan casos, datos y procedimientos."
      },
      {
        "texto": "Herramientas de colaboración.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan comunicación."
      },
      {
        "texto": "Herramientas DevOps.",
        "correcta": true,
        "explicacion": "Correcto. Apoyan canalización de entrega, flujo, construcción e IC/EC."
      }
    ],
    "nota": "Apoyan canalización de entrega, flujo, construcción e IC/EC.",
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
