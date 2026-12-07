import React from "react";
import "./Footer.css";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="contact" className="footer">
      <div className="footer__main">
        <div className="container">
          <div className="footer__content">
            <div className="footer__section">
              <div className="footer__logo">
                <div className="logo">
                  <div className="logo__icon">☕</div>
                  <span className="logo__text">Joel Lozano</span>
                </div>
              </div>
              <p className="footer__description">
                Soy desarrollador y comparto aquí los proyectos, habilidades y
                aprendizajes que forman parte de mi camino profesional.
              </p>
              <div className="footer__social">
                <a
                  href="mailto:joel.lozano@coffeebeans.com.mx"
                  className="social-link"
                  aria-label="Escribirme por email"
                >
                  <span className="social-icon">✉️</span>
                </a>
                <a
                  href="#habilidades"
                  className="social-link"
                  aria-label="Ver mis habilidades"
                >
                  <span className="social-icon">💻</span>
                </a>
              </div>
            </div>

            <div className="footer__section">
              <h3 className="footer__title">Explorar</h3>
              <ul className="footer__links">
                <li>
                  <button
                    onClick={() => scrollToSection("home")}
                    className="footer__link"
                  >
                    Inicio
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("habilidades")}
                    className="footer__link"
                  >
                    Habilidades
                  </button>
                </li>
                {/* Mis proyectos ocultos temporalmente. */}
                {/* Mis notas técnicas ocultas temporalmente. */}
              </ul>
            </div>

            <div className="footer__section">
              <h3 className="footer__title">En lo que trabajo</h3>
              <ul className="footer__links">
                <li>
                  <button
                    onClick={() => scrollToSection("habilidades")}
                    className="footer__link"
                  >
                    Interfaces web
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("habilidades")}
                    className="footer__link"
                  >
                    TypeScript y React
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("habilidades")}
                    className="footer__link"
                  >
                    APIs y backend
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("habilidades")}
                    className="footer__link"
                  >
                    Automatización e IA
                  </button>
                </li>
              </ul>
            </div>

            <div className="footer__section">
              <h3 className="footer__title">Hablemos</h3>
              <div className="footer__contact">
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div className="contact-text">
                    <p>Trabajo de forma remota</p>
                    <p>desde México</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <div className="contact-text">
                    <p>joel.lozano@coffeebeans.com.mx</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕒</span>
                  <div className="contact-text">
                    <p>Disponible para conversar</p>
                    <p>sobre nuevas oportunidades</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <div className="footer__bottom-content">
            <div className="footer__copyright">
              <p>&copy; {currentYear} Joel Lozano. Hecho con React.</p>
            </div>

            <div className="footer__legal">
              <span className="legal-link">Portafolio personal</span>
            </div>

            <div className="footer__badges">
              <div className="badge">
                <span className="badge-text">⚡ Aprendizaje continuo</span>
              </div>
              <div className="badge">
                <span className="badge-text">🚀 Tecnología con propósito</span>
              </div>
              <div className="badge">
                <span className="badge-text">🛠️ Código mantenible</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        className="back-to-top"
        onClick={() => scrollToSection("home")}
        aria-label="Volver al inicio"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;
