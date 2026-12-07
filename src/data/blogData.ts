export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  fullContent?: string;
  tableOfContents?: Array<{ id: string; title: string; level: number }>;
  category: string;
  author: string;
  authorRole?: string;
  authorBio?: string;
  authorAvatar?: string;
  authorSocial?: {
    linkedin?: string;
    twitter?: string;
    github?: string;
  };
  date: string;
  readTime: number;
  image: string;
  featured: boolean;
  tags: string[];
  likes?: number;
  views?: number;
  relatedPosts?: string[];
}

export interface Category {
  id: string;
  label: string;
}

export const categories: Category[] = [
  { id: "all", label: "Todos" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "aprendizajes", label: "Aprendizajes" },
];

const author = "Joel Lozano";
const authorRole = "Desarrollador de productos digitales";
const authorBio =
  "Comparto lo que voy aprendiendo mientras construyo interfaces web, conecto APIs y exploro nuevas herramientas.";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Cómo organizo una interfaz React que pueda crecer",
    excerpt:
      "Comparto las decisiones que tomo para mantener componentes claros, reutilizables y fáciles de revisar.",
    content:
      "Cuando comienzo una interfaz React, primero intento entender qué partes del producto son realmente reutilizables y cuáles sólo pertenecen a una pantalla.",
    fullContent:
      "Cuando comienzo una interfaz React, primero intento entender qué partes del producto son realmente reutilizables y cuáles sólo pertenecen a una pantalla. Esa distinción me ayuda a evitar componentes demasiado grandes y a mantener un código que pueda explicar con facilidad.",
    tableOfContents: [
      { id: "introduccion", title: "Mi punto de partida", level: 1 },
      { id: "componentes", title: "Cómo separo componentes", level: 1 },
      { id: "pruebas", title: "Qué reviso antes de entregar", level: 1 },
      { id: "conclusion", title: "Lo que he aprendido", level: 1 },
    ],
    category: "frontend",
    author,
    authorRole,
    authorBio,
    authorAvatar: "JL",
    date: "2026-02-12",
    readTime: 6,
    image: "⚛️",
    featured: true,
    tags: ["react", "typescript", "frontend", "arquitectura"],
    relatedPosts: ["2", "3"],
  },
  {
    id: "2",
    title: "Lo que considero al conectar una interfaz con una API",
    excerpt:
      "Una guía personal sobre estados de carga, errores, validación y la comunicación entre frontend y backend.",
    content:
      "Una interfaz confiable necesita tratar la comunicación con el backend como parte de la experiencia, no como un detalle secundario.",
    fullContent:
      "Una interfaz confiable necesita tratar la comunicación con el backend como parte de la experiencia, no como un detalle secundario. Por eso presto atención a los estados de carga, los mensajes de error y la forma en que valido los datos antes de mostrarlos.",
    tableOfContents: [
      { id: "introduccion", title: "El problema que quiero resolver", level: 1 },
      { id: "contrato", title: "Acordar el contrato de datos", level: 1 },
      { id: "errores", title: "Mostrar errores útiles", level: 1 },
      { id: "conclusion", title: "Mi lista de revisión", level: 1 },
    ],
    category: "backend",
    author,
    authorRole,
    authorBio,
    authorAvatar: "JL",
    date: "2026-01-28",
    readTime: 5,
    image: "🔌",
    featured: true,
    tags: ["apis", "frontend", "backend", "experiencia"],
    relatedPosts: ["1", "3"],
  },
  {
    id: "3",
    title: "Aprender construyendo: mi forma de practicar tecnología",
    excerpt:
      "Así convierto una idea en un proyecto pequeño para entender una herramienta y documentar lo que descubro.",
    content:
      "Aprendo mejor cuando convierto una duda concreta en un proyecto pequeño que pueda terminar, revisar y explicar.",
    fullContent:
      "Aprendo mejor cuando convierto una duda concreta en un proyecto pequeño que pueda terminar, revisar y explicar. No busco añadir tecnología por moda: intento que cada experimento responda una pregunta y deje un aprendizaje que pueda reutilizar.",
    tableOfContents: [
      { id: "introduccion", title: "Partir de una pregunta", level: 1 },
      { id: "alcance", title: "Elegir un alcance pequeño", level: 1 },
      { id: "documentacion", title: "Documentar lo que descubrí", level: 1 },
      { id: "conclusion", title: "Convertir práctica en criterio", level: 1 },
    ],
    category: "aprendizajes",
    author,
    authorRole,
    authorBio,
    authorAvatar: "JL",
    date: "2025-12-10",
    readTime: 4,
    image: "🧠",
    featured: true,
    tags: ["aprendizaje", "proyectos", "desarrollo", "mejores prácticas"],
    relatedPosts: ["1", "2"],
  },
];
