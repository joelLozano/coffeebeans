import React from "react";
import { useNavigate } from "react-router-dom";
import { useIntersectionObserver } from "../../hooks/useIntersectionObserver";
import "./Services.css";

interface Service {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

interface ServiceCardProps {
  service: Service;
  index: number;
  onMoreInfo: (serviceTitle: string) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  onMoreInfo,
}) => {
  const { ref, hasBeenVisible } = useIntersectionObserver({
    threshold: 0.2,
    triggerOnce: true,
  });

  const number = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={ref}
      className={`service-card ${hasBeenVisible ? "visible" : ""}`}
    >
      <div className="service-card__top">
        <div className="service-card__icon" aria-hidden="true">
          {service.icon}
        </div>
        <span className="service-card__number" aria-hidden="true">
          {number}
        </span>
      </div>

      <h3 className="service-card__title">{service.title}</h3>
      <p className="service-card__description">{service.description}</p>

      <ul className="service-card__features">
        {service.features.map((feature) => (
          <li key={feature} className="feature-item">
            <span className="feature-check" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="10" height="10">
                <path
                  d="M3 8.5l3 3 7-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <div className="service-card__footer">
        <button
          type="button"
          className="service-card__link"
          onClick={() => onMoreInfo(service.title)}
          aria-label={`Conocer mi experiencia en ${service.title}`}
        >
          Ver cómo lo aplico
          <span className="service-card__arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </article>
  );
};

const Services: React.FC = () => {
  const navigate = useNavigate();

  // Navega a la página de contacto prellenando el servicio de interés
  // mediante un query param que ContactPage lee al montar.
  const handleMoreInfo = (serviceTitle: string) => {
    navigate(`/contacto?servicio=${encodeURIComponent(serviceTitle)}`);
  };

  const { ref: headerRef, hasBeenVisible: headerVisible } =
    useIntersectionObserver({
      threshold: 0.3,
      triggerOnce: true,
    });
  const services: Service[] = [
    {
      icon: "💻",
      title: "Interfaces Web",
      description:
        "Construyo interfaces web accesibles, responsivas y enfocadas en una buena experiencia de usuario.",
      features: [
        "React & Next.js",
        "Diseño Responsivo",
        "Optimización SEO",
        "Performance Premium",
      ],
    },
    {
      icon: "📱",
      title: "Aplicaciones y prototipos",
      description:
        "Exploro ideas de producto y creo experiencias móviles y multiplataforma cuando el problema lo necesita.",
      features: ["React Native", "Flutter", "Diseño Nativo", "Integración API"],
    },
    {
      icon: "⚙️",
      title: "Frontend con TypeScript",
      description:
        "Organizo aplicaciones con componentes reutilizables, tipado claro y una arquitectura que pueda crecer.",
      features: [
        "Análisis de Requerimientos",
        "Arquitectura Escalable",
        "Testing Automatizado",
        "Documentación Completa",
      ],
    },
    {
      icon: "🔌",
      title: "APIs y backend",
      description:
        "Conecto interfaces con APIs y servicios backend cuidando la validación, los estados y la seguridad.",
      features: [
        "Desarrollo a Medida",
        "Integración con APIs",
        "Compatibilidad y Actualizaciones",
        "Optimización y Seguridad",
      ],
    },
    {
      icon: "🤖",
      title: "Automatización e IA",
      description:
        "Investigo cómo integrar automatizaciones y herramientas de IA para resolver tareas repetitivas con criterio.",
      features: [
        "Agentes Conversacionales",
        "Automatización de Flujos",
        "Integración con APIs",
        "Monitoreo y Optimización",
      ],
    },
  ];

  return (
    <section id="habilidades" className="services section">
      <div className="container">
        <div
          ref={headerRef}
          className={`services__header text-center ${
            headerVisible ? "visible" : ""
          }`}
        >
          <h2 className="services__title">
            Lo que <span className="text-orange">sé hacer</span>
          </h2>
          <p className="services__subtitle">
            Estas son las áreas en las que estoy construyendo experiencia y en
            las que puedo aportar desde el primer día: desarrollo web,
            interfaces, APIs y automatización.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              index={index}
              onMoreInfo={handleMoreInfo}
            />
          ))}
        </div>

        <div className="services__cta text-center">
          <h3 className="cta__title">¿Quieres conocer mi forma de trabajar?</h3>
          <p className="cta__text">
            Escríbeme para conversar sobre una oportunidad, un proyecto o una
            colaboración en la que pueda aportar.
          </p>
          <button
            className="btn btn-primary cta-btn"
            onClick={() => navigate("/contacto")}
          >
            Hablemos
          </button>
        </div>
      </div>

      {/* Background Elements */}
      <div className="services__bg">
        <div className="bg-element bg-element--1"></div>
        <div className="bg-element bg-element--2"></div>
        <div className="bg-element bg-element--3"></div>
      </div>
    </section>
  );
};

export default Services;
