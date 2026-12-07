import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import "./Projects.css";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  details: string;
  tech: string[];
  client: string;
  year: string;
}

interface ProjectCardProps {
  project: Project;
  categories: { id: string; label: string }[];
  onSelectProject: (project: Project) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  categories,
  onSelectProject,
}) => {
  const { ref, hasBeenVisible } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  const categoryLabel = categories.find(
    (cat) => cat.id === project.category
  )?.label;

  return (
    <article
      ref={ref}
      className={`project-card ${hasBeenVisible ? "visible" : ""}`}
      onClick={() => onSelectProject(project)}
    >
      <div className="project-card__image">
        <div className="project-meta">
          <span className="project-category">{categoryLabel}</span>
          <span className="project-year">{project.year}</span>
        </div>
        <div className="project-icon" aria-hidden="true">
          {project.image}
        </div>
      </div>

      <div className="project-card__content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-tech">
          {project.tech.slice(0, 3).map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="tech-more">+{project.tech.length - 3}</span>
          )}
        </div>

        <div className="project-card__footer">
          <button
            type="button"
            className="project-card__link"
            aria-label={`Ver detalles del proyecto ${project.title}`}
          >
            Ver proyecto
            <span className="project-card__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  );
};

const Projects: React.FC = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const { ref: headerRef, hasBeenVisible: headerVisible } =
    useIntersectionObserver({
      threshold: 0.3,
      triggerOnce: true,
    });

  const { ref: filtersRef, hasBeenVisible: filtersVisible } =
    useIntersectionObserver({
      threshold: 0.3,
      triggerOnce: true,
    });

  const categories = [
    { id: "all", label: "Todos" },
    { id: "web", label: "Desarrollo Web" },
    { id: "mobile", label: "Apps Móviles" },
    { id: "ecommerce", label: "E-commerce" },
    { id: "software", label: "Software" },
  ];

  const projects: Project[] = [
    {
      id: "1",
      title: "Tienda online",
      category: "ecommerce",
      description:
        "Construí una tienda online con catálogo, carrito y un flujo de compra claro.",
      image: "🛍️",
      details:
        "Construí una tienda online con carrito de compras, pagos, inventario y un panel administrativo. El proyecto me permitió practicar la integración de servicios externos y el diseño de flujos de compra.",
      tech: ["React & Next.js", "Node.js API", "MongoDB", "Stripe Payments"],
      client: "Proyecto personal",
      year: "2024",
    },
    {
      id: "2",
      title: "App de hábitos",
      category: "mobile",
      description:
        "Diseñé una experiencia de seguimiento de hábitos y actividad física con recomendaciones personalizadas.",
      image: "📱",
      details:
        "Desarrollé una experiencia móvil para registrar actividad, nutrición y hábitos. También exploré recomendaciones personalizadas, integración con dispositivos y elementos de gamificación.",
      tech: [
        "React Native",
        "Firebase",
        "Machine Learning",
        "HealthKit/Google Fit",
      ],
      client: "Proyecto personal",
      year: "2024",
    },
    {
      id: "3",
      title: "Portal de equipo",
      category: "web",
      description:
        "Desarrollé un portal para organizar información, comunicación interna y tareas de un equipo.",
      image: "🏢",
      details:
        "Diseñé un portal para centralizar recursos humanos, comunicación, eventos y documentos. Incluye un dashboard para consultar información de forma sencilla.",
      tech: ["Vue.js Frontend", "Laravel API", "MySQL Database", "AWS Hosting"],
      client: "Proyecto personal",
      year: "2023",
    },
    {
      id: "4",
      title: "Panel de inventario",
      category: "software",
      description:
        "Modelé una herramienta para visualizar inventario, operaciones y métricas de un negocio.",
      image: "📈",
      details:
        "Construí un sistema para practicar la gestión de inventarios, facturación, clientes y reportes. El dashboard resume la información operativa para facilitar la toma de decisiones.",
      tech: [
        "Angular Frontend",
        "Python Django",
        "PostgreSQL",
        "Docker & Redis",
      ],
      client: "Proyecto personal",
      year: "2023",
    },
    {
      id: "5",
      title: "Plataforma educativa",
      category: "web",
      description:
        "Construí una plataforma educativa con contenido, seguimiento de progreso y evaluaciones.",
      image: "🎓",
      details:
        "Desarrollé una plataforma de aprendizaje con video, evaluaciones, progreso y certificaciones. También exploré cómo acompañar la experiencia web con una app móvil.",
      tech: [
        "React & TypeScript",
        "Video Streaming",
        "WebRTC",
        "Certificaciones SSL",
      ],
      client: "Proyecto personal",
      year: "2024",
    },
    {
      id: "6",
      title: "App de entregas",
      category: "mobile",
      description:
        "Aplicación de delivery con tracking en tiempo real y pagos integrados",
      image: "🚚",
      details:
        "Exploré una app de entregas con geolocalización, seguimiento, calificaciones, chat y distintos métodos de pago.",
      tech: [
        "Flutter Cross-platform",
        "Google Maps API",
        "Real-time Updates",
        "Payment Gateway",
      ],
      client: "Proyecto personal",
      year: "2023",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section id="proyectos" className="projects section section-gray">
      <div className="container">
        <div
          ref={headerRef}
          className={`projects__header text-center ${
            headerVisible ? "visible" : ""
          }`}
        >
          <h2 className="projects__title">
            Mis <span className="text-orange">Proyectos</span>
          </h2>
          <p className="projects__subtitle">
            Una selección de proyectos y ejercicios con los que muestro cómo
            pienso, construyo interfaces y resuelvo problemas con tecnología.
          </p>
        </div>

        {/* Filter Buttons */}
        <div
          ref={filtersRef}
          className={`projects__filters ${filtersVisible ? "visible" : ""}`}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`filter-btn ${
                activeFilter === category.id ? "filter-btn--active" : ""
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects__grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              categories={categories}
              onSelectProject={setSelectedProject}
            />
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <div
            className="project-modal"
            onClick={() => setSelectedProject(null)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
              >
                ×
              </button>

              <div className="modal-header">
                <div className="modal-icon">{selectedProject.image}</div>
                <div className="modal-info">
                  <h3 className="modal-title">{selectedProject.title}</h3>
                  <div className="modal-meta">
                    <span className="modal-client">
                      Contexto: {selectedProject.client}
                    </span>
                    <span className="modal-year">
                      Año: {selectedProject.year}
                    </span>
                  </div>
                </div>
              </div>

              <div className="modal-body">
                <p className="modal-description">{selectedProject.details}</p>

                <div className="modal-tech">
                  <h4>Tecnologías que utilicé:</h4>
                  <div className="tech-list">
                    {selectedProject.tech.map((tech, index) => (
                      <span key={index} className="tech-item">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/contacto")}
                >
                  Ver cómo trabajo
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setSelectedProject(null)}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CTA Section */}
        <div className="projects__cta text-center">
          <h3 className="cta__title">¿Quieres conocer más de mi trabajo?</h3>
          <p className="cta__text">
            Puedo contarte las decisiones técnicas y los aprendizajes detrás de
            cada proyecto.
          </p>
          <button
            className="btn btn-primary cta-btn"
            onClick={() => navigate("/contacto")}
          >
            Hablemos
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
