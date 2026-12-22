// Traducción al español de los artículos del blog. Misma estructura que content/blog.ts.
import type { BlogPost } from "@/content/blog";
import { blogSlugs } from "@/content/blogSlugs";

export const postsEs: BlogPost[] = [
  {
    key: "guia",
    slug: blogSlugs.guia.es,
    title: "Cómo encontrar empleo remoto en cualquier país: guía completa",
    seoTitle: "Empleo remoto en cualquier país: cómo encontrarlo (guía completa)",
    description:
      "Dónde buscar ofertas remotas, qué áreas contratan más, cómo evitar estafas y cómo postularse con opciones reales. Guía paso a paso para quienes quieren trabajar desde cualquier lugar.",
    category: "Guía completa",
    keywords: [
      "empleo remoto internacional",
      "trabajo remoto",
      "trabajo desde casa",
      "cómo conseguir empleo remoto",
      "ofertas de empleo remoto",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 11,
    cornerstone: true,
    answer:
      "Para encontrar empleo remoto, busca en sitios que filtran por modalidad remota, como [Vagas Remotas](/es/vagas), en LinkedIn con el filtro \"Remoto\" y en las páginas de empleo de las empresas. Elige un área en la que ya tengas experiencia, adapta tu currículum a cada oferta y revisa siempre el lugar donde la oferta acepta candidatos, porque muchas ofertas remotas solo contratan a quienes viven en un país o región específicos.",
    keyPoints: [
      "Remoto no significa \"desde cualquier lugar\": lee siempre el lugar aceptado.",
      "Tecnología, atención al cliente, ventas, marketing, finanzas y educación son las áreas con más ofertas remotas.",
      "Una empresa seria nunca cobra por participar en un proceso de selección.",
      "Un currículum adaptado a cada oferta y con resultados en números multiplica las respuestas.",
    ],
    sections: [
      {
        id: "que-es-un-empleo-remoto",
        heading: "¿Qué es un empleo remoto?",
        blocks: [
          {
            type: "p",
            text:
              "Un empleo remoto es aquel en el que el trabajo se hace fuera de la oficina de la empresa, normalmente desde casa, con computadora e internet. Hay cuatro modelos principales, y el anuncio debe decir cuál es el de la oferta:",
          },
          {
            type: "ul",
            items: [
              "**100% remoto:** nunca necesitas ir a la oficina. Puede haber encuentros presenciales poco frecuentes, avisados con antelación.",
              "**Híbrido:** parte de la semana en casa y parte en la oficina. Exige vivir cerca de la empresa.",
              "**Remoto con restricción de lugar:** trabajas desde casa, pero la empresa solo contrata a quienes viven en un país, región o zona horaria específicos.",
              "**Remoto desde cualquier lugar (anywhere):** la empresa acepta candidatos de cualquier país, siempre que cumplas el horario y las reuniones acordadas.",
            ],
          },
          {
            type: "p",
            text:
              "En Vagas Remotas, cada oferta muestra el lugar donde acepta candidatos justamente por el tercer caso, que es el motivo más común de postulaciones rechazadas.",
          },
        ],
      },
      {
        id: "donde-buscar",
        heading: "¿Dónde buscar ofertas de empleo remoto?",
        blocks: [
          {
            type: "p",
            text:
              "Concentra la búsqueda en pocos lugares y vuelve a ellos todos los días. Las ofertas remotas reciben muchos candidatos en las primeras 48 horas, así que quien se postula pronto tiene más opciones.",
          },
          {
            type: "ol",
            items: [
              "**Sitios de empleo con filtro remoto.** En [Vagas Remotas](/es/vagas) filtras por área y ves enseguida el lugar aceptado y el enlace al anuncio original.",
              "**LinkedIn.** Usa la búsqueda de empleos con el filtro \"Remoto\" y crea una alerta diaria con el puesto que buscas.",
              "**Páginas de empleo de las empresas.** Muchas empresas que adoptaron el trabajo remoto publican primero en su propio sitio.",
              "**Comunidades de tu área.** Grupos de profesionales, newsletters y eventos en línea comparten ofertas que ni llegan a los sitios grandes.",
              "**Recomendaciones.** Cuéntale a tu red que buscas trabajo remoto. Una recomendación sigue siendo el camino más rápido a una entrevista.",
            ],
          },
        ],
      },
      {
        id: "areas-que-mas-contratan",
        heading: "¿Qué áreas contratan más en remoto?",
        blocks: [
          {
            type: "p",
            text:
              "Las áreas con más ofertas remotas son las que entregan el trabajo por computadora. La tabla resume los puestos más comunes y lo que suelen pedir.",
          },
          {
            type: "table",
            caption: "Áreas con más ofertas remotas y lo que suelen pedir",
            head: ["Área", "Puestos comunes", "Lo que suelen pedir"],
            rows: [
              ["Tecnología", "Desarrollador, QA, soporte técnico, datos", "Portafolio o GitHub, inglés técnico"],
              ["Atención al cliente", "Atención al cliente, soporte, servicio de ayuda", "Buena redacción, experiencia con chat y correo"],
              ["Comercio y ventas", "SDR, ejecutivo de cuentas, customer success", "Metas cumplidas, uso de CRM"],
              ["Marketing", "Redes sociales, redactor, analista de medios pagados", "Portafolio y resultados de campañas"],
              ["Administración y finanzas", "Asistente administrativo, cuentas por pagar, impuestos", "Excel u hojas de cálculo, ERP"],
              ["Educación", "Profesor en línea, tutor, diseñador instruccional", "Experiencia con clases en línea"],
            ],
          },
        ],
      },
      {
        id: "como-postularse",
        heading: "Cómo postularse a una oferta remota paso a paso",
        blocks: [
          {
            type: "ol",
            items: [
              "**Lee el lugar aceptado y la zona horaria.** Si la oferta solo acepta a quienes viven en Canadá, por ejemplo, no sirve postularse viviendo en otro país.",
              "**Revisa el tipo de contrato.** Empleado, contratista (contractor) o contratación por una empresa intermediaria (EOR) cambian mucho el valor neto. Si vives en Brasil, mira la guía [Trabajo remoto en Brasil: CLT o PJ](/es/blog/trabajo-remoto-en-brasil-clt-o-pj).",
              "**Adapta el currículum.** Usa las mismas palabras del anuncio para describir tu experiencia real. Mira [cómo armar el currículum para empleo remoto](/es/blog/curriculum-para-empleo-remoto).",
              "**Demuestra que trabajas bien por tu cuenta.** Menciona proyectos que llevaste con autonomía, plazos cumplidos y herramientas en línea que usas.",
              "**Postúlate por el enlace oficial.** Abre el anuncio original de la empresa y sigue sus instrucciones.",
              "**Prepara la entrevista por video.** Prueba antes la cámara, el micrófono y la conexión, y elige un lugar silencioso.",
            ],
          },
        ],
      },
      {
        id: "estafas",
        heading: "¿Cómo identificar estafas en ofertas remotas?",
        blocks: [
          {
            type: "p",
            text: "Las estafas usan ofertas remotas porque el candidato no visita la empresa. Desconfía si aparece cualquiera de estas señales:",
          },
          {
            type: "ul",
            items: [
              "Piden dinero para un curso, un kit, el registro o una \"tarifa de contratación\".",
              "Salario muy por encima del mercado para un trabajo simple, como dar \"me gusta\" o evaluar productos.",
              "Contacto solo por WhatsApp o Telegram, sin correo de la empresa y sin entrevista.",
              "Piden datos bancarios, contraseñas o foto de documentos antes de cualquier contrato.",
              "La empresa no tiene sitio web, registro de empresa ni perfil profesional que puedas verificar.",
            ],
          },
          {
            type: "tip",
            title: "Regla de oro",
            text: "Una empresa seria nunca cobra al candidato por participar en un proceso de selección. Si te pidieron dinero, no es un empleo.",
          },
        ],
      },
      {
        id: "empresas-extranjeras",
        heading: "¿Se puede trabajar en remoto para una empresa de otro país?",
        blocks: [
          {
            type: "p",
            text:
              "Sí, cuando la oferta acepta candidatos del país o la región donde vives, como \"América Latina\", \"Europa\" o \"anywhere\". En esos casos, la contratación suele ser como prestador de servicios (contractor), con pago en dólares o euros, o por medio de una empresa intermediaria (EOR) que te contrata en tu país. Casi siempre se exige inglés. Antes de aceptar, entiende los impuestos y el tipo de cambio de donde vives. Si vives en Brasil, mira la guía [Trabajo remoto en Brasil: CLT o PJ](/es/blog/trabajo-remoto-en-brasil-clt-o-pj).",
          },
        ],
      },
      {
        id: "rutina",
        heading: "¿Qué necesito para trabajar desde casa?",
        blocks: [
          {
            type: "ul",
            items: [
              "Internet estable y, de preferencia, una conexión de respaldo (como el 4G del celular).",
              "Una computadora que soporte las herramientas del puesto.",
              "Un rincón silencioso para las reuniones.",
              "Una rutina con hora de inicio y de fin, para no trabajar todo el día.",
              "Buena comunicación escrita: en remoto, la mayor parte de la conversación es por mensaje.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Dónde encontrar ofertas de empleo remoto confiables?",
        a: "En sitios que muestran el enlace al anuncio original de la empresa, como Vagas Remotas, en LinkedIn con el filtro Remoto y en las páginas de empleo de las propias empresas.",
      },
      {
        q: "¿Hace falta experiencia para conseguir empleo remoto?",
        a: "Ayuda mucho. La mayoría de las ofertas remotas pide experiencia previa, pero hay ofertas de atención al cliente, ventas y prácticas para quien está empezando.",
      },
      {
        q: "¿Una oferta remota puede exigir que viva en un lugar específico?",
        a: "Sí. Muchas ofertas remotas solo aceptan a quienes viven en un país, estado o zona horaria. Lee siempre el lugar aceptado antes de postularte.",
      },
      {
        q: "¿Una empresa puede cobrar una tarifa para contratar en una oferta remota?",
        a: "No. Cobrar por participar en un proceso de selección es señal de estafa.",
      },
      {
        q: "¿El empleo remoto paga menos que el presencial?",
        a: "No necesariamente. El salario depende del puesto, de la empresa y del tipo de contrato. Las ofertas de empresas extranjeras suelen pagar más, pero exigen inglés.",
      },
    ],
    related: ["curriculo", "clt-pj", "checklist", "linkedin"],
  },
  {
    key: "curriculo",
    slug: blogSlugs.curriculo.es,
    title: "Currículum para empleo remoto: cómo armarlo y qué buscan los reclutadores",
    seoTitle: "Currículum para empleo remoto: modelo y consejos que funcionan",
    description:
      "Cómo armar un currículum para empleo remoto: estructura, palabras clave, las habilidades que buscan los reclutadores y los errores que eliminan candidatos.",
    category: "Currículum y entrevista",
    keywords: [
      "currículum para empleo remoto",
      "currículum para trabajo desde casa",
      "cómo hacer un currículum",
      "habilidades para trabajo remoto",
      "entrevista remota",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 8,
    answer:
      "Un buen currículum para empleo remoto tiene una o dos páginas, empieza con un resumen de tres líneas ligado a la oferta, muestra resultados en números y deja claro que ya trabajaste con autonomía y con herramientas en línea. Usa las mismas palabras clave del anuncio, indica ciudad, estado y zona horaria, y envíalo en PDF con un nombre de archivo profesional.",
    keyPoints: [
      "Un resumen corto arriba, escrito para la oferta.",
      "Los resultados en números valen más que una lista de tareas.",
      "Las herramientas remotas (Slack, Teams, Google Workspace, Trello, CRM) aparecen en las habilidades.",
      "Ciudad, estado y zona horaria ayudan al reclutador a confirmar si puede contratarte.",
    ],
    sections: [
      {
        id: "estructura",
        heading: "¿Cuál es la estructura ideal del currículum para empleo remoto?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Encabezado:** nombre, puesto deseado, ciudad y estado, zona horaria, correo, teléfono y enlace a LinkedIn o portafolio.",
              "**Resumen profesional:** tres líneas con tu experiencia, tu especialidad y lo que entregas.",
              "**Experiencia:** del empleo más reciente al más antiguo, con dos a cuatro resultados en cada uno.",
              "**Habilidades:** técnicas del área y herramientas de trabajo remoto.",
              "**Formación y cursos:** solo los que tengan relación con la oferta.",
              "**Idiomas:** con el nivel real (básico, intermedio, avanzado o fluido).",
            ],
          },
        ],
      },
      {
        id: "que-busca-el-reclutador",
        heading: "¿Qué busca en el currículum quien recluta para empleo remoto?",
        blocks: [
          {
            type: "p",
            text:
              "Quien contrata en remoto quiere reducir el riesgo de contratar a alguien que no se organiza solo. Por eso busca señales de **autonomía**, **comunicación escrita** y **entrega de resultados**. Demuéstralo con ejemplos, no con adjetivos.",
          },
          {
            type: "table",
            caption: "Cómo convertir tareas en resultados en el currículum",
            head: ["En lugar de", "Escribe"],
            rows: [
              ["Responsable de la atención al cliente", "Atendí a 60 clientes por día por chat y correo, con una satisfacción de 4,8 sobre 5"],
              ["Hacía publicaciones en redes sociales", "Aumenté un 35% el alcance de Instagram en seis meses"],
              ["Organizado y proactivo", "Organicé el flujo de pedidos en Trello y reduje a la mitad los retrasos de entrega"],
              ["Trabajo bien en equipo", "Coordiné por Teams un equipo de 5 personas en 3 estados"],
            ],
          },
        ],
      },
      {
        id: "palabras-clave",
        heading: "¿Cómo usar palabras clave para pasar los filtros automáticos?",
        blocks: [
          {
            type: "p",
            text:
              "Muchas empresas usan sistemas de reclutamiento (ATS) que leen el currículum antes que una persona. Para pasarlos:",
          },
          {
            type: "ul",
            items: [
              "Copia del anuncio los nombres de puestos, herramientas y competencias que realmente tienes, y usa exactamente esas palabras.",
              "Usa títulos simples como \"Experiencia\" y \"Formación\".",
              "Evita tablas, columnas, íconos y texto dentro de imágenes: el sistema puede no leerlos.",
              "Guarda en PDF generado por un editor de texto, no en una foto escaneada.",
            ],
          },
        ],
      },
      {
        id: "habilidades",
        heading: "¿Qué habilidades poner para trabajo remoto?",
        blocks: [
          {
            type: "ul",
            items: [
              "**Comunicación:** Slack, Microsoft Teams, Google Meet, Zoom.",
              "**Organización:** Trello, Asana, Notion, Jira, Google Calendar.",
              "**Documentos:** Google Workspace, Microsoft 365, Excel o Google Sheets.",
              "**De tu área:** CRM (ventas), Zendesk (atención al cliente), Figma (diseño), Git (tecnología), ERP (finanzas).",
              "**Habilidades blandas, con ejemplo:** autonomía, gestión del tiempo, comunicación escrita clara.",
            ],
          },
        ],
      },
      {
        id: "errores",
        heading: "¿Qué errores eliminan candidatos en ofertas remotas?",
        blocks: [
          {
            type: "ul",
            items: [
              "Enviar el mismo currículum a todas las ofertas.",
              "Olvidar decir dónde vives cuando la oferta tiene restricción de lugar.",
              "Exagerar el nivel de inglés: se evalúa en la entrevista.",
              "Errores de ortografía: en remoto, la escritura es tu principal forma de comunicarte.",
              "Un archivo con nombre genérico, como \"curriculum-final-2.pdf\". Prefiere \"Nombre-Apellido-Puesto.pdf\".",
            ],
          },
        ],
      },
      {
        id: "entrevista",
        heading: "¿Cómo prepararse para la entrevista por video?",
        blocks: [
          {
            type: "ol",
            items: [
              "Prueba la conexión, la cámara y el micrófono en la misma aplicación que usará la empresa.",
              "Deja la cámara a la altura de los ojos y la luz de frente.",
              "Ten abiertos en la pantalla el anuncio de la oferta y tu currículum.",
              "Prepara un ejemplo de un proyecto que llevaste solo de principio a fin.",
              "Pregunta por la rutina del equipo: horarios, reuniones y cómo se siguen las tareas.",
            ],
          },
          {
            type: "tip",
            title: "Siguiente paso",
            text: "Con el currículum listo, mira las [ofertas remotas abiertas](/es/vagas) y la [guía completa para encontrar empleo remoto](/es/blog/como-encontrar-empleo-remoto).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿El currículum para empleo remoto necesita foto?",
        a: "No. En la mayoría de los países la foto es opcional y, en ofertas internacionales, lo común es no ponerla.",
      },
      {
        q: "¿Cuál es el largo ideal del currículum?",
        a: "Una página si tienes hasta cinco años de experiencia y como máximo dos páginas si tienes más.",
      },
      {
        q: "¿Debo poner que ya trabajé desde casa?",
        a: "Sí. La experiencia previa en trabajo remoto o híbrido es uno de los puntos que más busca el reclutador. Menciona también las herramientas que usabas.",
      },
      {
        q: "¿Envío el currículum en PDF o en Word?",
        a: "En PDF, a menos que el anuncio pida otro formato. El PDF mantiene el formato en cualquier computadora.",
      },
    ],
    related: ["guia", "clt-pj", "checklist"],
  },
  {
    key: "clt-pj",
    slug: blogSlugs["clt-pj"].es,
    title: "Trabajo remoto en Brasil, CLT o PJ: derechos, diferencias y cómo elegir",
    seoTitle: "Trabajo remoto en Brasil: CLT o PJ, derechos y cálculo",
    description:
      "Diferencias entre el trabajo remoto como empleado CLT (teletrabajo) y como PJ en Brasil: derechos, impuestos, quién paga el equipo e internet y cómo comparar propuestas. Incluye empresas extranjeras.",
    category: "Derechos y contratos",
    keywords: [
      "trabajo remoto CLT o PJ",
      "teletrabajo CLT Brasil",
      "derechos del trabajo desde casa en Brasil",
      "CLT o PJ qué conviene más",
      "trabajar para una empresa extranjera desde Brasil",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 9,
    answer:
      "En Brasil, el trabajo remoto por la CLT (teletrabajo) significa un contrato formal con vacaciones pagadas, aguinaldo (13.º salario), FGTS e INSS pagados por la empresa, y las reglas sobre equipo e internet quedan en el contrato. Como PJ (prestador con empresa propia), emites factura y recibes un valor bruto mayor, pero pagas tus propios impuestos y no tienes esos derechos. Para comparar, la propuesta PJ suele tener que ser entre un 30% y un 50% mayor que el salario CLT para empatar.",
    keyPoints: [
      "El teletrabajo por la CLT tiene los mismos derechos que el presencial.",
      "Quién paga el equipo e internet se define en el contrato de trabajo.",
      "El PJ no tiene vacaciones pagadas, 13.º salario ni FGTS: el valor tiene que cubrirlo.",
      "Las empresas extranjeras suelen contratar como prestador de servicios, con pago en moneda extranjera.",
    ],
    sections: [
      {
        id: "teletrabajo-clt",
        heading: "¿Cómo funciona el trabajo remoto por la CLT (teletrabajo)?",
        blocks: [
          {
            type: "p",
            text:
              "La ley laboral brasileña (CLT) llama al trabajo remoto **teletrabalho** (teletrabajo) y lo regula en los artículos 75-A a 75-F, actualizados por la Ley 14.442 de 2022. Los puntos principales son:",
          },
          {
            type: "ul",
            items: [
              "El teletrabajo tiene que constar en el contrato de trabajo.",
              "Puede ser por jornada (con control de horario y derecho a horas extra) o por producción o tarea (sin control de horario).",
              "Ir a la oficina de vez en cuando no cambia la condición de teletrabajo.",
              "Quién paga el equipo, internet y otros gastos se acuerda por escrito en el contrato. La ayuda para esos gastos no cuenta como salario.",
              "Las personas con discapacidad y quienes tienen hijos de hasta 4 años tienen prioridad en los puestos de teletrabajo.",
              "Los practicantes y aprendices también pueden hacer teletrabajo.",
            ],
          },
        ],
      },
      {
        id: "pj",
        heading: "¿Cómo funciona el trabajo remoto como PJ?",
        blocks: [
          {
            type: "p",
            text:
              "Como PJ (pessoa jurídica, persona jurídica), abres una empresa, prestas el servicio y emites factura todos los meses. El valor acordado es bruto: de él salen los impuestos, el contador y las reservas para vacaciones y para los meses sin contrato.",
          },
          {
            type: "ul",
            items: [
              "**MEI (microemprendedor individual):** impuesto fijo mensual, pero con un límite de facturación de R$ 81 mil al año en 2026 y una lista restringida de actividades. Muchas profesiones, como el desarrollo de software, no pueden ser MEI.",
              "**Simples Nacional (ME):** impuesto sobre la facturación, con una tasa que depende de la actividad y del valor facturado. Exige contador.",
              "No hay vacaciones pagadas, 13.º salario, FGTS ni seguro de desempleo, salvo que estén en el contrato.",
            ],
          },
          {
            type: "tip",
            title: "Atención",
            text: "Si la empresa exige horario fijo, subordinación y exclusividad como en un empleo, pero te contrata como PJ, puede ser una relación laboral encubierta. Si tienes dudas, consulta a un abogado laboral.",
          },
        ],
      },
      {
        id: "comparativa",
        heading: "¿Cuál es la diferencia entre CLT y PJ en el trabajo remoto?",
        blocks: [
          {
            type: "table",
            caption: "Comparativa entre trabajo remoto CLT y PJ",
            head: ["Concepto", "CLT (teletrabajo)", "PJ"],
            rows: [
              ["Vacaciones pagadas + 1/3", "Sí", "Solo si el contrato lo prevé"],
              ["13.º salario", "Sí", "No"],
              ["FGTS (8% al mes)", "Sí", "No"],
              ["INSS (seguridad social)", "Descontado y pagado por la empresa", "Lo pagas tú"],
              ["Seguro de desempleo", "Sí, si cumples los requisitos", "No"],
              ["Equipo e internet", "Definido en el contrato", "Por tu cuenta, salvo acuerdo"],
              ["Valor bruto", "Menor", "Mayor"],
              ["Flexibilidad", "Menor", "Mayor, puedes tener varios clientes"],
            ],
          },
        ],
      },
      {
        id: "como-comparar",
        heading: "¿Cómo comparar una propuesta CLT con una propuesta PJ?",
        blocks: [
          {
            type: "p",
            text: "Suma todo lo que paga la CLT en un año y compáralo con lo que queda del PJ después de los costos. Una forma simple:",
          },
          {
            type: "ol",
            items: [
              "Multiplica el salario CLT por 13,33 (12 salarios, el 13.º y el tercio de vacaciones).",
              "Suma el FGTS (8% de cada salario, del 13.º y de las vacaciones) y el valor anual de los beneficios, como vales de comida y seguro médico.",
              "Del valor anual PJ, resta los impuestos, el contador, el INSS que vas a pagar, el seguro médico y un mes de reserva por año.",
              "Compara los dos totales. En la práctica, el PJ suele tener que ser entre un 30% y un 50% mayor para empatar.",
            ],
          },
          {
            type: "p",
            text:
              "**Ejemplo:** un salario CLT de R$ 5.000 equivale a unos R$ 72 mil al año sumando el 13.º, las vacaciones y el FGTS, sin contar beneficios. Una propuesta PJ de R$ 6.000 al mes (R$ 72 mil al año) solo empata si tus costos son casi cero, lo que no ocurre.",
          },
        ],
      },
      {
        id: "empresa-extranjera",
        heading: "¿Cómo funciona trabajar en remoto para una empresa extranjera?",
        blocks: [
          {
            type: "p",
            text: "Las empresas de fuera de Brasil suelen contratar de tres formas:",
          },
          {
            type: "ul",
            items: [
              "**Contractor (prestador de servicios):** eres PJ en Brasil, emites factura de exportación de servicios y cobras en moneda extranjera por una cuenta o plataforma de cambio.",
              "**Empresa intermediaria (EOR):** una empresa en Brasil te contrata en nombre de la extranjera, a veces incluso por la CLT.",
              "**Contrato directo como persona física:** menos común; declaras los ingresos todos los meses en el carnê-leão.",
            ],
          },
          {
            type: "p",
            text:
              "Antes de aceptar, confirma que la oferta acepta candidatos en Brasil, en qué moneda y en qué fecha cobras, y habla con un contador sobre los impuestos. Mira también [cómo encontrar empleo remoto](/es/blog/como-encontrar-empleo-remoto).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Quien trabaja desde casa por la CLT tiene los mismos derechos?",
        a: "Sí. El teletrabajo por la CLT tiene vacaciones, 13.º salario, FGTS e INSS igual que el presencial. La diferencia es que las reglas del trabajo remoto quedan en el contrato.",
      },
      {
        q: "¿La empresa está obligada a pagar internet en el trabajo desde casa?",
        a: "La ley exige que el contrato diga quién paga el equipo, internet y otros gastos. Si la empresa paga, ese valor no cuenta como salario.",
      },
      {
        q: "¿Cuánto más tiene que ganar un PJ para que valga la pena?",
        a: "En general, entre un 30% y un 50% por encima del salario CLT, según los beneficios del puesto CLT y los impuestos del PJ.",
      },
      {
        q: "¿El teletrabajo tiene horas extra?",
        a: "Sí, cuando el contrato es por jornada, con control de horario. En el teletrabajo por producción o tarea no hay control de jornada ni horas extra.",
      },
      {
        q: "¿Puedo trabajar para una empresa extranjera siendo MEI?",
        a: "Depende de la actividad y de la facturación. Muchas profesiones no pueden ser MEI, y el límite anual de facturación es bajo para salarios en dólares. Consulta a un contador.",
      },
    ],
    related: ["guia", "curriculo", "checklist"],
  },
  {
    key: "checklist",
    slug: blogSlugs.checklist.es,
    title: "Checklist de preparación para empleo remoto: del currículum a la entrevista",
    seoTitle: "Checklist para empleo remoto: currículum, LinkedIn y entrevista",
    description:
      "Checklist práctico para prepararte para un empleo remoto: currículum, LinkedIn, portafolio, equipo, entrevista por video y seguimiento después de postularte.",
    category: "Checklist",
    keywords: [
      "checklist empleo remoto",
      "cómo prepararse para un trabajo remoto",
      "entrevista por video",
      "preparación entrevista remota",
      "linkedin para empleo remoto",
    ],
    datePublished: "2026-12-19",
    dateModified: "2026-12-19",
    readingMinutes: 8,
    answer:
      "Para prepararte para un empleo remoto, sigue seis pasos: revisa si la oferta acepta a quien vive en tu país, adapta el currículum al anuncio, actualiza LinkedIn, reúne pruebas de tu trabajo (portafolio o resultados), prueba internet, cámara y micrófono, y practica las respuestas de la entrevista por video. Después de postularte, anota la fecha y haz un seguimiento amable si no hay respuesta en una semana.",
    keyPoints: [
      "Antes que nada, revisa el lugar aceptado: es el motivo más común de rechazo en empleos remotos.",
      "Un currículum adaptado a cada oferta vale más que diez currículums genéricos.",
      "Las empresas remotas quieren ver autonomía y buena comunicación escrita.",
      "Prueba tu equipo un día antes de la entrevista, no cinco minutos antes.",
    ],
    sections: [
      {
        id: "antes-de-postularte",
        heading: "¿Qué revisar antes de postularte?",
        blocks: [
          {
            type: "p",
            text: "Dedicar diez minutos a leer el anuncio con atención evita postulaciones que nunca tendrán respuesta. Marca cada punto:",
          },
          {
            type: "ul",
            items: [
              "**Lugar aceptado:** ¿la oferta acepta a quien vive en tu país? En [Vagas Remotas](/es/vagas) aparece en cada tarjeta, en \"Acepta candidatos de\".",
              "**Zona horaria:** ¿el horario de trabajo encaja en tu rutina?",
              "**Tipo de contrato:** empleado, contratista o empresa intermediaria (EOR). Si vives en Brasil, lee la guía [Trabajo remoto en Brasil: CLT o PJ](/es/blog/trabajo-remoto-en-brasil-clt-o-pj).",
              "**Idioma:** ¿el anuncio está en inglés? Entonces la entrevista probablemente también.",
              "**Requisitos obligatorios:** ¿cumples al menos la mayoría?",
            ],
          },
        ],
      },
      {
        id: "curriculum-y-linkedin",
        heading: "¿Cómo dejar listos el currículum y LinkedIn?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Adapta el currículum al anuncio.** Usa las mismas palabras de la oferta para describir experiencia que realmente tienes. Mira [cómo armar el currículum para empleo remoto](/es/blog/curriculum-para-empleo-remoto).",
              "**Pon resultados en números.** \"Atendí 60 clientes al día con nota 4,8\" dice más que \"hice atención al cliente\".",
              "**Menciona experiencia remota.** Proyectos hechos desde casa, trabajo con equipos en otras ciudades y herramientas como Slack, Teams, Trello o Google Drive.",
              "**Actualiza LinkedIn.** Foto, titular con el puesto que buscas, resumen corto y la misma experiencia del currículum.",
              "**Activa \"Disponible para trabajar\"** con la modalidad remota marcada.",
            ],
          },
        ],
      },
      {
        id: "pruebas-del-trabajo",
        heading: "¿Cómo demostrar que entregas resultados a distancia?",
        blocks: [
          {
            type: "p",
            text: "En el trabajo remoto nadie te ve trabajar, solo lo que entregas. Por eso, ten pruebas listas para mostrar:",
          },
          {
            type: "ul",
            items: [
              "Portafolio, GitHub o carpeta con ejemplos (textos, campañas, hojas de cálculo, presentaciones).",
              "Dos o tres historias cortas de problemas que resolviste por tu cuenta.",
              "Recomendaciones de excolegas o jefes en LinkedIn.",
              "Certificados de cursos relacionados con la oferta, sin exagerar la lista.",
            ],
          },
        ],
      },
      {
        id: "equipo",
        heading: "¿Qué equipo probar antes de la entrevista?",
        blocks: [
          {
            type: "table",
            caption: "Checklist de equipo para entrevista por video",
            head: ["Ítem", "Cómo probar", "Plan B"],
            rows: [
              ["Internet", "Haz un test de velocidad y una videollamada con un amigo", "4G del celular compartido"],
              ["Cámara", "Abre la cámara y revisa encuadre y luz en la cara", "Cámara del celular con soporte"],
              ["Micrófono y audífonos", "Graba un audio corto y escúchalo", "Audífonos con micrófono del celular"],
              ["Plataforma", "Instálala y entra a la sala de prueba (Zoom, Meet o Teams)", "Versión en el navegador"],
              ["Ambiente", "Revisa el fondo y el ruido a la hora de la entrevista", "Fondo desenfocado de la plataforma"],
            ],
          },
          {
            type: "tip",
            title: "Consejo",
            text: "Haz la prueba completa un día antes, a la misma hora de la entrevista. Así descubres ruido, mala luz o internet lento con tiempo para resolverlo.",
          },
        ],
      },
      {
        id: "entrevista",
        heading: "¿Cómo prepararte para la entrevista por video?",
        blocks: [
          {
            type: "ol",
            items: [
              "**Investiga la empresa:** qué hace, quiénes son sus clientes y cómo funciona el trabajo remoto allí.",
              "**Prepara una presentación de un minuto:** quién eres, qué has hecho y por qué quieres esta oferta.",
              "**Practica respuestas sobre trabajo remoto:** cómo organizas el día, cómo te comunicas con el equipo y cómo manejas los plazos.",
              "**Usa ejemplos reales:** la situación, lo que hiciste y el resultado.",
              "**Ten dos o tres preguntas para la empresa,** como \"¿Cómo se comunica el equipo en el día a día?\".",
              "**Entra a la sala cinco minutos antes,** con la cámara encendida, el celular en silencio y agua cerca.",
            ],
          },
        ],
      },
      {
        id: "despues-de-postularte",
        heading: "¿Qué hacer después de postularte?",
        blocks: [
          {
            type: "ul",
            items: [
              "Anota en una hoja de cálculo la oferta, la fecha, el enlace y el contacto.",
              "Si no hay respuesta en una semana, envía un mensaje corto y amable al reclutador.",
              "Después de la entrevista, agradece por correo el mismo día.",
              "Sigue postulándote: no detengas la búsqueda esperando una sola respuesta.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuánto tiempo lleva prepararse para un empleo remoto?",
        a: "Con un currículum base listo, adaptarlo a una oferta lleva de 20 a 30 minutos. La preparación de la entrevista pide de una a dos horas.",
      },
      {
        q: "¿Necesito equipo caro para una entrevista por video?",
        a: "No. Un celular con buena cámara, audífonos con micrófono e internet estable bastan. Lo más importante es la luz en la cara y un lugar silencioso.",
      },
      {
        q: "¿Qué evalúan más las empresas remotas en la entrevista?",
        a: "Autonomía, organización y comunicación clara, sobre todo por escrito, además de las habilidades técnicas de la oferta.",
      },
      {
        q: "¿Puedo usar el mismo currículum para todas las ofertas?",
        a: "Puedes tener un currículum base, pero adapta el resumen y las palabras clave a cada oferta. Eso aumenta mucho las respuestas.",
      },
    ],
    related: ["guia", "curriculo", "clt-pj", "linkedin"],
  },
  {
    key: "linkedin",
    slug: blogSlugs.linkedin.es,
    title: "Cómo optimizar el perfil de LinkedIn para empleo remoto ahora que la IA te lee",
    seoTitle: "Cómo optimizar tu perfil de LinkedIn para empleo remoto (IA)",
    description:
      "Para LinkedIn, eres un prompt leído por IA. Mira qué partes del perfil lee y cómo optimizar el tuyo para empleos remotos, con ejemplos de titular.",
    category: "LinkedIn",
    keywords: [
      "cómo optimizar el perfil de linkedin",
      "perfil de linkedin para empleo remoto",
      "linkedin para trabajo remoto",
      "titular de linkedin ejemplos",
      "algoritmo de linkedin",
    ],
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    readingMinutes: 7,
    answer:
      "LinkedIn ahora usa inteligencia artificial para leer el perfil de cada persona y elegir qué publicaciones de fuera de su red mostrarle en el feed. El sistema lee el titular, el resumen, las aptitudes, la experiencia, la formación y el país. Si buscas trabajo remoto, conviene que esas partes sean claras y coherentes: di qué puesto haces, describe resultados reales, mantén tu ubicación verdadera y publica sobre el área en la que quieres que te contraten.",
    keyPoints: [
      "Para LinkedIn, eres un prompt: tu perfil se convierte en un texto que la IA lee para entender lo que haces.",
      "El cambio se aplica al feed. LinkedIn no ha dicho que afecte la búsqueda de los reclutadores ni los empleos sugeridos.",
      "Titular, resumen, aptitudes, puestos y formación se leen en conjunto, como un solo texto.",
      "El país de tu perfil cuenta, así que no inventes una ubicación para parecer \"anywhere\".",
      "Un perfil claro también ayuda a quien decide: el reclutador que abre tu página.",
    ],
    sections: [
      {
        id: "que-cambio",
        heading: "¿Qué cambió en LinkedIn?",
        blocks: [
          {
            type: "p",
            text:
              "En noviembre de 2026, el equipo de ingeniería de LinkedIn [explicó un sistema llamado Profile Relevance](https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin). Ayuda a elegir las publicaciones de personas que no sigues y que aun así aparecen en tu feed.",
          },
          {
            type: "p",
            text:
              "Antes, este tipo de recomendación dependía mucho de a quién conoces y de lo que te gusta. Ahora un modelo de lenguaje, la misma familia de tecnología de los chats de IA, lee el perfil y la publicación y compara su significado. Una analista financiera puede recibir un buen texto sobre cierre contable sin conocer a quien lo escribió.",
          },
          {
            type: "p",
            text:
              "Según LinkedIn, en las pruebas las personas ocultaron un 18,8% menos de publicaciones. Entre quienes tenían poca actividad, las interacciones que difunden una publicación subieron un 17,7%. Es decir, el perfil pesa más justo cuando empiezas a usar la red.",
          },
        ],
      },
      {
        id: "eres-un-prompt",
        heading: "¿Por qué decir que eres un prompt para LinkedIn?",
        blocks: [
          {
            type: "p",
            text: "**Para LinkedIn, eres un prompt que la IA lee.** Un prompt es el texto que se entrega a una inteligencia artificial para que trabaje. Los ingenieros de LinkedIn usan esa misma palabra: el sistema reúne la información profesional de tu perfil público en un \"prompt del miembro\" y el modelo parte de él para decidir qué publicaciones encajan contigo.",
          },
          {
            type: "image",
            src: "/imagens/blog/perfil-linkedin-prompt-leido-por-ia.webp",
            width: 1200,
            height: 675,
            alt: "Diagrama: titular, resumen, aptitudes, experiencia, formación y país del perfil de LinkedIn forman un prompt que la IA lee para elegir el feed",
            caption: "Tu perfil de LinkedIn funciona como un prompt: la IA lee estos seis datos para elegir qué mostrar en el feed.",
          },
          {
            type: "p",
            text: "La consecuencia es simple: un prompt vago genera una respuesta vaga. Si el perfil solo dice \"profesional dinámico\", la IA tiene poco con qué trabajar. Si dice \"analista de soporte, chat y correo, Zendesk\", entiende el área, la función y la herramienta.",
          },
          {
            type: "tip",
            title: "Haz la prueba del prompt",
            text: "Copia el titular, el resumen y la experiencia de tu perfil, sin datos personales, y pégalos en un asistente de IA con la pregunta: \"¿Qué trabajo hace esta persona y para qué empleos encaja?\". Si la respuesta falla, reescribe la parte que confundió. Es un ejercicio de claridad, no una copia del sistema de LinkedIn.",
          },
        ],
      },
      {
        id: "que-lee-la-ia",
        heading: "¿Qué partes del perfil lee la IA?",
        blocks: [
          {
            type: "p",
            text: "LinkedIn enumeró la información que usa y dijo que el nombre y el género quedan fuera. La última columna es nuestra sugerencia para quienes buscan trabajo remoto.",
          },
          {
            type: "table",
            caption: "Partes del perfil que lee el sistema y cómo ajustar cada una",
            head: ["Parte del perfil", "Qué lee el sistema", "Qué ajustar para un empleo remoto"],
            rows: [
              ["Destacados", "Titular, resumen y aptitudes principales", "El nombre del puesto usado en los anuncios, tu área y tus herramientas"],
              ["Experiencia", "Empresas, puestos, duración y descripciones", "Una descripción por puesto, con resultados y trabajo a distancia"],
              ["Formación", "Instituciones, títulos y áreas de estudio", "Cursos terminados y relacionados con el área que buscas"],
              ["Ubicación", "El país indicado en el perfil", "El país donde vives de verdad"],
            ],
          },
        ],
      },
      {
        id: "que-no-cambia",
        heading: "¿Esto cambia la búsqueda de los reclutadores?",
        blocks: [
          {
            type: "p",
            text:
              "No hay confirmación de eso. El texto de LinkedIn habla del feed, no de la búsqueda que usan los reclutadores ni de los empleos sugeridos. Desconfía de quien promete que ajustar el perfil \"para la IA\" garantiza una entrevista.",
          },
          {
            type: "p",
            text:
              "El ajuste sigue valiendo la pena por un motivo más simple: el reclutador lee las mismas partes. Si no entiende en pocos segundos lo que haces, pasa al siguiente candidato. Y en un empleo remoto, el perfil suele ser el primer contacto que la empresa tiene contigo.",
          },
        ],
      },
      {
        id: "paso-a-paso",
        heading: "Cómo ajustar el perfil para empleos remotos paso a paso",
        blocks: [
          {
            type: "ol",
            items: [
              "**Elige un objetivo.** Abre cinco ofertas que te gusten en [Vagas Remotas](/es/vagas) y anota el nombre del puesto y las aptitudes que se repiten.",
              "**Reescribe el titular.** Une puesto, especialidad y una herramienta o sector. \"En búsqueda de empleo\" no dice lo que sabes hacer.",
              "**Empieza el resumen por tu trabajo.** En las dos primeras frases, cuenta qué problema resuelves y para quién. La historia personal puede venir después.",
              "**Describe cada experiencia.** Un puesto sin descripción es solo un nombre. Escribe qué hacías, con qué herramientas y qué mejoró.",
              "**Muestra tu trabajo a distancia.** Menciona equipos en otras ciudades o zonas horarias, reuniones en línea y documentos escritos, si fueron parte de tu rutina.",
              "**Limpia las aptitudes.** Quita las que no tienen relación con tu objetivo y deja arriba las que aparecen en los anuncios.",
              "**Revisa la ubicación.** Muchos empleos remotos solo aceptan algunos países, y un país falso te hace perder tiempo y confianza.",
              "**Compara con el currículum.** Fechas y puestos deben coincidir. Mira [cómo armar el currículum para empleo remoto](/es/blog/curriculum-para-empleo-remoto).",
            ],
          },
          {
            type: "tip",
            title: "¿Oferta en inglés?",
            text: "LinkedIn permite tener el perfil en más de un idioma. Si te postulas a empresas de otros países, crea la versión en inglés en lugar de mezclar dos idiomas en el mismo texto.",
          },
        ],
      },
      {
        id: "ejemplos-de-titular",
        heading: "Ejemplos de titular de LinkedIn: antes y después",
        blocks: [
          {
            type: "image",
            src: "/imagens/blog/titular-linkedin-antes-despues-empleo-remoto.webp",
            width: 1200,
            height: 675,
            alt: "Ejemplo de titular de LinkedIn para empleo remoto: antes, \"Disponible para nuevas oportunidades\"; después, \"Desarrolladora front-end, React y TypeScript, tiendas en línea\"",
            caption: "Titular de LinkedIn antes y después: el segundo dice puesto, herramientas y sector.",
          },
          {
            type: "table",
            caption: "Ejemplos ficticios de titular, por área",
            head: ["Área", "Antes", "Después"],
            rows: [
              ["Atención al cliente", "Disponible para nuevas oportunidades", "Analista de soporte al cliente, chat y correo, Zendesk, español e inglés"],
              ["Tecnología", "Dev apasionado por los desafíos", "Desarrolladora front-end, React y TypeScript, tiendas en línea"],
              ["Finanzas", "Profesional dinámico y proactivo", "Analista de cuentas por pagar, SAP y Excel, empresas de servicios"],
              ["Marketing", "Marketing, ventas, eventos y mucho más", "Redactora de contenido y SEO para empresas de software"],
            ],
          },
          {
            type: "p",
            text: "Los titulares de la derecha no son más creativos. Solo responden a la pregunta que importa: ¿qué hace esta persona? Usa únicamente lo que puedas demostrar en una entrevista.",
          },
        ],
      },
      {
        id: "que-publicar",
        heading: "¿Necesito publicar para que me encuentren?",
        blocks: [
          {
            type: "p",
            text:
              "No es obligatorio, pero el nuevo sistema puede ayudar a quien tiene pocos contactos, porque lleva publicaciones a personas de fuera de la red. Hay una condición: antes de ser recomendada por esta vía, la publicación necesita al menos un \"me gusta\", un comentario o una difusión de alguien que no sea tu contacto.",
          },
          {
            type: "p",
            text: "Si quieres empezar, elige temas que encajen con el puesto de tu titular:",
          },
          {
            type: "ul",
            items: [
              "Un problema de trabajo que resolviste y cómo lo hiciste, sin exponer datos de la empresa.",
              "Una herramienta que usas todos los días y un truco que ahorra tiempo.",
              "Lo que aprendiste en un curso, aplicado a un caso concreto.",
              "Un comentario bien explicado en la publicación de alguien de tu área, que ya muestra lo que sabes.",
            ],
          },
          {
            type: "p",
            text: "Un texto útil cada quince días es un ritmo posible para quien también se está postulando. Si tienes poco tiempo, arregla primero el perfil y sigue el [checklist de preparación para empleo remoto](/es/blog/checklist-preparacion-empleo-remoto).",
          },
        ],
      },
      {
        id: "prueba-rapida",
        heading: "¿Cómo saber si tu perfil es claro?",
        blocks: [
          {
            type: "p",
            text: "Pide a alguien de fuera de tu área que mire tu perfil durante treinta segundos y responda tres preguntas: ¿qué hago, en qué tipo de empresa trabajé y qué empleo busco? Si falla en alguna, ya sabes qué parte reescribir.",
          },
          {
            type: "p",
            text: "La información técnica de este artículo viene del equipo de ingeniería de LinkedIn.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "¿Qué significa que mi perfil de LinkedIn sea un prompt?",
        a: "Significa que LinkedIn convierte la información profesional de tu perfil público en un texto que lee un modelo de IA. Cuanto más claro sea ese texto, más fácil será para la IA entender tu área y tu función.",
      },
      {
        q: "¿Qué es Profile Relevance de LinkedIn?",
        a: "Es un sistema que usa inteligencia artificial para comparar el perfil profesional de cada persona con el contenido de las publicaciones y recomendar en el feed textos de quienes todavía no sigue.",
      },
      {
        q: "¿LinkedIn usa mi nombre o mi género en este análisis?",
        a: "Según LinkedIn, no. El sistema usa información profesional del perfil público, como titular, resumen, aptitudes, experiencia y formación, además del país.",
      },
      {
        q: "¿Llenar el perfil de palabras clave ayuda?",
        a: "Probablemente no. El sistema compara el sentido del texto, y una lista suelta de términos explica poco sobre tu trabajo. Usa los términos de tu área dentro de frases que describen lo que hiciste.",
      },
      {
        q: "¿Puedo poner otro país en el perfil para conseguir empleo en el exterior?",
        a: "No es buena idea. La empresa va a comprobar dónde vives por el contrato y los impuestos. Es mejor buscar ofertas que acepten candidatos de tu país.",
      },
      {
        q: "Si cambio mi perfil, ¿el sistema lo nota?",
        a: "Sí. LinkedIn dice que actualiza la lectura de los perfiles que cambiaron, pero no indica un plazo exacto.",
      },
    ],
    sources: [
      {
        name: "Profile Relevance: Boosting Feed Relevance with LLMs at LinkedIn",
        publisher: "LinkedIn Engineering",
        url: "https://www.linkedin.com/blog/engineering/feed/profile-relevance-boosting-feed-relevance-with-llms-at-linkedin",
      },
    ],
    related: ["checklist", "curriculo", "guia"],
  },
];
