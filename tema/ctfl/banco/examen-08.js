/* Banco migrado del examen de práctica 8. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e08-q01",
    "enunciado": "¿Cuál de las siguientes es una razón válida para realizar pruebas de software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para demostrar que el software no tiene defectos",
        "correcta": false,
        "explicacion": "No. La prueba demuestra la presencia, no la ausencia de defectos; siempre puede haber defectos no detectados."
      },
      {
        "texto": "Para reducir el nivel de riesgo del software proporcionando información",
        "correcta": true,
        "explicacion": "Correcto. Reducir el nivel de riesgo asociado a calidad inadecuada y proporcionar información para decisiones son objetivos característicos."
      },
      {
        "texto": "Para encontrar todos los defectos posibles antes de la entrega",
        "correcta": false,
        "explicacion": "No. Las pruebas exhaustivas son imposibles; no se pueden encontrar todos los defectos."
      },
      {
        "texto": "Para reemplazar los procesos de aseguramiento de la calidad",
        "correcta": false,
        "explicacion": "No. La prueba complementa a QA; no lo reemplaza."
      }
    ],
    "objetivo": "FL-1.1.1"
  },
  {
    "id": "ctfl-e08-q02",
    "enunciado": "Una perturbación electromagnética produce un funcionamiento incorrecto de un sistema. No se ha identificado una equivocación de programación. ¿Qué permite concluir el syllabus?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un fallo sólo puede proceder de un error humano",
        "correcta": false,
        "explicacion": "Incorrecto. La cadena error humano–defecto–fallo no es el único origen posible."
      },
      {
        "texto": "Los fallos también pueden deberse a condiciones ambientales",
        "correcta": true,
        "explicacion": "Correcto. El syllabus cita condiciones ambientales que pueden provocar defectos o fallos."
      },
      {
        "texto": "Si hay fallo debe haber un programador culpable",
        "correcta": false,
        "explicacion": "Incorrecto. No corresponde atribuir una acción humana sin evidencia."
      },
      {
        "texto": "No puede existir fallo si no se ha encontrado un defecto en el código fuente",
        "correcta": false,
        "explicacion": "Incorrecto. La existencia de un fallo no exige localizar previamente un defecto del código."
      }
    ],
    "nota": "El syllabus cita condiciones ambientales que pueden provocar defectos o fallos.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e08-q03",
    "enunciado": "En un equipo ágil una misma persona asume parte de la planificación de prueba y también diseña y ejecuta casos. ¿Qué afirma CTFL sobre los roles?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.5, p. 24; FL-1.4.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El rol de prueba no puede planificar nunca",
        "correcta": false,
        "explicacion": "Incorrecto. Las tareas concretas se asignan según contexto y organización."
      },
      {
        "texto": "La planificación convierte toda su actividad en depuración",
        "correcta": false,
        "explicacion": "Incorrecto. Planificar es una actividad de prueba, no depuración."
      },
      {
        "texto": "Los roles no pueden coexistir en una persona",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus admite que una persona asuma ambos roles."
      },
      {
        "texto": "La misma persona puede asumir roles de prueba y de gestión de prueba; su reparto depende del contexto",
        "correcta": true,
        "explicacion": "Correcto. Los roles definen responsabilidades, no cargos obligatoriamente separados."
      }
    ],
    "nota": "Los roles definen responsabilidades, no cargos obligatoriamente separados.",
    "objetivo": "FL-1.4.5"
  },
  {
    "id": "ctfl-e08-q04",
    "enunciado": "¿Qué productos de trabajo corresponden típicamente a la implementación de la prueba, frente al diseño?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.3, p. 23; FL-1.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Datos de prueba preparados, guiones, procedimientos y elementos del entorno",
        "correcta": true,
        "explicacion": "Correcto. La implementación crea o adquiere productos para ejecutar, organiza casos y construye el entorno."
      },
      {
        "texto": "Sólo criterios de salida del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. Los criterios de salida suelen formar parte de planificación."
      },
      {
        "texto": "Únicamente requisitos de datos todavía por definir",
        "correcta": false,
        "explicacion": "Incorrecto. Los requisitos de datos se definen en el diseño; los datos se preparan en implementación."
      },
      {
        "texto": "Informes de compleción y lecciones aprendidas",
        "correcta": false,
        "explicacion": "Incorrecto. Esos productos son de compleción."
      }
    ],
    "nota": "La implementación crea o adquiere productos para ejecutar, organiza casos y construye el entorno.",
    "objetivo": "FL-1.4.3"
  },
  {
    "id": "ctfl-e08-q05",
    "enunciado": "Un probador comunica una anomalía y el autor del software percibe la información como una crítica personal. ¿Qué competencia y práctica favorecen la colaboración?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.1, p. 25; FL-1.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ocultar el resultado hasta que se entregue el producto",
        "correcta": false,
        "explicacion": "Incorrecto. La ocultación dificulta decisiones informadas."
      },
      {
        "texto": "Acusar al autor para demostrar independencia",
        "correcta": false,
        "explicacion": "Incorrecto. Se comunica la información sobre el producto, evitando personalizarla."
      },
      {
        "texto": "Comunicación constructiva, escucha activa y explicación de hechos y resultados",
        "correcta": true,
        "explicacion": "Correcto. El syllabus destaca comunicación y escucha activa, especialmente al transmitir noticias negativas."
      },
      {
        "texto": "Eliminar toda discusión con otros implicados",
        "correcta": false,
        "explicacion": "Incorrecto. La comunicación con implicados es importante."
      }
    ],
    "nota": "El syllabus destaca comunicación y escucha activa, especialmente al transmitir noticias negativas.",
    "objetivo": "FL-1.5.1"
  },
  {
    "id": "ctfl-e08-q06",
    "enunciado": "¿Cuál es un posible equilibrio al incorporar probadores independientes?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Mayor sesgo y menos objetividad",
        "correcta": false,
        "explicacion": "No. No se establece una relación universal de mayor sesgo al incorporar independencia."
      },
      {
        "texto": "Perspectivas y sesgos diferentes, pero posible reducción de colaboración con desarrollo",
        "correcta": true,
        "explicacion": "Correcto. La independencia puede aportar distintos tipos de defectos detectados y cuestionar suposiciones; el aislamiento puede dificultar colaboración y comunicación."
      },
      {
        "texto": "Eliminación de la necesidad de pruebas manuales",
        "correcta": false,
        "explicacion": "No. La independencia no elimina las pruebas manuales; ambas son complementarias."
      },
      {
        "texto": "Reducción automática del coste del proyecto",
        "correcta": false,
        "explicacion": "No. La independencia no determina automáticamente el coste del proyecto."
      }
    ],
    "objetivo": "FL-1.5.3"
  },
  {
    "id": "ctfl-e08-q07",
    "enunciado": "¿Cuál de las siguientes afirmaciones distingue correctamente AC y prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.2, p. 18; FL-1.2.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "AC y prueba son idénticos",
        "correcta": false,
        "explicacion": "Incorrecto. Son enfoques distintos."
      },
      {
        "texto": "La prueba es una forma de control de calidad orientado al producto; AC es preventivo y orientado a procesos",
        "correcta": true,
        "explicacion": "Correcto. El AC se aplica a procesos de desarrollo y prueba y los resultados de prueba aportan información a ambos."
      },
      {
        "texto": "AC es exclusivo de proyectos ágiles",
        "correcta": false,
        "explicacion": "Incorrecto. Se aplica en diferentes contextos de desarrollo."
      },
      {
        "texto": "La prueba hace innecesario el AC",
        "correcta": false,
        "explicacion": "Incorrecto. No se sustituyen mutuamente."
      }
    ],
    "nota": "El AC se aplica a procesos de desarrollo y prueba y los resultados de prueba aportan información a ambos.",
    "objetivo": "FL-1.2.2"
  },
  {
    "id": "ctfl-e08-q08",
    "enunciado": "¿Qué nivel de prueba verifica las interacciones entre sistemas diferentes que trabajan juntos?",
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
        "explicacion": "No. La de componente prueba módulos aislados."
      },
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": true,
        "explicacion": "Correcto. La integración de sistemas verifica las interfaces y el comportamiento entre sistemas diferentes que deben interoperar."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario/negocio, no las interfaces entre sistemas."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. Sistema se centra en comportamiento y capacidades del sistema completo; el objetivo descrito es la interacción entre sistemas."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e08-q09",
    "enunciado": "Un proyecto usa incrementos frecuentes del producto. ¿Qué diferencia frente a una ejecución dinámica tardía en un modelo secuencial puede aparecer?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.1, p. 29; FL-2.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las actividades de prueba dejan de necesitar planificación",
        "correcta": false,
        "explicacion": "Incorrecto. La planificación sigue siendo necesaria y se adapta al contexto."
      },
      {
        "texto": "Sólo existe prueba estática durante todas las iteraciones",
        "correcta": false,
        "explicacion": "Incorrecto. Los incrementos ejecutables permiten pruebas dinámicas."
      },
      {
        "texto": "Se pueden solapar niveles y probar incrementos en diferentes niveles, con necesidad de retroalimentación y regresión frecuentes",
        "correcta": true,
        "explicacion": "Correcto. El modelo iterativo puede permitir varios niveles en una iteración y exige retroalimentación rápida."
      },
      {
        "texto": "Los criterios de salida de un nivel son siempre condición de entrada del siguiente en todos los modelos",
        "correcta": false,
        "explicacion": "Incorrecto. Esa relación suele darse en modelos secuenciales, pero puede no aplicarse en iterativos."
      }
    ],
    "nota": "El modelo iterativo puede permitir varios niveles en una iteración y exige retroalimentación rápida.",
    "objetivo": "FL-2.1.1"
  },
  {
    "id": "ctfl-e08-q10",
    "enunciado": "La validación de preparación para despliegue se realiza frente a criterios de aceptación definidos en el contrato con el cliente. ¿Qué forma de aceptación describe mejor ese objetivo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba alfa necesariamente",
        "correcta": false,
        "explicacion": "No. No hay información sobre esa modalidad; el criterio descrito es contractual."
      },
      {
        "texto": "Prueba de aceptación contractual",
        "correcta": true,
        "explicacion": "Correcto. El criterio explicitado es el cumplimiento de lo acordado contractualmente; el syllabus enumera la aceptación contractual entre las formas de aceptación."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. Componente se centra en elementos aislados."
      },
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": false,
        "explicacion": "No. Este nivel se centra en interfaces con sistemas externos."
      }
    ],
    "nota": "La aceptación contractual es una de las formas de aceptación enumeradas por §2.2.1.",
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e08-q11",
    "enunciado": "Una prueba se deriva de las especificaciones de un servicio sin consultar su código; otra se diseña a partir de los flujos de datos internos. ¿Qué tipos se describen respectivamente?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Funcional y no funcional, necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. La base utilizada no determina si se evalúan características funcionales o no funcionales."
      },
      {
        "texto": "Caja blanca y caja negra",
        "correcta": false,
        "explicacion": "Incorrecto. El orden está invertido."
      },
      {
        "texto": "Aceptación e integración de componentes",
        "correcta": false,
        "explicacion": "Incorrecto. Son niveles y no se deducen de la información dada."
      },
      {
        "texto": "Caja negra y caja blanca",
        "correcta": true,
        "explicacion": "Correcto. Caja negra se basa en especificaciones externas al objeto; caja blanca en su implementación o estructura interna."
      }
    ],
    "nota": "Caja negra se basa en especificaciones externas al objeto; caja blanca en su implementación o estructura interna.",
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e08-q12",
    "enunciado": "Un servicio actualizado sigue superando la confirmación del defecto original, pero un componente que antes funcionaba empieza a fallar. ¿Qué finalidad de prueba aborda ese segundo problema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Regresión: comprobar consecuencias adversas del cambio",
        "correcta": true,
        "explicacion": "Correcto. Una corrección confirmada puede producir regresiones en el mismo componente u otros."
      },
      {
        "texto": "Confirmación: comprobar sólo que desapareció el fallo original",
        "correcta": false,
        "explicacion": "Incorrecto. El defecto original ya pasó confirmación; ahora interesa el efecto adverso."
      },
      {
        "texto": "Determinar automáticamente la causa raíz sin investigación",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado de prueba no diagnostica necesariamente la causa."
      },
      {
        "texto": "Certificar ausencia de cualquier defecto",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba no garantiza ausencia de defectos."
      }
    ],
    "nota": "Una corrección confirmada puede producir regresiones en el mismo componente u otros.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e08-q13",
    "enunciado": "Dos cambios de mantenimiento tienen tamaño parecido, pero uno afecta a un sistema crítico de gran tamaño y con riesgo elevado. ¿Qué factores determinan normalmente el alcance de la prueba de mantenimiento?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.3.1, p. 36; FL-2.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo el número de programadores",
        "correcta": false,
        "explicacion": "Incorrecto. El personal disponible es un factor contextual, pero no sustituye los tres factores del apartado."
      },
      {
        "texto": "Grado de riesgo del cambio, tamaño del sistema existente y magnitud del cambio",
        "correcta": true,
        "explicacion": "Correcto. El syllabus enumera estos tres factores para definir el alcance."
      },
      {
        "texto": "Únicamente la edad del software",
        "correcta": false,
        "explicacion": "Incorrecto. La edad no basta para decidir cobertura."
      },
      {
        "texto": "Sólo el número de archivos editados",
        "correcta": false,
        "explicacion": "Incorrecto. La magnitud de cambio no se reduce al número de archivos."
      }
    ],
    "nota": "El syllabus enumera estos tres factores para definir el alcance.",
    "objetivo": "FL-2.3.1"
  },
  {
    "id": "ctfl-e08-q14",
    "enunciado": "Se encuentran especificaciones de interfaz incoherentes antes de desarrollar dos componentes. ¿Qué valor aporta descubrirlo estáticamente?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.2, pp. 38–39; FL-3.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo permite medir rendimiento real.",
        "correcta": false,
        "explicacion": "Incorrecto. No requiere ejecución."
      },
      {
        "texto": "Sustituye toda integración posterior.",
        "correcta": false,
        "explicacion": "Incorrecto. La dinámica sigue siendo complementaria."
      },
      {
        "texto": "Evitar que inconsistencias se propaguen y mejorar la confianza en los productos.",
        "correcta": true,
        "explicacion": "Correcto. La detección temprana reduce correcciones posteriores y facilita comprensión."
      },
      {
        "texto": "Garantiza interfaces implementadas correctas.",
        "correcta": false,
        "explicacion": "Incorrecto. Seguirán siendo necesarias pruebas de implementación."
      }
    ],
    "nota": "La detección temprana reduce correcciones posteriores y facilita comprensión.",
    "objetivo": "FL-3.1.2"
  },
  {
    "id": "ctfl-e08-q15",
    "enunciado": "Un revisor examina el producto usando una lista de comprobación y registra preguntas, recomendaciones y anomalías. ¿Qué actividad realiza?",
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
        "texto": "Revisión individual.",
        "correcta": true,
        "explicacion": "Correcto. Cada revisor evalúa y registra hallazgos utilizando una o más técnicas."
      },
      {
        "texto": "Inicio.",
        "correcta": false,
        "explicacion": "Incorrecto. Asegura acceso y comprensión del rol."
      },
      {
        "texto": "Planificación.",
        "correcta": false,
        "explicacion": "Incorrecto. Establece alcance, objetivos y recursos."
      }
    ],
    "nota": "Cada revisor evalúa y registra hallazgos utilizando una o más técnicas.",
    "objetivo": "FL-3.2.2"
  },
  {
    "id": "ctfl-e08-q16",
    "enunciado": "¿Qué rol recopila anomalías antes de la reunión y documenta nuevas anomalías y decisiones durante ella?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Escriba.",
        "correcta": true,
        "explicacion": "Correcto. Recopila y registra la información de revisión."
      },
      {
        "texto": "Líder de la revisión.",
        "correcta": false,
        "explicacion": "Incorrecto. Organiza la revisión."
      },
      {
        "texto": "Moderador.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilita reunión y gestiona tiempo."
      },
      {
        "texto": "Gestor.",
        "correcta": false,
        "explicacion": "Incorrecto. Aporta recursos y decide qué se revisa."
      }
    ],
    "nota": "Recopila y registra la información de revisión.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e08-q17",
    "enunciado": "¿Qué condiciones recomienda el syllabus para una revisión eficaz?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.5, p. 43; FL-3.2.5 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No formar a participantes.",
        "correcta": false,
        "explicacion": "Incorrecto. La formación contribuye al éxito."
      },
      {
        "texto": "Evaluar participantes como objetivo.",
        "correcta": false,
        "explicacion": "Incorrecto. Nunca debe ser objetivo de revisión."
      },
      {
        "texto": "Eliminar retroalimentación al autor.",
        "correcta": false,
        "explicacion": "Incorrecto. Permite mejorar producto y actividades."
      },
      {
        "texto": "Objetivos claros, criterios de salida medibles y tiempo suficiente de preparación.",
        "correcta": true,
        "explicacion": "Correcto. Son factores explícitos de éxito."
      }
    ],
    "nota": "Son factores explícitos de éxito.",
    "objetivo": "FL-3.2.5"
  },
  {
    "id": "ctfl-e08-q18",
    "enunciado": "Un producto pasa primero por una revisión informal y luego por una inspección. ¿Qué afirma el syllabus?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo puede elegirse un tipo por proyecto.",
        "correcta": false,
        "explicacion": "Incorrecto. La elección depende de objetivos y contexto."
      },
      {
        "texto": "La segunda revisión debe ser menos formal.",
        "correcta": false,
        "explicacion": "Incorrecto. No existe esa obligación."
      },
      {
        "texto": "Un mismo producto puede examinarse con distintos tipos de revisión según objetivos y contexto.",
        "correcta": true,
        "explicacion": "Correcto. Se admite explícitamente esa combinación."
      },
      {
        "texto": "La informal impide inspección posterior.",
        "correcta": false,
        "explicacion": "Incorrecto. No existe esa exclusión."
      }
    ],
    "nota": "Se admite explícitamente esa combinación.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e08-q19",
    "enunciado": "Un equipo deriva pruebas de una tabla que combina condiciones de negocio con acciones especificadas, sin consultar código. ¿Qué familia aplica?",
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
        "explicacion": "Incorrecto. No se analiza estructura interna."
      },
      {
        "texto": "Prueba basada sólo en experiencia",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe experiencia como base principal."
      },
      {
        "texto": "Caja negra",
        "correcta": true,
        "explicacion": "Correcto. Se aplica una tabla de decisión, técnica de caja negra basada en el comportamiento especificado."
      },
      {
        "texto": "Análisis estático estructural",
        "correcta": false,
        "explicacion": "Incorrecto. El supuesto no analiza código ni otro modelo estructural."
      }
    ],
    "nota": "Se aplica una tabla de decisión, técnica de caja negra basada en el comportamiento especificado.",
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e08-q20",
    "enunciado": "Un formulario que valida el tamaño de un grupo recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 20, válido de 20 a 80 inclusive y mayor que 80. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 19, 50, 81; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "20, 80",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "19, 20, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "19, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      },
      {
        "texto": "19, 50, 81",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 19, 50 y 81, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e08-q21",
    "enunciado": "Un formulario que valida el tamaño de un grupo recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 20, válido de 20 a 80 inclusive y mayor que 80. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 19, 20, 80, 81; todos los valores frontera.",
    "opciones": [
      {
        "texto": "19, 20, 80, 81",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 19, 20, 80, 81. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "19, 50, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 20, 80."
      },
      {
        "texto": "19, 20, 50, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 50 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "20, 21, 79, 80",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 19, 81."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e08-q22",
    "enunciado": "Un formulario que valida el tamaño de un grupo recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 20, válido de 20 a 80 inclusive y mayor que 80. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 18, 19, 20, 21, 79, 80, 81, 82; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "19, 20, 21, 79, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 18, 82."
      },
      {
        "texto": "18, 19, 20, 21, 79, 80, 81, 82",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 19, 20, 80, 81. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 18, 19, 20, 21, 79, 80, 81, 82."
      },
      {
        "texto": "19, 20, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 18, 21, 79, 82."
      },
      {
        "texto": "20, 21, 79, 80",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 18, 19, 81, 82."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e08-q23",
    "enunciado": "Un servicio de envío aplica una tabla de decisión minimizada. Condiciones (en este orden): urgente, nacional, peso superior a 5 kg. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV- → urgente nacional; R2: VF- → urgente internacional; R3: FVV → nacional pesado; R4: FVF → nacional normal; R5: FF- → internacional. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): VVV, VFF, FVV, FFF. ¿Cuál de los siguientes vectores añadiría la cobertura de una regla aún no practicada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 5. Reglas ya cubiertas: R1, R2, R3, R5.",
    "opciones": [
      {
        "texto": "VVF",
        "correcta": false,
        "explicacion": "Incorrecto. VVF practica R1, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "VFV",
        "correcta": false,
        "explicacion": "Incorrecto. VFV practica R2, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "FVF",
        "correcta": true,
        "explicacion": "Correcto. FVF practica R4, aún no cubierta."
      },
      {
        "texto": "FFV",
        "correcta": false,
        "explicacion": "Incorrecto. FFV practica R5, ya cubierta por los casos ejecutados."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e08-q24",
    "enunciado": "Sistema de tickets. Estados: Abierta, EnCurso, Cerrada. Estado inicial: Abierta; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Abierta — asignar → EnCurso; EnCurso — cerrar → Cerrada; Abierta — cerrar → Cerrada. No existen otras transiciones válidas. Caso ejecutado: asignar, cerrar. ¿Qué nuevo caso de prueba válido aumenta la cobertura de transiciones válidas?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 3.",
    "opciones": [
      {
        "texto": "asignar, cerrar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 2 transiciones válidas distintas y añade 0 no cubiertas antes."
      },
      {
        "texto": "cerrar",
        "correcta": true,
        "explicacion": "Correcto. La secuencia practica 1 transiciones válidas distintas y añade 1 no cubiertas antes."
      },
      {
        "texto": "asignar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 1 transiciones válidas distintas y añade 0 no cubiertas antes."
      },
      {
        "texto": "cerrar, asignar",
        "correcta": false,
        "explicacion": "Incorrecto. El evento asignar no está permitido desde Cerrada. La secuencia no es válida."
      }
    ],
    "objetivo": "FL-4.2.4"
  },
  {
    "id": "ctfl-e08-q25",
    "enunciado": "Si se elimina un caso de una suite que tenía 100 % de cobertura de sentencia, ¿qué puede afirmarse?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La cobertura restante siempre sigue al 100 %",
        "correcta": false,
        "explicacion": "Incorrecto. Es posible perder cobertura exclusiva del caso eliminado."
      },
      {
        "texto": "La cobertura restante será exactamente 50 %",
        "correcta": false,
        "explicacion": "Incorrecto. No hay datos para calcular esa cifra."
      },
      {
        "texto": "La cobertura restante será siempre cero",
        "correcta": false,
        "explicacion": "Incorrecto. Otros casos pueden seguir cubriendo sentencias."
      },
      {
        "texto": "La cobertura restante puede disminuir si el caso eliminado era el único que practicaba alguna sentencia",
        "correcta": true,
        "explicacion": "Correcto. La cobertura se calcula sobre las sentencias distintas practicadas por los casos restantes."
      }
    ],
    "nota": "La cobertura se calcula sobre las sentencias distintas practicadas por los casos restantes.",
    "objetivo": "FL-4.3.1"
  },
  {
    "id": "ctfl-e08-q26",
    "enunciado": "¿Qué puede utilizar un probador para documentar los pasos y descubrimientos durante una sesión exploratoria?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Únicamente un informe presupuestario",
        "correcta": false,
        "explicacion": "Incorrecto. No describe los pasos y hallazgos de la sesión."
      },
      {
        "texto": "Una hoja de sesión de prueba",
        "correcta": true,
        "explicacion": "Correcto. Las hojas de sesión permiten registrar pasos seguidos y descubrimientos."
      },
      {
        "texto": "Sólo un registro de cobertura de rama obligatorio",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura estructural no es un requisito universal de esta actividad."
      },
      {
        "texto": "Nada, porque la exploración prohíbe documentar",
        "correcta": false,
        "explicacion": "Incorrecto. Explorar no significa trabajar sin documentación."
      }
    ],
    "nota": "Las hojas de sesión permiten registrar pasos seguidos y descubrimientos.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e08-q27",
    "enunciado": "Un equipo dispone de una especificación incompleta, pero sí puede analizar la estructura del software. ¿Qué ventaja ofrece la prueba de caja blanca?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.3, pp. 51–52; FL-4.3.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Garantiza detectar todas las funcionalidades omitidas",
        "correcta": false,
        "explicacion": "Incorrecto. Las funcionalidades ausentes pueden escapar al análisis estructural."
      },
      {
        "texto": "Elimina la necesidad de usar otras técnicas",
        "correcta": false,
        "explicacion": "Incorrecto. Caja negra y otras técnicas siguen siendo complementarias."
      },
      {
        "texto": "Demuestra que el código carece de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura no demuestra ausencia de defectos."
      },
      {
        "texto": "Permite diseñar pruebas de la implementación y medir objetivamente su cobertura, incluso con una especificación deficiente",
        "correcta": true,
        "explicacion": "Correcto. El conocimiento de la implementación ayuda a detectar defectos y orientar pruebas adicionales."
      }
    ],
    "nota": "El conocimiento de la implementación ayuda a detectar defectos y orientar pruebas adicionales.",
    "objetivo": "FL-4.3.3"
  },
  {
    "id": "ctfl-e08-q28",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como usuario quiero elegir la modalidad de recogida de un pedido. Criterios de aceptación: C1: modalidad tienda y tienda abierta → confirmar recogida; C2: modalidad tienda y tienda cerrada → informar indisponibilidad; C3: modalidad taquilla y taquilla disponible → confirmar recogida en taquilla. La suite contiene casos correctos para C1, C2. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "modalidad taquilla y taquilla disponible → confirmar recogida en taquilla",
        "correcta": true,
        "explicacion": "Correcto. Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "modalidad taquilla y taquilla disponible → informar indisponibilidad",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C3: confirmar recogida en taquilla."
      },
      {
        "texto": "modalidad tienda y tienda cerrada → informar indisponibilidad",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      },
      {
        "texto": "modalidad tienda y tienda abierta → confirmar recogida",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      }
    ],
    "nota": "Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e08-q29",
    "enunciado": "Tras aplicar una medida para reducir los fallos al restaurar copias de seguridad, ¿qué actividad sería un ejemplo de monitorización de ese riesgo de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.4, pp. 66–67; FL-5.2.4 (K2). Contrastado con CTFL v4.0.1, §5.2.4, p. 53.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aceptar formalmente el riesgo que queda sin cambiar el plan de pruebas.",
        "correcta": false,
        "explicacion": "No. Aceptar el riesgo es una decisión sobre cómo responder; no comprueba si el riesgo evoluciona o si la medida funciona."
      },
      {
        "texto": "Trasladar por contrato a otra organización parte del impacto económico del fallo.",
        "correcta": false,
        "explicacion": "No. Es una transferencia de parte del impacto, no un seguimiento del riesgo."
      },
      {
        "texto": "Revisar cada semana los resultados de restauración y comprobar si la medida redujo el riesgo.",
        "correcta": true,
        "explicacion": "Correcto. Observar los resultados y reevaluar el riesgo permite comprobar si la medida está funcionando y detectar cambios."
      },
      {
        "texto": "Implementar una segunda copia para reducir la probabilidad de perder todos los datos.",
        "correcta": false,
        "explicacion": "No. Es una nueva medida de mitigación. Monitorizar consiste en hacer seguimiento, no en añadir esa copia."
      }
    ],
    "objetivo": "FL-5.2.4"
  },
  {
    "id": "ctfl-e08-q30",
    "enunciado": "De acuerdo con las categorías de métricas del apartado 5.3.1 del syllabus, ¿qué indicador se clasifica como métrica de calidad de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1). Contrastado con CTFL v4.0.1, §5.3.1, p. 54.",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-calidad-de-producto",
    "opciones": [
      {
        "texto": "Porcentaje de casos de prueba ejecutados",
        "correcta": false,
        "explicacion": "No. Es una métrica de avance de la prueba."
      },
      {
        "texto": "Número de defectos encontrados",
        "correcta": false,
        "explicacion": "No. El número de defectos se clasifica como métrica de defectos."
      },
      {
        "texto": "Disponibilidad del sistema",
        "correcta": true,
        "explicacion": "Correcto. La disponibilidad del sistema es un ejemplo explícito de métrica de calidad de producto."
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
    "id": "ctfl-e08-q31",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 6, 12 y 18 horas-persona, respectivamente. ¿Cuál es la estimación ponderada de tres puntos en horas-persona?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona.",
    "opciones": [
      {
        "texto": "10",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 10 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      },
      {
        "texto": "14",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 14 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      },
      {
        "texto": "18",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 18 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      },
      {
        "texto": "12",
        "correcta": true,
        "explicacion": "Correcto. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e08-q32",
    "enunciado": "Se aplica priorización basada en cobertura adicional (mayor número de requisitos aún no cubiertos primero). Casos: A: cubre {1, 2, 3}, sin dependencias; B: cubre {1, 4, 5, 6}, sin dependencias; C: cubre {2, 3, 4}, sin dependencias; D: cubre {5, 7}, sin dependencias. Casos ya ejecutados: A. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "B tiene 3 requisitos adicionales; el máximo entre los casos disponibles es 3 (B).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A ya se ejecutó y no está pendiente."
      },
      {
        "texto": "B",
        "correcta": true,
        "explicacion": "Correcto. B tiene 3 requisitos adicionales; el máximo entre los casos disponibles es 3 (B)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 3 (B)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 2 requisitos adicionales; el máximo entre los casos disponibles es 3 (B)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e08-q33",
    "enunciado": "¿Qué informe se genera periódicamente durante la ejecución de pruebas para comunicar el progreso real frente al plan?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Informe de compleción",
        "correcta": false,
        "explicacion": "No. El informe de compleción se elabora al finalizar las pruebas."
      },
      {
        "texto": "Informe de avance de la prueba",
        "correcta": true,
        "explicacion": "Correcto. El informe de avance se produce periódicamente y compara el progreso real con lo planificado, apoyado en métricas e indicadores."
      },
      {
        "texto": "Plan de prueba",
        "correcta": false,
        "explicacion": "No. El plan es el documento de planificación, no un informe de progreso."
      },
      {
        "texto": "Informe de defectos",
        "correcta": false,
        "explicacion": "No. El informe de defectos describe un defecto individual, no el progreso del plan."
      }
    ],
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e08-q34",
    "enunciado": "En la versión 1.8 de un producto, una prueba de pago con tarjeta de prueba debería mostrar confirmación pero muestra «operación fallida». El informe ya tiene identificador, autor, fecha, entorno, pasos y resultado esperado. ¿Qué debe registrarse para completar la comparación del fallo?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El esquema completo de todas las bases de datos",
        "correcta": false,
        "explicacion": "Incorrecto. No se necesita el esquema completo para la comparación descrita."
      },
      {
        "texto": "El resultado real observado («operación fallida») y la evidencia pertinente",
        "correcta": true,
        "explicacion": "Correcto. El resultado real y la evidencia permiten contrastar lo observado con lo esperado."
      },
      {
        "texto": "Eliminar los pasos para no repetir información",
        "correcta": false,
        "explicacion": "Incorrecto. Los pasos permiten reproducir el fallo."
      },
      {
        "texto": "Afirmar que todos los pagos del sistema fallan, sin haberlo comprobado",
        "correcta": false,
        "explicacion": "Incorrecto. No se debe generalizar más allá de lo observado."
      }
    ],
    "nota": "El resultado real y la evidencia permiten contrastar lo observado con lo esperado.",
    "objetivo": "FL-5.5.1"
  },
  {
    "id": "ctfl-e08-q35",
    "enunciado": "En un análisis cuantitativo, el nivel de un riesgo de producto es de 900 euros y su probabilidad es del 30 %. ¿Cuál es el impacto económico estimado si se materializa, en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-ejemplo-de-riesgo-de-proyecto",
    "opciones": [
      {
        "texto": "270",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 270 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      },
      {
        "texto": "900",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 900 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      },
      {
        "texto": "30000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 30000 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      },
      {
        "texto": "3000",
        "correcta": true,
        "explicacion": "Correcto. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      }
    ],
    "nota": "Impacto = nivel/probabilidad = 900/0,3 = 3000 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e08-q36",
    "enunciado": "Tras aplicar las medidas de mitigación previstas, ¿cuál de estos indicadores pertenece a las métricas de riesgo del apartado 5.3.1 del syllabus?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1). Contrastado con CTFL v4.0.1, §5.3.1, p. 54.",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-defectos",
    "opciones": [
      {
        "texto": "Porcentaje de casos de sincronización ejecutados",
        "correcta": false,
        "explicacion": "No. Cuenta la ejecución de casos; es una métrica de avance de la prueba."
      },
      {
        "texto": "Nivel de riesgo residual de los fallos de sincronización",
        "correcta": true,
        "explicacion": "Correcto. Expresa el riesgo que persiste después de las medidas de mitigación; no es un recuento de casos ni de defectos."
      },
      {
        "texto": "Tiempo de respuesta del servicio de sincronización",
        "correcta": false,
        "explicacion": "No. Mide una característica de calidad del producto: el rendimiento."
      },
      {
        "texto": "Número de defectos de sincronización sin corregir",
        "correcta": false,
        "explicacion": "No. Es una métrica de defectos. Puede informar la evaluación del riesgo, pero no expresa por sí sola el nivel de riesgo residual."
      }
    ],
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e08-q37",
    "enunciado": "¿En qué actividad de planificación se desglosan las historias seleccionadas para una única iteración en tareas de prueba y se estima el esfuerzo de esas tareas?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.2, pp. 60–61; FL-5.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación de la entrega exclusivamente",
        "correcta": false,
        "explicacion": "Incorrecto. La entrega mira hacia el lanzamiento y la lista de trabajo del producto."
      },
      {
        "texto": "Compleción de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La compleción consolida información al finalizar una actividad."
      },
      {
        "texto": "Planificación de la iteración",
        "correcta": true,
        "explicacion": "Correcto. El syllabus atribuye el desglose de historias en tareas y estimación detallada a la planificación de la iteración."
      },
      {
        "texto": "Gestión de la configuración",
        "correcta": false,
        "explicacion": "Incorrecto. La gestión de configuración controla elementos y versiones."
      }
    ],
    "nota": "El syllabus atribuye el desglose de historias en tareas y estimación detallada a la planificación de la iteración.",
    "objetivo": "FL-5.1.2"
  },
  {
    "id": "ctfl-e08-q38",
    "enunciado": "Se necesita generar datos, casos y procedimientos de prueba antes de ejecutar. ¿Qué categoría apoya esas actividades?",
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
        "explicacion": "Incorrecto. Apoyan pruebas de carga."
      },
      {
        "texto": "Herramientas de gestión de defectos exclusivamente.",
        "correcta": false,
        "explicacion": "Incorrecto. Gestionan defectos."
      },
      {
        "texto": "Herramientas de diseño e implementación.",
        "correcta": true,
        "explicacion": "Correcto. Facilitan generación de casos, datos y procedimientos."
      },
      {
        "texto": "Herramientas de colaboración.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan comunicación."
      }
    ],
    "nota": "Facilitan generación de casos, datos y procedimientos.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e08-q39",
    "enunciado": "¿Cuál es un riesgo potencial al seleccionar una herramienta de automatización de código abierto?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Obtener medidas difíciles de calcular manualmente.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Que se abandone el proyecto y dejen de publicarse actualizaciones.",
        "correcta": true,
        "explicacion": "Correcto. El syllabus incluye abandono del software y actualización de dependencias."
      },
      {
        "texto": "Acceder con facilidad a resultados.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      },
      {
        "texto": "Reducir tareas repetitivas.",
        "correcta": false,
        "explicacion": "Incorrecto. Es beneficio potencial."
      }
    ],
    "nota": "El syllabus incluye abandono del software y actualización de dependencias.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e08-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos tareas se corresponden con la categoría de ejecución y cobertura?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "seleccionar": 2,
    "opciones": [
      {
        "texto": "Generar datos de prueba como única función.",
        "correcta": false,
        "explicacion": "Incorrecto. Es diseño e implementación."
      },
      {
        "texto": "Proporcionar mensajería al equipo exclusivamente.",
        "correcta": false,
        "explicacion": "Incorrecto. Es colaboración."
      },
      {
        "texto": "Ejecutar casos de prueba automáticamente.",
        "correcta": true,
        "explicacion": "Correcto. Es función de ejecución."
      },
      {
        "texto": "Medir elementos de cobertura alcanzados.",
        "correcta": true,
        "explicacion": "Correcto. Es función de medición de cobertura."
      },
      {
        "texto": "Administrar contratos como única función.",
        "correcta": false,
        "explicacion": "Incorrecto. No es función de ejecución ni cobertura."
      }
    ],
    "nota": "Es función de ejecución. Es función de medición de cobertura.",
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
