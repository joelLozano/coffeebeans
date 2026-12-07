import React from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
// import Projects from "../components/sections/Projects";
// import Blog from "../components/sections/Blog";
import { PAGES } from "../seo/site";
import { usePageMeta } from "../seo/usePageMeta";
// Las secciones visibles del portafolio se muestran en la página principal.

const HomePage: React.FC = () => {
  usePageMeta(PAGES.home);

  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Services />
        {/* Mis proyectos ocultos temporalmente. Descomentar para reactivarlos. */}
        {/* <Projects /> */}
        {/* Mis notas técnicas ocultas temporalmente. Descomentar para reactivarlas. */}
        {/* <Blog /> */}
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
