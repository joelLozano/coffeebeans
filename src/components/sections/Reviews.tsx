import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Reviews.css";

interface Review {
  id: string;
  name: string;
  position: string;
  company: string;
  rating: number;
  text: string;
  image: string;
  date: string;
  verified: boolean;
}

const Reviews: React.FC = () => {
  const navigate = useNavigate();
  const [currentReview, setCurrentReview] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const reviews: Review[] = [
    {
      id: "1",
      name: "Claridad",
      position: "Mi primer criterio",
      company: "Antes de escribir código",
      rating: 5,
      text: "Primero intento entender el problema, el contexto y a quién afecta. Esa claridad me ayuda a elegir una solución simple en lugar de añadir complejidad sin necesidad.",
      image: "🔎",
      date: "2026-01-01",
      verified: true,
    },
    {
      id: "2",
      name: "Iteración",
      position: "Mi forma de construir",
      company: "Durante el desarrollo",
      rating: 5,
      text: "Prefiero avanzar en ciclos pequeños, revisar lo que construí y ajustar pronto. Así puedo aprender rápido y mantener el trabajo visible para las personas con las que colaboro.",
      image: "🔁",
      date: "2026-01-01",
      verified: true,
    },
    {
      id: "3",
      name: "Comunicación",
      position: "Mi forma de colaborar",
      company: "Con cada equipo",
      rating: 5,
      text: "Explico mis decisiones, hago preguntas y pido retroalimentación. Para mí, una buena solución también debe ser entendible para quienes tendrán que mantenerla.",
      image: "💬",
      date: "2026-01-01",
      verified: true,
    },
  ];

  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(() => {
        setCurrentReview((prev) => (prev + 1) % reviews.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay, reviews.length]);

  const renderStars = (rating: number) =>
    [...Array(5)].map((_, index) => (
      <span
        key={index}
        className={`star ${index < rating ? "star--filled" : ""}`}
      >
        ★
      </span>
    ));

  const goToReview = (index: number) => {
    setCurrentReview(index);
    setIsAutoPlay(false);
    setTimeout(() => setIsAutoPlay(true), 10000);
  };

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section id="forma-de-trabajo" className="reviews section section-dark">
      <div className="container">
        <div className="reviews__header text-center">
          <h2 className="reviews__title fade-in-up">
            Cómo me gusta <span className="text-orange">trabajar</span>
          </h2>
          <p className="reviews__subtitle fade-in-up">
            Estos son los principios que intento aplicar cuando aprendo,
            construyo una solución o colaboro con un equipo.
          </p>
        </div>

        <div className="reviews__container">
          <div className="review-showcase">
            <button
              className="review-nav review-nav--prev"
              onClick={prevReview}
              aria-label="Principio anterior"
            >
              ‹
            </button>

            <div className="review-main">
              <div className="review-card review-card--main">
                <div className="review-header">
                  <div className="review-avatar">
                    <span className="avatar-icon">
                      {reviews[currentReview].image}
                    </span>
                    <div className="verified-badge" title="Principio personal">
                      ✓
                    </div>
                  </div>

                  <div className="review-author">
                    <h4 className="author-name">
                      {reviews[currentReview].name}
                    </h4>
                    <p className="author-position">
                      {reviews[currentReview].position}
                    </p>
                    <p className="author-company">
                      {reviews[currentReview].company}
                    </p>
                  </div>
                </div>

                <div className="review-rating">
                  {renderStars(reviews[currentReview].rating)}
                  <span className="rating-text">Lo practico</span>
                </div>

                <blockquote className="review-text">
                  “{reviews[currentReview].text}”
                </blockquote>

                <div className="review-date">Desde el inicio de mi camino</div>
              </div>
            </div>

            <button
              className="review-nav review-nav--next"
              onClick={nextReview}
              aria-label="Siguiente principio"
            >
              ›
            </button>
          </div>

          <div className="review-indicators">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`indicator ${
                  index === currentReview ? "indicator--active" : ""
                }`}
                onClick={() => goToReview(index)}
                aria-label={`Ver principio ${index + 1}`}
              />
            ))}
          </div>

          <div className="review-thumbnails">
            {reviews.map((review, index) => (
              <div
                key={review.id}
                className={`thumbnail ${
                  index === currentReview ? "thumbnail--active" : ""
                }`}
                onClick={() => goToReview(index)}
              >
                <div className="thumbnail-avatar">
                  <span className="thumbnail-icon">{review.image}</span>
                </div>
                <div className="thumbnail-info">
                  <div className="thumbnail-name">{review.name}</div>
                  <div className="thumbnail-company">{review.company}</div>
                  <div className="thumbnail-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reviews__stats">
          <div className="stat-item">
            <div className="stat-number">100%</div>
            <div className="stat-label">Compromiso con aprender</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1</div>
            <div className="stat-label">Portafolio en evolución</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">∞</div>
            <div className="stat-label">Preguntas por resolver</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Curiosidad activa</div>
          </div>
        </div>

        <div className="reviews__cta text-center">
          <h3 className="cta__title">¿Quieres conocerme mejor?</h3>
          <p className="cta__text">
            Estoy abierto a conversar sobre mi experiencia, mis proyectos y la
            forma en que puedo aportar a tu equipo.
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

export default Reviews;
