function Hero() {
  return (
    <section id="home" className="hero container hero-layout">
      <div className="hero-content">
        <p className="hero-subtitle">👋 Hola, soy</p>

        <h1 className="hero-title">
          Emmanuel <span className="text-primary">Misael</span>
        </h1>

        <h2 className="hero-role">Ingeniero de Software en formación</h2>

        <p className="hero-description">
          Desarrollo soluciones tecnológicas combinando software, datos y
          arquitectura. Experiencia en desarrollo web, análisis de datos y
          diseño de sistemas escalables. Formo parte del décimo superior y he
          sido participante del Samsung Innovation Campus.
        </p>

        <div className="hero-tags">
          <span>🚀 Desarrollo Web</span>
          <span>📊 Data Analytics</span>
          <span>🧠 Big Data</span>
          <span>🔐 Ciberseguridad</span>
          <span>🏗️ Arquitectura de Software</span>
        </div>

        <div className="hero-buttons mt-3">
          <a href="#contact" className="btn btn-primary me-2">
            Contactar
          </a>
          <a href="#projects" className="btn btn-outline-light">
            Ver proyectos
          </a>
        </div>
      </div>

      <div className="hero-image">
        <a
          href="https://www.linkedin.com/in/emtc-software/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/images/profile.jpg"
            alt="Foto de Emmanuel"
            className="profile-img"
          />
        </a>
      </div>
    </section>
  );
}

export default Hero;
