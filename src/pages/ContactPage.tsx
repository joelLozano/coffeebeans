import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { PAGES } from "../seo/site";
import { usePageMeta } from "../seo/usePageMeta";
import "./ContactPage.css";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
};

const serviceOptions = [
  "Interfaces Web",
  "Aplicaciones y prototipos",
  "Frontend con TypeScript",
  "APIs y backend",
  "Automatización e IA",
  "Otra oportunidad",
];

const ContactPage: React.FC = () => {
  usePageMeta(PAGES.contacto);
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("servicio");
  const selectedService = initialService && serviceOptions.includes(initialService)
    ? initialService
    : initialService
      ? "Otra oportunidad"
      : "";
  const [formData, setFormData] = useState<FormData>(() => ({
    ...initialFormData,
    service: selectedService,
  }));
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Escribe tu nombre.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Escribe tu correo electrónico.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Escribe un correo electrónico válido.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Cuéntame qué oportunidad tienes en mente.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    // La vista confirma la validación; el contacto directo está disponible por email.
    setSubmitted(true);
    setFormData(initialFormData);
  };

  return (
    <div className="contact-page">
      <Header />

      <main className="contact-main">
        <section className="contact-hero">
          <div className="container">
            <h1 className="contact-hero__title">
              Hablemos de una <span className="text-orange">oportunidad</span>
            </h1>
            <p className="contact-hero__subtitle">
              Si buscas a alguien que pueda aportar en desarrollo web, frontend
              o automatización, cuéntame sobre el puesto o la colaboración.
            </p>
          </div>
        </section>

        <section className="contact-content section">
          <div className="container">
            <div className="contact-layout">
              <aside className="contact-info">
                <h2 className="contact-info__title">Conversemos</h2>
                <p className="contact-info__text">
                  Me interesa conocer el reto, el equipo y la forma en que
                  puedo contribuir. También puedes escribirme directamente.
                </p>

                <ul className="contact-info__list">
                  <li className="contact-info__item">
                    <span className="contact-info__icon">📧</span>
                    <div>
                      <span className="contact-info__label">Email</span>
                      <a
                        href="mailto:joel.lozano@coffeebeans.com.mx"
                        className="contact-info__value"
                      >
                        joel.lozano@coffeebeans.com.mx
                      </a>
                    </div>
                  </li>
                  <li className="contact-info__item">
                    <span className="contact-info__icon">📱</span>
                    <div>
                      <span className="contact-info__label">Teléfono</span>
                      <a
                        href="tel:+525527498383"
                        className="contact-info__value"
                      >
                        +52 55 2749 8383
                      </a>
                    </div>
                  </li>
                  <li className="contact-info__item">
                    <span className="contact-info__icon">⏱️</span>
                    <div>
                      <span className="contact-info__label">Disponibilidad</span>
                      <span className="contact-info__value">
                        Abierto a nuevas conversaciones
                      </span>
                    </div>
                  </li>
                </ul>
              </aside>

              <div className="contact-form-wrapper">
                {submitted ? (
                  <div className="contact-success" role="status">
                    <span className="contact-success__icon">✓</span>
                    <h2 className="contact-success__title">
                      Gracias por tu interés
                    </h2>
                    <p className="contact-success__text">
                      Gracias por tu interés. Para asegurar que reciba tu
                      mensaje, escríbeme directamente a
                      joel.lozano@coffeebeans.com.mx.
                    </p>
                    <button
                      className="btn btn-secondary"
                      onClick={() => setSubmitted(false)}
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                ) : (
                  <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">
                          Nombre <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Tu nombre completo"
                          aria-invalid={!!errors.name}
                        />
                        {errors.name && (
                          <span className="form-error">{errors.name}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">
                          Email <span className="required">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="tu@email.com"
                          aria-invalid={!!errors.email}
                        />
                        {errors.email && (
                          <span className="form-error">{errors.email}</span>
                        )}
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone">Teléfono</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Opcional"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="company">Empresa o equipo</label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Opcional"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="service">Área de interés</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                      >
                        <option value="">Selecciona una opción</option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">
                        Mensaje <span className="required">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Cuéntame sobre la oportunidad y el reto..."
                        aria-invalid={!!errors.message}
                      />
                      {errors.message && (
                        <span className="form-error">{errors.message}</span>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary submit-btn"
                    >
                      Preparar mensaje
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactPage;
