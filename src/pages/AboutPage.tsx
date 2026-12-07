import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { teamMembers } from "../data/teamData";
import "./AboutPage.css";

const AboutPage: React.FC = () => {
  const member = teamMembers[0];

  return (
    <div className="about-page">
      <Header />

      <main className="about-main">
        <section className="about-hero">
          <div className="container">
            <h1 className="about-hero__title">Sobre mí</h1>
            <p className="about-hero__subtitle">
              Soy Joel, desarrollador enfocado en crear soluciones digitales
              claras, útiles y mantenibles. En este espacio comparto mi
              experiencia, mis habilidades y la forma en que sigo aprendiendo.
            </p>
          </div>
        </section>

        <section className="cv-detail" id="cv-detail">
          <div className="container">
            <div className="cv-layout">
              <aside className="cv-sidebar">
                <div className="profile-card">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="profile-card__image"
                  />
                  <h2 className="profile-card__name">{member.name}</h2>
                  <p className="profile-card__role">{member.role}</p>
                  <p className="profile-card__bio">{member.bio}</p>

                  <div className="profile-card__contact">
                    <a
                      href={`mailto:${member.contact.email}`}
                      className="contact-link"
                    >
                      📧 Email
                    </a>
                    {member.contact.linkedin && (
                      <a
                        href={member.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                      >
                        💼 LinkedIn
                      </a>
                    )}
                    {member.contact.github && (
                      <a
                        href={member.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-link"
                      >
                        💻 GitHub
                      </a>
                    )}
                  </div>
                </div>
              </aside>

              <div className="cv-content">
                <div className="cv-section">
                  <h3 className="cv-section__title">Habilidades técnicas</h3>
                  <div className="skills-grid">
                    {member.skills.map((skill) => (
                      <span key={skill} className="skill-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section__title">
                    Experiencia y aprendizaje
                  </h3>
                  <div className="experience-list">
                    {member.experience.map((exp) => (
                      <div key={`${exp.position}-${exp.period}`} className="experience-item">
                        <div className="experience-item__header">
                          <h4 className="experience-item__position">
                            {exp.position}
                          </h4>
                          <span className="experience-item__period">
                            {exp.period}
                          </span>
                        </div>
                        <p className="experience-item__company">
                          {exp.company}
                        </p>
                        <p className="experience-item__description">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cv-section">
                  <h3 className="cv-section__title">Formación</h3>
                  <div className="education-list">
                    {member.education.map((edu) => (
                      <div
                        key={`${edu.degree}-${edu.year}`}
                        className="education-item"
                      >
                        <h4 className="education-item__degree">
                          {edu.degree}
                        </h4>
                        <p className="education-item__institution">
                          {edu.institution}
                        </p>
                        <span className="education-item__year">
                          {edu.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-cta">
          <div className="container">
            <div className="about-cta__content">
              <h2 className="about-cta__title">
                ¿Hablamos de una oportunidad?
              </h2>
              <p className="about-cta__text">
                Estoy abierto a nuevas oportunidades y colaboraciones. Si crees
                que mi perfil puede encajar en tu equipo, me gustaría conocerte
                y conversar.
              </p>
              <Link to="/contacto" className="btn btn-primary btn-large">
                Conversemos
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
