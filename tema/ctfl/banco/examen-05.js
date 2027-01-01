/* Banco migrado del examen de práctica 5. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e05-q01",
    "enunciado": "¿Cuál de las siguientes NO es un objetivo típico de la prueba de software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Encontrar defectos en el producto de trabajo",
        "correcta": false,
        "explicacion": "No. Detectar defectos es uno de los objetivos principales de la prueba."
      },
      {
        "texto": "Proporcionar información sobre el nivel de calidad",
        "correcta": false,
        "explicacion": "No. La prueba genera información objetiva que apoya las decisiones de calidad."
      },
      {
        "texto": "Generar confianza en el nivel de calidad del producto",
        "correcta": false,
        "explicacion": "No. Generar confianza en la calidad del objeto de prueba es un objetivo característico."
      },
      {
        "texto": "Aumentar el número de defectos en la aplicación",
        "correcta": true,
        "explicacion": "Correcto. La prueba busca evaluar productos y detectar defectos, no introducirlos."
      }
    ],
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e05-q02",
    "enunciado": "Un caso de prueba automatizado aparece en rojo. Después se confirma que el objeto de prueba genera una factura por 80 € cuando el requisito exige 60 €, debido a una fórmula incorrecta escrita por una equivocación humana. ¿Qué elemento es el fallo del objeto de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La etiqueta roja por sí sola, sin investigar el resultado",
        "correcta": false,
        "explicacion": "Incorrecto. Una prueba fallida puede deberse al propio test, entorno u otras causas; su estado no basta para atribuir un fallo al objeto."
      },
      {
        "texto": "La factura incorrecta de 80 € generada en la ejecución",
        "correcta": true,
        "explicacion": "Correcto. La desviación confirmada del comportamiento requerido es el fallo observado."
      },
      {
        "texto": "La fórmula incorrecta almacenada en el código",
        "correcta": false,
        "explicacion": "Incorrecto. La fórmula es el defecto."
      },
      {
        "texto": "La equivocación al escribir la fórmula",
        "correcta": false,
        "explicacion": "Incorrecto. La equivocación humana es el error."
      }
    ],
    "nota": "La desviación confirmada del comportamiento requerido es el fallo observado.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e05-q03",
    "enunciado": "Una plataforma de video se ha probado con 100.000 casos de prueba y el equipo quiere seguir añadiendo casos para \"cubrirlo todo\". ¿Qué principio de prueba recomienda aceptar que no se puede probar todo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pruebas tempranas",
        "correcta": false,
        "explicacion": "No. Este principio recomienda probar pronto, no abordar la exhaustividad."
      },
      {
        "texto": "La prueba exhaustiva es imposible",
        "correcta": true,
        "explicacion": "Correcto. Salvo casos triviales, probarlo todo no es factible; se aplican técnicas, priorización y pruebas basadas en riesgo."
      },
      {
        "texto": "Las pruebas se desgastan",
        "correcta": false,
        "explicacion": "No. Esa paradoja se refiere a que las pruebas repetidas dejan de descubrir defectos nuevos."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. La agrupación describe la concentración de defectos en pocos módulos."
      }
    ],
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e05-q04",
    "enunciado": "En una aplicación bancaria, el 80 % de los defectos se concentran en dos módulos históricamente complejos. ¿Qué principio de prueba describe esta situación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Falacia de la ausencia de defectos",
        "correcta": false,
        "explicacion": "No. Esa falacia advierte de que corregir defectos no sirve si el sistema no satisface al usuario."
      },
      {
        "texto": "Pruebas dependientes del contexto",
        "correcta": false,
        "explicacion": "No. El contexto condiciona cómo probar, pero no explica esta concentración de defectos."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": true,
        "explicacion": "Correcto. La concentración de defectos descubiertos en pocos componentes ilustra que los defectos se agrupan; es una entrada importante para pruebas basadas en riesgo."
      },
      {
        "texto": "Las pruebas se desgastan",
        "correcta": false,
        "explicacion": "No. Habla de la pérdida de eficacia de las pruebas repetidas, no de la concentración de defectos."
      }
    ],
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e05-q05",
    "enunciado": "¿Qué ventaja caracteriza al enfoque de equipo completo descrito en CTFL?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.2, pp. 25–26; FL-1.5.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Permite que sólo el equipo de prueba sea responsable de la calidad",
        "correcta": false,
        "explicacion": "Incorrecto. Toda persona comparte la responsabilidad de la calidad."
      },
      {
        "texto": "Obliga a eliminar cualquier grado de independencia",
        "correcta": false,
        "explicacion": "Incorrecto. En contextos críticos puede necesitarse independencia alta."
      },
      {
        "texto": "Mejora comunicación y colaboración y aprovecha las distintas competencias del equipo",
        "correcta": true,
        "explicacion": "Correcto. El trabajo conjunto aprovecha competencias y mejora la dinámica del equipo."
      },
      {
        "texto": "Impide que un desarrollador realice tareas de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. Cualquier miembro con conocimientos y competencias necesarios puede asumir tareas."
      }
    ],
    "nota": "El trabajo conjunto aprovecha competencias y mejora la dinámica del equipo.",
    "objetivo": "FL-1.5.2"
  },
  {
    "id": "ctfl-e05-q06",
    "enunciado": "¿Qué afirma CTFL sobre la prueba realizada por el propio autor de un producto de trabajo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No aporta ninguna información útil",
        "correcta": false,
        "explicacion": "Incorrecto. La familiaridad con el producto puede ser útil."
      },
      {
        "texto": "Es siempre el nivel con independencia muy alta",
        "correcta": false,
        "explicacion": "Incorrecto. Probar el propio trabajo es el nivel sin independencia."
      },
      {
        "texto": "Debe prohibirse cuando hay personas probadoras independientes",
        "correcta": false,
        "explicacion": "Incorrecto. En la mayoría de proyectos se combinan niveles de independencia."
      },
      {
        "texto": "No tiene independencia respecto al autor, pero su familiaridad puede ayudarle a encontrar muchos defectos",
        "correcta": true,
        "explicacion": "Correcto. La independencia aporta perspectivas distintas, pero no sustituye la familiaridad."
      }
    ],
    "nota": "La independencia aporta perspectivas distintas, pero no sustituye la familiaridad.",
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e05-q07",
    "enunciado": "¿Cuál de las siguientes NO es una contribución esperada de las pruebas al éxito del proyecto?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.1, p. 18; FL-1.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Reducir el riesgo de fallo del software",
        "correcta": false,
        "explicacion": "No. Probar adecuadamente es una medida clave para reducir el riesgo de fallos."
      },
      {
        "texto": "Garantizar que el software no tendrá nunca fallos",
        "correcta": true,
        "explicacion": "Correcto. Esa garantía es imposible: la prueba puede reducir el riesgo, pero no demostrar la ausencia de defectos."
      },
      {
        "texto": "Detectar defectos antes de la entrega",
        "correcta": false,
        "explicacion": "No. Detectar pronto reduce el coste y sí es una contribución esperada."
      },
      {
        "texto": "Proporcionar información para las decisiones de gestión",
        "correcta": false,
        "explicacion": "No. Los resultados de la prueba alimentan las decisiones sobre el riesgo residual."
      }
    ],
    "objetivo": "FL-1.2.1"
  },
  {
    "id": "ctfl-e05-q08",
    "enunciado": "¿Cuál de los siguientes enfoques de prueba primero obtiene casos a partir de criterios de aceptación y los redacta antes de implementar la prestación?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.3, p. 30; FL-2.1.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Desarrollo guiado por prueba de aceptación (DGPA/ATDD)",
        "correcta": true,
        "explicacion": "Correcto. En DGPA los criterios acordados originan pruebas de aceptación que guían la implementación."
      },
      {
        "texto": "Depuración de fallos en producción",
        "correcta": false,
        "explicacion": "Incorrecto. La depuración no es un enfoque de prueba primero."
      },
      {
        "texto": "Análisis de impacto exclusivamente después de entregar",
        "correcta": false,
        "explicacion": "Incorrecto. El análisis de impacto no define este enfoque."
      },
      {
        "texto": "Prueba de regresión manual sin criterios de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. La regresión puede conservar pruebas anteriores, pero no define DGPA."
      }
    ],
    "nota": "En DGPA los criterios acordados originan pruebas de aceptación que guían la implementación.",
    "objetivo": "FL-2.1.3"
  },
  {
    "id": "ctfl-e05-q09",
    "enunciado": "En la prueba de aceptación del usuario (UAT), usuarios finales validan los flujos de trabajo reales de su proceso de negocio. ¿Qué caracteriza a este nivel?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Verifica las interfaces entre componentes internos",
        "correcta": false,
        "explicacion": "No. Esa es la prueba de integración de componentes."
      },
      {
        "texto": "Se centra en las interfaces con sistemas vecinos externos",
        "correcta": false,
        "explicacion": "No. Eso corresponde a la integración de sistemas."
      },
      {
        "texto": "Comprueba que una función aislada cumple su especificación",
        "correcta": false,
        "explicacion": "No. Eso describe la prueba de componente."
      },
      {
        "texto": "Verifica que el sistema es adecuado para el uso del negocio en condiciones reales",
        "correcta": true,
        "explicacion": "Correcto. La prueba de aceptación de usuario se centra en validar necesidades de negocio y demostrar preparación para el despliegue; idealmente participan usuarios a los que se dirige el producto."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e05-q10",
    "enunciado": "Tras corregir el cálculo de impuestos, se comprueba que el mismo componente aún calcula correctamente los descuentos y que el servicio de facturación conectado no recibe importes erróneos. ¿Qué finalidad comparten esas pruebas?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Validar sólo que la corrección eliminó el fallo original",
        "correcta": false,
        "explicacion": "Incorrecto. Eso corresponde a confirmar el defecto original; aquí se comprueban otros efectos."
      },
      {
        "texto": "Confirmar que se ha refactorizado todo el código",
        "correcta": false,
        "explicacion": "Incorrecto. La refactorización no es el objetivo de esas comprobaciones."
      },
      {
        "texto": "Evaluar consecuencias adversas del cambio mediante regresión",
        "correcta": true,
        "explicacion": "Correcto. La regresión puede abarcar el componente cambiado, otros componentes y sistemas externos."
      },
      {
        "texto": "Comprobar únicamente preparación contractual para despliegue",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe una aceptación contractual."
      }
    ],
    "nota": "La regresión puede abarcar el componente cambiado, otros componentes y sistemas externos.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e05-q11",
    "enunciado": "El equipo quiere medir los tiempos de respuesta y el consumo de memoria de una API antes de que exista la interfaz gráfica. ¿Qué tipo de prueba no funcional es la más indicada?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis estático",
        "correcta": false,
        "explicacion": "No. El análisis estático no ejecuta la API y no puede medir el rendimiento real."
      },
      {
        "texto": "Prueba de rendimiento",
        "correcta": true,
        "explicacion": "Correcto. La eficiencia de desempeño incluye evaluar tiempos de respuesta y utilización de recursos; puede probarse desde niveles tempranos cuando sea posible."
      },
      {
        "texto": "Prueba de usabilidad",
        "correcta": false,
        "explicacion": "No. El objetivo descrito son tiempos y consumo de recursos; usabilidad se refiere a otra característica de calidad."
      },
      {
        "texto": "Prueba de accesibilidad",
        "correcta": false,
        "explicacion": "No. La comprobación de accesibilidad aborda necesidades de uso, no los tiempos de respuesta y consumo descritos."
      }
    ],
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e05-q12",
    "enunciado": "¿Qué caracteriza a la prueba de integración de componentes?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba el sistema contra sus homólogos externos",
        "correcta": false,
        "explicacion": "No. Eso corresponde a la integración de sistemas."
      },
      {
        "texto": "Solo puede ejecutarse de forma manual",
        "correcta": false,
        "explicacion": "No. Puede automatizarse igual que el resto de niveles."
      },
      {
        "texto": "Verifica las interfaces entre componentes del mismo sistema, probándolos juntos",
        "correcta": true,
        "explicacion": "Correcto. La integración de componentes comprueba interfaces e interacciones dentro del sistema. El orden depende de la estrategia de integración y el ciclo de vida."
      },
      {
        "texto": "Valida los requisitos del cliente final",
        "correcta": false,
        "explicacion": "No. Eso es propio de la prueba de aceptación."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e05-q13",
    "enunciado": "Un equipo decide redactar pruebas antes de programar y revisar el código de forma estática antes de ejecutarlo. ¿Qué explica mejor el propósito de estas prácticas?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.5, pp. 31–32; FL-2.1.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar la necesidad de validar con usuarios",
        "correcta": false,
        "explicacion": "Incorrecto. El desplazamiento no elimina las pruebas posteriores."
      },
      {
        "texto": "Desplazar actividades de prueba a etapas tempranas para obtener retroalimentación antes",
        "correcta": true,
        "explicacion": "Correcto. El análisis previo y las pruebas antes de implementar ilustran shift-left."
      },
      {
        "texto": "Posponer toda prueba hasta disponer de un sistema completo",
        "correcta": false,
        "explicacion": "Incorrecto. Se pretende justamente adelantar actividades."
      },
      {
        "texto": "Exigir que todas las pruebas sean estáticas",
        "correcta": false,
        "explicacion": "Incorrecto. También pueden adelantarse pruebas dinámicas cuando sea posible."
      }
    ],
    "nota": "El análisis previo y las pruebas antes de implementar ilustran shift-left.",
    "objetivo": "FL-2.1.5"
  },
  {
    "id": "ctfl-e05-q14",
    "enunciado": "Se detecta un defecto de requisitos mediante una revisión antes de crear diseño y código derivados. ¿Por qué aporta valor?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.2, pp. 38–39; FL-3.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo sirve cuando existe código ejecutable.",
        "correcta": false,
        "explicacion": "Incorrecto. Puede examinar productos no ejecutables."
      },
      {
        "texto": "Puede evitar propagación y reducir retrabajo y coste total.",
        "correcta": true,
        "explicacion": "Correcto. Aunque revisar tiene coste, detectar y corregir temprano suele ahorrar esfuerzo posterior."
      },
      {
        "texto": "Garantiza cero fallos en producción.",
        "correcta": false,
        "explicacion": "Incorrecto. No demuestra ausencia de defectos."
      },
      {
        "texto": "Hace innecesaria toda prueba dinámica.",
        "correcta": false,
        "explicacion": "Incorrecto. Ambas prácticas son complementarias."
      }
    ],
    "nota": "Aunque revisar tiene coste, detectar y corregir temprano suele ahorrar esfuerzo posterior.",
    "objetivo": "FL-3.1.2"
  },
  {
    "id": "ctfl-e05-q15",
    "enunciado": "¿Cuál es una diferencia relevante entre revisión guiada e inspección?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "En la guiada la revisión individual previa no es requisito; la inspección sigue el proceso genérico completo.",
        "correcta": true,
        "explicacion": "Correcto. La guiada es dirigida por el autor; la inspección es la más formal."
      },
      {
        "texto": "La inspección no recopila métricas.",
        "correcta": false,
        "explicacion": "Incorrecto. Las recoge para mejorar el proceso."
      },
      {
        "texto": "La guiada nunca detecta anomalías.",
        "correcta": false,
        "explicacion": "Incorrecto. Detectarlas es uno de sus objetivos posibles."
      },
      {
        "texto": "Ambas exigen que el autor sea revisor y escriba.",
        "correcta": false,
        "explicacion": "Incorrecto. En la revisión guiada, el autor dirige la sesión. En la inspección, el autor no puede actuar como escriba."
      }
    ],
    "nota": "La guiada es dirigida por el autor; la inspección es la más formal.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e05-q16",
    "enunciado": "¿Qué rol crea y corrige el producto de trabajo objeto de revisión?",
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
        "texto": "Líder de la revisión.",
        "correcta": false,
        "explicacion": "Incorrecto. Organiza y asume responsabilidad general."
      },
      {
        "texto": "Escriba.",
        "correcta": false,
        "explicacion": "Incorrecto. Recopila anomalías y registra decisiones."
      },
      {
        "texto": "Autor.",
        "correcta": true,
        "explicacion": "Correcto. La creación y corrección corresponden al autor."
      }
    ],
    "nota": "La creación y corrección corresponden al autor.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e05-q17",
    "enunciado": "Un autor dirige una revisión para educar a sus compañeros sobre el diseño, generar ideas y detectar anomalías. ¿Qué tipo es?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisión técnica dirigida por un moderador.",
        "correcta": false,
        "explicacion": "Incorrecto. No es la revisión dirigida por autor descrita."
      },
      {
        "texto": "Prueba de integración de componentes.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un nivel, no un tipo de revisión."
      },
      {
        "texto": "Revisión guiada (walkthrough).",
        "correcta": true,
        "explicacion": "Correcto. Puede buscar educación, consenso, ideas y confianza, además de detectar anomalías."
      },
      {
        "texto": "Inspección.",
        "correcta": false,
        "explicacion": "Incorrecto. Su objetivo principal es encontrar el máximo de anomalías."
      }
    ],
    "nota": "Puede buscar educación, consenso, ideas y confianza, además de detectar anomalías.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e05-q18",
    "enunciado": "Se registra una inconsistencia potencial y aún no se sabe si es defecto. ¿Qué sucede en comunicación y análisis?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.2, pp. 41–42; FL-3.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Asignar siempre al gestor la decisión de cada corrección.",
        "correcta": false,
        "explicacion": "Incorrecto. El proceso decide estado y acciones sin esa atribución universal."
      },
      {
        "texto": "Analizar la anomalía, decidir su estado, propiedad y acciones necesarias.",
        "correcta": true,
        "explicacion": "Correcto. Las anomalías no son necesariamente defectos y deben analizarse."
      },
      {
        "texto": "Registrarla automáticamente como defecto confirmado.",
        "correcta": false,
        "explicacion": "Incorrecto. Su estado requiere análisis."
      },
      {
        "texto": "Obligar a corregir código durante toda reunión.",
        "correcta": false,
        "explicacion": "Incorrecto. La actividad siguiente se ocupa del seguimiento de correcciones."
      }
    ],
    "nota": "Las anomalías no son necesariamente defectos y deben analizarse.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e05-q19",
    "enunciado": "Un equipo alcanza una cobertura estructural alta pero descubre después que una funcionalidad exigida nunca se implementó. ¿Por qué la prueba de caja blanca pudo no detectar esa omisión?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.3, pp. 51–52; FL-4.3.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Porque analiza la estructura existente y puede no revelar requisitos ausentes",
        "correcta": true,
        "explicacion": "Correcto. Una funcionalidad omitida puede no estar representada en la estructura analizada."
      },
      {
        "texto": "Porque una cobertura alta impide ejecutar pruebas de caja negra",
        "correcta": false,
        "explicacion": "Incorrecto. Las técnicas son complementarias."
      },
      {
        "texto": "Porque la prueba de caja blanca sólo se aplica a comentarios",
        "correcta": false,
        "explicacion": "Incorrecto. Puede analizar código, pseudocódigo y otros modelos estructurales."
      },
      {
        "texto": "Porque no permite obtener ninguna medición objetiva",
        "correcta": false,
        "explicacion": "Incorrecto. Proporciona medidas objetivas de cobertura estructural."
      }
    ],
    "nota": "Una funcionalidad omitida puede no estar representada en la estructura analizada.",
    "objetivo": "FL-4.3.3"
  },
  {
    "id": "ctfl-e05-q20",
    "enunciado": "Un servicio de impresión acepta dos campos independientes y todas sus combinaciones. Páginas: enteros de 1 a 60, con tres particiones de comportamiento: de 1 a 10, de 11 a 30 y de 31 a 60, siempre inclusive. Modo: normal o rápido, cada uno en su propia partición. Cada caso usa una pareja (páginas, modo). ¿Qué conjunto mínimo logra el 100 % de cobertura de cada elección (Each Choice), sin exigir todas las combinaciones?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3). Contrastado con CTFL v4.0.1, §4.2.1, pp. 39–40.",
    "origen": "autorada",
    "nota": "Cada elección cubre cada partición de cada campo, sin exigir el producto cartesiano.",
    "opciones": [
      {
        "texto": "(4, normal); (20, rápido); (44, normal)",
        "correcta": true,
        "explicacion": "Correcto. Las páginas cubren las tres particiones y aparecen ambos modos. Hacen falta al menos tres casos porque cada caso usa un solo valor de páginas."
      },
      {
        "texto": "(4, normal); (20, normal); (44, normal)",
        "correcta": false,
        "explicacion": "No. Hay un representante de cada partición de páginas, pero no se ha probado el modo rápido."
      },
      {
        "texto": "(4, normal); (4, rápido); (20, normal); (44, rápido)",
        "correcta": false,
        "explicacion": "No. Cubre cada partición, pero con cuatro casos no es un conjunto mínimo: bastan tres."
      },
      {
        "texto": "(4, normal); (7, rápido); (44, normal)",
        "correcta": false,
        "explicacion": "No. Se cubren ambos modos, pero 4 y 7 pertenecen a la misma partición y falta la de 11 a 30 páginas."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e05-q21",
    "enunciado": "Un campo de puntuación recibe entradas enteras de 0 a 100 inclusive. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. No recibe entradas fuera de 0 a 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 0, 17, 18, 65, 66, 100; todos los valores frontera.",
    "opciones": [
      {
        "texto": "17, 41, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 0, 18, 65, 100."
      },
      {
        "texto": "0, 17, 18, 65, 66, 100",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 0, 17, 18, 65, 66, 100. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "0, 17, 18, 41, 65, 66, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 41 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "17, 18, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 0, 100."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e05-q22",
    "enunciado": "Un campo de puntuación recibe entradas enteras de 0 a 100 inclusive. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. No recibe entradas fuera de 0 a 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "17, 18, 19, 64, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 0, 1, 16, 67, 99, 100."
      },
      {
        "texto": "0, 17, 18, 65, 66, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 1, 16, 19, 64, 67, 99."
      },
      {
        "texto": "0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 0, 17, 18, 65, 66, 100. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100."
      },
      {
        "texto": "18, 19, 64, 65",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 0, 1, 16, 17, 66, 67, 99, 100."
      }
    ],
    "nota": "AVF-3: 0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100; valores frontera y sus vecinos dentro del dominio.",
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e05-q23",
    "enunciado": "Una tienda usa una tabla de decisión completa, sin combinaciones inviables. Condiciones (en este orden): premium, pedido superior a 100 €, cupón. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: FFF → sin descuento; R2: FFV → 5 %; R3: FVF → 5 %; R4: FVV → 10 %; R5: VFF → 10 %; R6: VFV → 15 %; R7: VVF → 15 %; R8: VVV → 20 %. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): FFF, FFV, FFF, VVV. ¿Qué fracción de las reglas factibles está cubierta por los casos ejecutados?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Cobertura: 3/8 = 37,5 %.",
    "opciones": [
      {
        "texto": "4/8",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      },
      {
        "texto": "3/8",
        "correcta": true,
        "explicacion": "Correcto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      },
      {
        "texto": "2/8",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      },
      {
        "texto": "8/8",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e05-q24",
    "enunciado": "Semáforo. Estados: Rojo, Verde, Ámbar. Estado inicial: Rojo; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Rojo — tick → Verde; Verde — tick → Ámbar; Ámbar — tick → Rojo. No existen otras transiciones válidas. Caso ejecutado: tick, tick. ¿Qué cobertura de estados y de transiciones válidas, respectivamente, consigue el caso?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 3.",
    "opciones": [
      {
        "texto": "3/3 estados; 2/3 transiciones",
        "correcta": true,
        "explicacion": "Correcto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      },
      {
        "texto": "2/3 estados; 2/3 transiciones",
        "correcta": false,
        "explicacion": "Incorrecto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      },
      {
        "texto": "3/3 estados; 3/3 transiciones",
        "correcta": false,
        "explicacion": "Incorrecto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      },
      {
        "texto": "2/3 estados; 3/3 transiciones",
        "correcta": false,
        "explicacion": "Incorrecto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e05-q25",
    "enunciado": "¿Qué elementos se cuentan para medir la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Todas las líneas, incluso comentarios",
        "correcta": false,
        "explicacion": "Incorrecto. Los comentarios no son sentencias ejecutables."
      },
      {
        "texto": "Todas las combinaciones de condiciones",
        "correcta": false,
        "explicacion": "Incorrecto. No se trata de la cobertura de combinaciones de condiciones."
      },
      {
        "texto": "Las sentencias ejecutables practicadas respecto al total de sentencias ejecutables",
        "correcta": true,
        "explicacion": "Correcto. La cobertura de sentencia utiliza las sentencias ejecutables como elementos de cobertura."
      },
      {
        "texto": "Los defectos detectados respecto a los existentes",
        "correcta": false,
        "explicacion": "Incorrecto. El número de defectos no es el denominador de esta métrica."
      }
    ],
    "nota": "La cobertura de sentencia utiliza las sentencias ejecutables como elementos de cobertura.",
    "objetivo": "FL-4.3.1"
  },
  {
    "id": "ctfl-e05-q26",
    "enunciado": "Una prueba logra el 100 % de cobertura de rama. ¿Qué NO puede concluirse únicamente con esa información?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que se practicaron las ramas condicionales",
        "correcta": false,
        "explicacion": "Incorrecto. El 100 % de rama incluye las ramas condicionales."
      },
      {
        "texto": "Que se practicaron las ramas incondicionales",
        "correcta": false,
        "explicacion": "Incorrecto. También incluye las transferencias incondicionales."
      },
      {
        "texto": "Que se alcanzó el 100 % de sentencia",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de rama subsume la de sentencia."
      },
      {
        "texto": "Que se detectaron todos los defectos del código",
        "correcta": true,
        "explicacion": "Correcto. Un defecto dependiente de ciertos datos o caminos podría pasar desapercibido."
      }
    ],
    "nota": "Un defecto dependiente de ciertos datos o caminos podría pasar desapercibido.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e05-q27",
    "enunciado": "Durante una sesión exploratoria se identifica un campo con grupos de entradas equivalentes y se decide aplicar partición de equivalencia. ¿Qué afirmación es correcta?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Deja necesariamente de ser exploratoria",
        "correcta": false,
        "explicacion": "Incorrecto. El diseño adaptativo durante la sesión puede integrar técnicas formales."
      },
      {
        "texto": "La partición de equivalencia sólo puede emplearse con cobertura de rama",
        "correcta": false,
        "explicacion": "Incorrecto. PE es caja negra y no depende de la cobertura de rama."
      },
      {
        "texto": "No se permite combinar técnicas dentro de una sesión",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus admite incorporar otras técnicas."
      },
      {
        "texto": "La prueba exploratoria puede incorporar otras técnicas, incluida la partición de equivalencia",
        "correcta": true,
        "explicacion": "Correcto. La exploración puede aprovechar la PE para crear nuevas pruebas a medida que se aprende."
      }
    ],
    "nota": "La exploración puede aprovechar la PE para crear nuevas pruebas a medida que se aprende.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e05-q28",
    "enunciado": "Una tester experta en sistemas de facturación anticipa dónde acostumbran a fallar y diseña casos específicamente dirigidos a esas zonas. ¿Qué técnica emplea?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.1, p. 53; FL-4.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Cobertura de rama",
        "correcta": false,
        "explicacion": "No. Es una técnica estructural basada en el código."
      },
      {
        "texto": "Transición de estados",
        "correcta": false,
        "explicacion": "No. La técnica de transición de estado utiliza un modelo de estados y eventos; el supuesto se centra en defectos típicos conocidos por experiencia."
      },
      {
        "texto": "Predicción de errores",
        "correcta": true,
        "explicacion": "Correcto. La predicción de errores (error guessing) usa la experiencia en sistemas similares para atacar las áreas donde suelen aparecer defectos."
      },
      {
        "texto": "Tabla de decisión",
        "correcta": false,
        "explicacion": "No. La tabla de decisión se construye desde la lógica de negocio, no desde la experiencia."
      }
    ],
    "objetivo": "FL-4.4.1"
  },
  {
    "id": "ctfl-e05-q29",
    "enunciado": "Una lista de comprobación contiene entradas sobre defectos que el equipo ya evita y ha aparecido un tipo nuevo de defecto grave. ¿Qué mantenimiento es apropiado?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.3, p. 54; FL-4.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Conservar indefinidamente cada entrada y añadir todas las nuevas sin límite",
        "correcta": false,
        "explicacion": "Incorrecto. Una lista excesivamente larga pierde practicidad."
      },
      {
        "texto": "Revisar las entradas a partir del análisis de defectos, retirar las poco útiles cuando proceda y añadir las relevantes",
        "correcta": true,
        "explicacion": "Correcto. El syllabus recomienda actualizar periódicamente las listas en función de los defectos y controlar su longitud."
      },
      {
        "texto": "Descartar toda la lista tras la primera ejecución",
        "correcta": false,
        "explicacion": "Incorrecto. La lista puede seguir proporcionando directrices útiles."
      },
      {
        "texto": "Incluir cualquier comprobación automatizada como tarea manual adicional",
        "correcta": false,
        "explicacion": "Incorrecto. Las comprobaciones automatizables no son buenas candidatas para estas listas."
      }
    ],
    "nota": "El syllabus recomienda actualizar periódicamente las listas en función de los defectos y controlar su longitud.",
    "objetivo": "FL-4.4.3"
  },
  {
    "id": "ctfl-e05-q30",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como suscriptor quiero cambiar de plan con una respuesta comprensible y un rendimiento aceptable. Criterios de aceptación: C1: plan disponible → confirmar cambio; C2: plan retirado → informar indisponibilidad; C3: cambio válido bajo carga especificada de 100 usuarios simultáneos → confirmar cambio con respuesta no superior a 2 segundos. La suite contiene casos correctos para C1, C2. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "cambio válido bajo carga especificada de 100 usuarios simultáneos → confirmar cambio sin comprobar el tiempo",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C3: confirmar cambio con respuesta no superior a 2 segundos."
      },
      {
        "texto": "cambio válido bajo carga especificada de 100 usuarios simultáneos → confirmar cambio con respuesta no superior a 2 segundos",
        "correcta": true,
        "explicacion": "Correcto. Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "plan disponible → confirmar cambio",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      },
      {
        "texto": "plan retirado → informar indisponibilidad",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      }
    ],
    "nota": "Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e05-q31",
    "enunciado": "¿Por qué resulta útil redactar una historia de usuario de forma colaborativa antes de implementarla?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para eliminar toda conversación posterior",
        "correcta": false,
        "explicacion": "Incorrecto. La conversación forma parte del enfoque."
      },
      {
        "texto": "Para obligar al probador a aprobar todo sin conocer el negocio",
        "correcta": false,
        "explicacion": "Incorrecto. La perspectiva de prueba complementa a negocio y desarrollo."
      },
      {
        "texto": "Para alcanzar una visión compartida del valor, la implementación y la comprobación desde negocio, desarrollo y prueba",
        "correcta": true,
        "explicacion": "Correcto. La colaboración integra perspectivas y ayuda a aclarar la prestación que se entregará."
      },
      {
        "texto": "Para sustituir los criterios de aceptación por estimaciones",
        "correcta": false,
        "explicacion": "Incorrecto. Los criterios de aceptación son la confirmación de la historia."
      }
    ],
    "nota": "La colaboración integra perspectivas y ayuda a aclarar la prestación que se entregará.",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e05-q32",
    "enunciado": "¿Qué significa la letra \"I\" del acrónimo INVEST para historias de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Inmediata",
        "correcta": false,
        "explicacion": "No. No es uno de los criterios INVEST."
      },
      {
        "texto": "Inflable",
        "correcta": false,
        "explicacion": "No. El acrónimo habla de calidad de las historias, no de tamaño ilimitado."
      },
      {
        "texto": "Independiente (Independent)",
        "correcta": true,
        "explicacion": "Correcto. INVEST: Independent, Negotiable, Valuable, Estimable, Small y Testable; la I es Independent (independiente)."
      },
      {
        "texto": "Iterativa",
        "correcta": false,
        "explicacion": "No. \"Iterativa\" no forma parte del acrónimo INVEST."
      }
    ],
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e05-q33",
    "enunciado": "¿Cuál es un propósito de los criterios de aceptación de una historia de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.2, p. 56; FL-4.5.2 (K2).",
    "origen": "autorada",
    "varianteDe": "en-que-formato-se-expresan-habitualmente-los-criterios-de-ac",
    "opciones": [
      {
        "texto": "Definir su alcance y servir de base a la prueba de aceptación",
        "correcta": true,
        "explicacion": "Correcto. También permiten acordar escenarios positivos y negativos y apoyar la planificación."
      },
      {
        "texto": "Especificar obligatoriamente cada línea de código",
        "correcta": false,
        "explicacion": "Incorrecto. Describen condiciones de aceptación, no necesariamente implementación."
      },
      {
        "texto": "Eliminar la necesidad de consenso entre implicados",
        "correcta": false,
        "explicacion": "Incorrecto. Ayudan a alcanzar consenso."
      },
      {
        "texto": "Sustituir todos los criterios de salida del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. No sustituyen todos los criterios de salida de otros niveles o actividades."
      }
    ],
    "nota": "También permiten acordar escenarios positivos y negativos y apoyar la planificación.",
    "objetivo": "FL-4.5.2"
  },
  {
    "id": "ctfl-e05-q34",
    "enunciado": "Antes de disponer de código ejecutable, un equipo analiza pseudocódigo representable como un grafo de flujo de control. ¿Qué afirma el syllabus sobre la prueba de caja blanca?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.3, pp. 51–52; FL-4.3.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No se puede utilizar hasta tener una versión ejecutable",
        "correcta": false,
        "explicacion": "Incorrecto. La caja blanca puede analizar la estructura antes de ejecutar el software."
      },
      {
        "texto": "Sólo se aplica mediante pruebas de aceptación de usuario",
        "correcta": false,
        "explicacion": "Incorrecto. No está limitada a un nivel de prueba."
      },
      {
        "texto": "Es imposible usarla en actividades estáticas",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus menciona explícitamente su uso en prueba estática."
      },
      {
        "texto": "Puede utilizarse también en actividades estáticas sobre código o lógica aún no ejecutable",
        "correcta": true,
        "explicacion": "Correcto. La estructura interna y el flujo de control pueden examinarse incluso sobre pseudocódigo."
      }
    ],
    "nota": "La estructura interna y el flujo de control pueden examinarse incluso sobre pseudocódigo.",
    "objetivo": "FL-4.3.3"
  },
  {
    "id": "ctfl-e05-q35",
    "enunciado": "¿Cuál de las siguientes es una amenaza al PROYECTO (riesgo de proyecto)?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La aplicación resulta poco usable",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto (calidad no funcional)."
      },
      {
        "texto": "Falta de personal cualificado para las pruebas",
        "correcta": true,
        "explicacion": "Correcto. La disponibilidad de recursos, plazos y personal son riesgos de proyecto; afectan a la gestión de la prueba."
      },
      {
        "texto": "El sistema no cumple el rendimiento esperado",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto: una característica del sistema amenaza su calidad."
      },
      {
        "texto": "Errores de cálculo en la lógica de negocio",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto intrínseco al sistema."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e05-q36",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 3, 6 y 15 horas-persona, respectivamente. Hay 4 tareas independientes, cada una con esas mismas estimaciones, que se ejecutarán íntegramente. ¿Cuál es el esfuerzo total estimado en horas-persona con la versión ponderada de tres puntos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona.",
    "opciones": [
      {
        "texto": "24",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 24 no corresponde al procedimiento indicado. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      },
      {
        "texto": "28",
        "correcta": true,
        "explicacion": "Correcto. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      },
      {
        "texto": "32",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 32 no corresponde al procedimiento indicado. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      },
      {
        "texto": "36",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 36 no corresponde al procedimiento indicado. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e05-q37",
    "enunciado": "Se aplica priorización basada en cobertura total (mayor número de requisitos cubiertos primero). Casos: A: cubre {1, 2}, sin dependencias; B: cubre {1, 2, 3, 4}, sin dependencias; C: cubre {3, 5, 6}, sin dependencias; D: cubre {7}, sin dependencias. Casos ya ejecutados: ninguno. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "B tiene 4 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A tiene 2 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      },
      {
        "texto": "B",
        "correcta": true,
        "explicacion": "Correcto. B tiene 4 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 3 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 1 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e05-q38",
    "enunciado": "Según la pirámide de pruebas, ¿qué niveles de prueba dominan la base?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las pruebas de componente/unitarias, numerosas y rápidas",
        "correcta": true,
        "explicacion": "Correcto. En la base de la pirámide predominan muchas pruebas de componente rápidas y baratas; hacia la cúspide, pocas E2E."
      },
      {
        "texto": "Las pruebas de extremo a extremo (E2E)",
        "correcta": false,
        "explicacion": "No. Las E2E ocupan la cúspide, en poca cantidad, por ser lentas y costosas."
      },
      {
        "texto": "Las pruebas manuales de aceptación",
        "correcta": false,
        "explicacion": "No. La pirámide prioriza la automatización en capas inferiores."
      },
      {
        "texto": "Las pruebas de carga",
        "correcta": false,
        "explicacion": "No. La pirámide describe niveles de prueba, no un tipo de no funcional en la base."
      }
    ],
    "objetivo": "FL-5.1.6"
  },
  {
    "id": "ctfl-e05-q39",
    "enunciado": "Durante una iteración, el entorno de prueba se entrega tarde y el avance se desvía del plan. ¿Qué información debería comunicar el informe de avance para apoyar el control de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo el número de casos aprobados",
        "correcta": false,
        "explicacion": "Incorrecto. No describe la desviación ni los obstáculos."
      },
      {
        "texto": "Desviación, obstáculos, métricas, riesgos nuevos y pruebas previstas para el siguiente periodo",
        "correcta": true,
        "explicacion": "Correcto. El informe de avance proporciona información para decidir ajustes de calendario, recursos o plan."
      },
      {
        "texto": "Sólo el informe de compleción final",
        "correcta": false,
        "explicacion": "Incorrecto. El informe de compleción resume una etapa finalizada."
      },
      {
        "texto": "El código fuente de todo el producto",
        "correcta": false,
        "explicacion": "Incorrecto. No es el propósito de un informe de avance."
      }
    ],
    "nota": "El informe de avance proporciona información para decidir ajustes de calendario, recursos o plan.",
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e05-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Cuáles son dos riesgos potenciales de la automatización de la prueba?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "Es un riesgo explícito. Es un riesgo explícito.",
    "opciones": [
      {
        "texto": "Usar una herramienta cuando sería más apropiada la prueba manual.",
        "correcta": true,
        "explicacion": "Correcto. Es un riesgo explícito."
      },
      {
        "texto": "Confiar excesivamente en la herramienta e ignorar pensamiento crítico.",
        "correcta": true,
        "explicacion": "Correcto. Es un riesgo explícito."
      },
      {
        "texto": "Reducir reintroducción manual de datos.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Proporcionar medidas difíciles de obtener manualmente.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Obtener retroalimentación más rápida.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      }
    ],
    "objetivo": "FL-6.2.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
