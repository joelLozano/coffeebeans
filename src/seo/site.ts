export const SITE_URL = "https://joellozano.github.io/coffeebeans/";

export const SITE_NAME = "Joel Lozano";
export const SITE_LOCALE = "es_MX";
export const CONTACT_EMAIL = "joel.lozano@coffeebeans.com.mx";

export const OG_IMAGE = {
  path: "og-image.png",
  width: 1200,
  height: 630,
  alt: "Joel Lozano: portafolio de desarrollo web, React, TypeScript y APIs",
};

export interface PageSeo {
  /** Ruta del router, p. ej. "/" o "/contacto". */
  path: string;
  /** Archivo HTML que se genera en dist/ para esta ruta. */
  file: string;
  title: string;
  description: string;
}

export const PAGES = {
  home: {
    path: "/",
    file: "index.html",
    title: "Joel Lozano | Desarrollador de productos digitales",
    description:
      "Soy Joel Lozano, desarrollador enfocado en React, TypeScript, interfaces web, APIs y aprendizaje continuo.",
  },
  contacto: {
    path: "/contacto",
    file: "contacto.html",
    title: "Hablemos | Joel Lozano",
    description:
      "Conoce mi perfil y escríbeme para conversar sobre una oportunidad, un proyecto o una colaboración.",
  },
} satisfies Record<string, PageSeo>;

export const SKILLS = [
  "React y TypeScript",
  "Interfaces web responsivas",
  "APIs y Node.js",
  "Bases de datos",
  "Testing y código mantenible",
  "Automatización e inteligencia artificial",
];

/** URL absoluta de una ruta del sitio ("/" → SITE_URL). */
export const absoluteUrl = (path: string): string =>
  SITE_URL + path.replace(/^\//, "");

/** Datos estructurados (JSON-LD) de una página. */
export const buildJsonLd = (page: PageSeo) => {
  const personId = `${SITE_URL}#person`;
  const siteId = `${SITE_URL}#website`;
  const pageUrl = absoluteUrl(page.path);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: SITE_NAME,
        url: SITE_URL,
        image: absoluteUrl("/" + OG_IMAGE.path),
        description: PAGES.home.description,
        email: CONTACT_EMAIL,
        jobTitle: "Desarrollador de productos digitales",
        knowsAbout: SKILLS,
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "es-MX",
        publisher: { "@id": personId },
      },
      {
        "@type": page.path === "/contacto" ? "ContactPage" : "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: page.title,
        description: page.description,
        inLanguage: "es-MX",
        isPartOf: { "@id": siteId },
        about: { "@id": personId },
        primaryImageOfPage: absoluteUrl("/" + OG_IMAGE.path),
      },
    ],
  };
};
