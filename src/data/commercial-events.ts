export type CommercialEvent = {
  slug: string;
  name: string;
  start: string;
  end?: string;
  hours?: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  schedule?: { start: string; end: string; title: string; detail: string; image?: string; imageAlt?: string }[];
  whatsappKeyword?: string;
  purchaseBenefit?: string;
  participation: string[];
  question: { title: string; answer: string };
};

export const commercialEvents: CommercialEvent[] = [
  {
    slug: "madrugon-navideno",
    name: "Madrugón navideño",
    start: "2026-12-07",
    end: "2026-12-08",
    hours: "De 10:00 a. m. a 7:30 p. m.",
    summary: "Una jornada para conocer el Glow Navideño, visitar Luvania por primera vez o invitar a alguien nuevo.",
    description: "El 7 y 8 de diciembre, Luvania recibe a quienes nos visitan por primera vez con una sesión de rejuvenecimiento facial de bienvenida sin costo, previa valoración. Si ya eres paciente, puedes invitar a alguien que nunca haya visitado una sede y participar con esa persona en la dinámica de referidos.",
    image: "/images/eventos/madrugon-navideno.webp",
    imageAlt: "Café y un obsequio con cinta coral en la luz de la mañana",
    participation: [
      "Contacta a tu sede y menciona el Madrugón. Indica si será tu primera visita o si vas a referir a alguien.",
      "Antes de ir, consulta con la sede cómo agendar y qué condiciones aplican si vas con un referido.",
      "Acude el 7 u 8 de diciembre, entre las 10:00 a. m. y las 7:30 p. m. Solicita en recepción el código QR para validar tu participación.",
    ],
    question: {
      title: "¿Puedo participar si ya soy paciente de Luvania?",
      answer: "La jornada contempla una dinámica de referidos para pacientes que inviten a alguien nuevo. Confirma con tu sede cómo registrar la visita y qué beneficio corresponde a cada persona.",
    },
  },
  {
    slug: "fuerzas-militares",
    name: "Jornada Fuerzas Militares",
    start: "2026-12-12",
    summary: "Una jornada dirigida a integrantes de las Fuerzas Militares para conocer opciones de valoración facial y de cuello.",
    description: "La jornada del 12 de diciembre es un espacio para consultar por la valoración estética de rostro y cuello. Si haces parte de las Fuerzas Militares, puedes conversar con Luvania sobre lo que te gustaría revisar y conocer las opciones de atención de la jornada.",
    image: "/images/eventos/fuerzas-militares.webp",
    imageAlt: "Invitación color marfil con cinta verde oliva sobre una mesa de madera",
    participation: [
      "Contacta a Luvania y menciona la Jornada Fuerzas Militares del 12 de diciembre.",
      "Pregunta por el lugar, el horario, la disponibilidad y los requisitos de acceso antes de desplazarte.",
      "Si te interesa una valoración, indica qué zona quieres revisar. El equipo te explicará cómo continuar.",
    ],
    question: {
      title: "¿La jornada incluye un procedimiento?",
      answer: "Consulta con Luvania qué actividades y beneficios corresponden a la jornada. La valoración permite revisar tu caso antes de decidir sobre un procedimiento.",
    },
  },
  {
    slug: "novenas-y-primaton",
    name: "Semana de Primatón Navideño",
    start: "2026-12-14",
    end: "2026-12-19",
    summary: "Una semana con beneficios en tratamientos corporales, faciales, bótox y ácido hialurónico.",
    description: "Del 14 al 19 de diciembre de 2026, consulta con tu sede los beneficios de la Semana de Primatón Navideño. Los tratamientos participantes cambian según la fecha.",
    image: "/images/eventos/primaton-navideno-hero.webp",
    imageAlt: "Regalo coral con un lazo rojo junto a una vela y ramas de pino",
    schedule: [
      {
        start: "2026-12-14",
        end: "2026-12-15",
        title: "Tratamientos corporales",
        detail: "Del 50 % al 70 % de descuento en tratamientos corporales seleccionados.",
        image: "/images/eventos/primaton-corporales.webp",
        imageAlt: "Una profesional acerca un aplicador corporal al brazo de una paciente",
      },
      {
        start: "2026-12-16",
        end: "2026-12-17",
        title: "Tratamientos faciales",
        detail: "50 % de descuento en tratamientos faciales seleccionados.",
        image: "/images/eventos/primaton-faciales.webp",
        imageAlt: "Una profesional aplica una mascarilla facial con una brocha",
      },
      {
        start: "2026-12-18",
        end: "2026-12-19",
        title: "Bótox y ácido hialurónico",
        detail: "Descuentos especiales en bótox y ácido hialurónico. Consulta los detalles con tu sede.",
        image: "/images/eventos/primaton-valoracion.webp",
        imageAlt: "Una paciente se observa en un espejo durante una valoración estética",
      },
    ],
    whatsappKeyword: "SEDE-ADVIENTO",
    purchaseBenefit: "Por compras superiores a $400.000 COP durante la Primatón, recibe un obsequio sorpresa. Sujeto a disponibilidad.",
    participation: [
      "Revisa en el calendario los días que corresponden al tratamiento que te interesa.",
      "Escribe a tu sede por WhatsApp y pregunta por los tratamientos participantes y los horarios disponibles.",
      "Agenda una valoración para que el equipo profesional te oriente antes de elegir un tratamiento.",
    ],
    question: {
      title: "¿Qué condiciones aplican?",
      answer: "Los beneficios aplican a tratamientos seleccionados en las fechas indicadas, sujetos a valoración profesional, disponibilidad y condiciones de la campaña. Confirma los detalles con tu sede antes de agendar.",
    },
  },
];

export function commercialEventPath(slug: string) {
  return `/eventos/${slug}`;
}
