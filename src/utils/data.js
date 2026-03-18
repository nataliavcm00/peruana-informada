export const pilares = {
  laboral: {
    titulo: "Derechos Laborales",
    items: [
      {
        id: "contratos",
        titulo: "Contratos, sueldos y beneficios",
        resumen: "Información básica sobre sueldo, CTS, gratificaciones y vacaciones.",
        detalle:
          "Toda trabajadora tiene derecho a recibir su remuneración, CTS, gratificaciones y vacaciones según corresponda. Si no se cumple, puedes acudir a SUNAFIL para orientación y denuncia."
      },
      {
        id: "licencias",
        titulo: "Licencias de maternidad y lactancia",
        resumen: "Derechos antes y después del parto.",
        detalle:
          "Las madres trabajadoras tienen derecho a licencia por maternidad y a beneficios relacionados con la lactancia, de acuerdo con la normativa vigente."
      },
      {
        id: "despido",
        titulo: "Protección contra el despido arbitrario",
        resumen: "Qué hacer si fuiste despedida injustamente.",
        detalle:
          "Si consideras que tu despido fue injustificado, puedes buscar orientación legal y revisar si corresponde reposición o indemnización."
      },
      {
        id: "hogar",
        titulo: "Trabajadoras del hogar y empleo informal",
        resumen: "Derechos laborales en trabajo doméstico e informal.",
        detalle:
          "Las trabajadoras del hogar también tienen derechos. Es importante conocer condiciones mínimas, contrato y pago justo."
      }
    ]
  },
  violencia: {
    titulo: "Violencia de Género",
    items: [
      {
        id: "tipos",
        titulo: "Tipos de violencia",
        resumen: "Física, psicológica, sexual y económica.",
        detalle:
          "La violencia puede tomar muchas formas. Reconocerla es el primer paso para buscar ayuda y protección."
      },
      {
        id: "denuncia",
        titulo: "Cómo denunciar",
        resumen: "Canales de ayuda y pasos básicos.",
        detalle:
          "Puedes acudir a la Línea 100, comisarías, Centros de Emergencia Mujer y otras entidades de apoyo."
      },
      {
        id: "medidas",
        titulo: "Medidas de protección",
        resumen: "Qué hacer si estás en riesgo.",
        detalle:
          "Existen medidas de protección legales para reducir el riesgo y proteger tu integridad y la de tus hijos."
      }
    ]
  },
  madres: {
    titulo: "Protección para Madres",
    items: [
      {
        id: "alimentos",
        titulo: "Pensión de alimentos",
        resumen: "Cómo exigir legalmente este derecho.",
        detalle:
          "Las madres pueden reclamar pensión de alimentos para sus hijos mediante las vías legales correspondientes."
      },
      {
        id: "salud",
        titulo: "Salud materna",
        resumen: "Orientación básica y acceso a apoyo.",
        detalle:
          "La salud durante el embarazo y posparto es clave. Debes buscar información en centros de salud y entidades oficiales."
      },
      {
        id: "beneficios",
        titulo: "Beneficios y apoyo para madres trabajadoras",
        resumen: "Protección y asistencia disponible.",
        detalle:
          "Existen beneficios y medidas de protección laboral para madres trabajadoras que deben ser respetados."
      }
    ]
  }
};

export const contactos = [
  { nombre: "Línea 100", descripcion: "Orientación sobre violencia familiar y sexual", telefono: "100" },
  { nombre: "Chat 100", descripcion: "Atención psicológica por chat", telefono: "Servicio virtual" },
  { nombre: "SUNAFIL", descripcion: "Consultas sobre derechos laborales", telefono: "(01) 390-2800" },
  { nombre: "Defensoría del Pueblo", descripcion: "Orientación y defensa de derechos", telefono: "(01) 311-0300" }
];

export const respuestasChat = [
  {
    keywords: ["cts", "gratificacion", "sueldo", "contrato", "vacaciones"],
    respuesta:
      "Si tu consulta es sobre beneficios laborales como CTS, gratificaciones, sueldo o vacaciones, te recomendamos revisar la sección de Derechos Laborales y, si necesitas ayuda, contactar a SUNAFIL."
  },
  {
    keywords: ["violencia", "golpe", "agresion", "maltrato", "denuncia"],
    respuesta:
      "Si estás viviendo una situación de violencia, busca ayuda inmediata. Puedes comunicarte con la Línea 100 o acudir a un Centro de Emergencia Mujer."
  },
  {
    keywords: ["madre", "alimentos", "pension", "lactancia", "maternidad"],
    respuesta:
      "Para temas de maternidad, lactancia o pensión de alimentos, revisa la sección de Protección para Madres. Allí encontrarás orientación inicial."
  }
];
