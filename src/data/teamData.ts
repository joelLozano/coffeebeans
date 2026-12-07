export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
  skills: string[];
  experience: {
    position: string;
    company: string;
    period: string;
    description: string;
  }[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
  contact: {
    email: string;
    linkedin?: string;
    github?: string;
  };
}

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Joel Lozano",
    role: "Desarrollador Full Stack",
    image: "/icon-512.png",
    bio: "Me gusta construir productos digitales claros y aprender con cada proyecto.",
    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "Python",
      "PostgreSQL",
      "Mobile apps iOS",
      "Flutter",
      "Diseño responsivo",
    ],
    experience: [
      {
        position: "Desarrollo de productos digitales",
        company: "Proyectos personales y práctica profesional",
        period: "En evolución",
        description:
          "Diseño interfaces, conecto APIs y documento decisiones técnicas para convertir ideas en productos funcionales.",
      },
      {
        position: "Aprendizaje continuo",
        company: "Estudio independiente",
        period: "Actualmente",
        description:
          "Profundizo en arquitectura frontend, accesibilidad, testing, automatización y herramientas de inteligencia artificial.",
      },
    ],
    education: [
      {
        degree: "Formación continua en desarrollo de software",
        institution: "Proyectos, documentación y práctica constante",
        year: "Actualmente",
      },
    ],
    contact: {
      email: "joel.lozano@coffeebeans.com.mx",
    },
  },
];
