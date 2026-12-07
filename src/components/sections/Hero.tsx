import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero__background">
        <div className="hero__particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className={`particle particle--${(i % 3) + 1}`}></div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__title fade-in-up">
              Soy Joel Lozano,
              <span className="hero__title--highlight">
                {" "}desarrollador de productos digitales
              </span>
             
            </h1>

            <p className="hero__description fade-in-up">
              Diseño y desarrollo interfaces web, aplicaciones y herramientas
              digitales. Me gusta convertir ideas en productos claros,
              funcionales y fáciles de mantener.
            </p>

            <div className="hero__stats fade-in-up">
              <div className="stat">
                <div className="stat__number">∞</div>
              <div className="stat__label">Aprendizaje continuo</div>
              </div>
            </div>

            <div className="hero__actions fade-in-up">
              <button
                onClick={() => scrollToSection("habilidades")}
                className="btn btn-primary hero__btn"
              >
                Ver mis habilidades
              </button>
              {/* Portfolio desactivado temporalmente. Descomentar para reactivarlo.
              <button
                onClick={() => scrollToSection("proyectos")}
                className="btn btn-secondary hero__btn"
              >
                Ver Portfolio
              </button>
              */}
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__image-container fade-in-right">
              <div className="coffee-cup">
                <div className="cup">
                  <div className="cup__handle"></div>
                  <div className="cup__body"></div>
                  <div className="steam">
                    <div className="steam__line steam__line--1"></div>
                    <div className="steam__line steam__line--2"></div>
                    <div className="steam__line steam__line--3"></div>
                  </div>
                </div>
                <div className="coffee-beans">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className={`bean bean--${i + 1}`}></div>
                  ))}
                </div>
              </div>

              <div className="floating-elements">
                <div className="floating-element floating-element--1">
                  <span className="element-text">Código claro</span>
                </div>
                <div className="floating-element floating-element--2">
                  <span className="element-text">Stack actual</span>
                </div>
                <div className="floating-element floating-element--3">
                  <span className="element-text">Siempre aprendiendo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="scroll-arrow">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
