function Projects() {
  const githubUrl = "https://github.com/Emma3TC-main/";

  return (
    <section id="projects" className="container">
      <h2>Mis proyectos</h2>
      <a
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-outline-dark btn-sm github-btn"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          fill="currentColor"
          viewBox="0 0 16 16"
          style={{ marginRight: "8px" }}
        >
          <path
            d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38
    0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
    -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87
    2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95
    0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12
    0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 2-.27c.68 0 1.36.09
    2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08
    2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65
    3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2
    0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
          />
        </svg>
        Ver todo en GitHub
      </a>

      <div className="grid">
        <div className="card">
          <h3>Plataforma E-commerce de Inmuebles</h3>
          <img
            className="project-img"
            src="/images/irentapro.png"
            alt="Proyecto e-commerce de alquiler de inmuebles"
            width={400}
          />

          <img
            className="project-img"
            src="/images/irentapro2.png"
            alt="Proyecto e-commerce de alquiler de inmuebles"
            width={400}
          />

          <img
            className="project-img"
            src="/images/irentapro3.png"
            alt="Proyecto e-commerce de alquiler de inmuebles"
            width={400}
          />

          <p>
            Plataforma web para alquiler de inmuebles con seguimiento de
            trámites. Desarrollada con Java Spring Boot, MongoDB y PostgreSQL,
            desplegada en AWS. Implementa arquitectura DDD y Hexagonal,
            autenticación con tokens y pagos con PayPal.
          </p>
        </div>

        <div className="card">
          <h3>
            Sistema web para una Tienda de componentes de computación - iESJ
          </h3>
          <img
            className="project-img"
            src="/images/tienda iesj.png"
            alt="Proyecto web iESJ"
            width={400}
          />
          <img
            className="project-img"
            src="/images/tienda 2 iesj.png"
            alt="Proyecto web iESJ"
            width={400}
          />

          <p>
            Plataforma web para comprar de componentes de computación para la
            parte administrativa y de clientes. Desarrollada con Java Spring
            Boot, React y MySQL, desplegada en servidor propio. Implementa
            arquitectura monolítica, autenticación con tokens y pagos con PayPal
            y Stripe.
          </p>
        </div>

        <div className="card">
          <h3>Sistema de Autoatención Inteligente</h3>
          <img
            className="project-img"
            src="/images/integrador1.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <img
            className="project-img"
            src="/images/integrador2.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <img
            className="project-img"
            src="/images/integrador3.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <img
            className="project-img"
            src="/images/integrador4.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <p>
            Sistema desarrollado en Java FX y MySQL para automatizar procesos de
            venta en establecimientos de comida. Incluye integración de APIs,
            control de transacciones en tiempo real y diseño UX/UI centrado en
            el usuario.
          </p>
        </div>

        <div className="card">
          <h3>Análisis de Datos Epidemiológicos (Big Data)</h3>
          <img
            className="project-img"
            src="/images/samsung1.png"
            alt="Proyecto de análisis de datos con machine learning"
            width={400}
          />
          <img
            className="project-img"
            src="/images/samsung2.png"
            alt="Proyecto de análisis de datos con machine learning"
            width={400}
          />
          <img
            className="project-img"
            src="/images/samsung3.png"
            alt="Proyecto de análisis de datos con machine learning"
            width={400}
          />

          <img
            className="project-img"
            src="/images/samsung4.png"
            alt="Proyecto de análisis de datos con machine learning"
            width={400}
          />

          <p>
            Análisis de dataset de 1.5 millones de registros médicos utilizando
            Python, Pandas y Spark. Desarrollo de modelos de Machine Learning
            con 85% de precisión y visualización de resultados en Power BI para
            toma de decisiones.
          </p>
        </div>

        <div className="card">
          <h3>Landing Page de Cursos Virtuales</h3>
          <img
            className="project-img"
            src="/images/naje1.png"
            alt="Landing page de cursos virtuales"
            width={400}
          />
          <img
            className="project-img"
            src="/images/naje2.png"
            alt="Landing page de cursos virtuales"
            width={400}
          />

          <img
            className="project-img"
            src="/images/naje3.png"
            alt="Landing page de cursos virtuales"
            width={400}
          />

          <img
            className="project-img"
            src="/images/naje4.png"
            alt="Landing page de cursos virtuales"
            width={400}
          />

          <img
            className="project-img"
            src="/images/naje5.png"
            alt="Landing page de cursos virtuales"
            width={400}
          />
          <p>
            Desarrollo de una landing page para una empresa ficticia de
            educación online, utilizando React para el frontend y Node.js para
            el backend. Incluye diseño responsive, consumo de APIs, formularios
            de registro y enfoque en experiencia de usuario (UX/UI).
          </p>
        </div>

        <div className="card">
          <h3>Sistema de Votación Web</h3>
          <img
            className="project-img"
            src="/images/votacion1.png"
            alt="Sistema de votación web"
            width={400}
          />

          <img
            className="project-img"
            src="/images/votacion2.png"
            alt="Sistema de votación web"
            width={400}
          />
          <img
            className="project-img"
            src="/images/votacion3.png"
            alt="Sistema de votación web"
            width={400}
          />
          <p>
            Sistema de votación online desarrollado con React y Node.js,
            permitiendo registro de usuarios y emisión de votos en tiempo real.
            Desplegado utilizando Docker para la contenerización, GitHub para
            control de versiones y Google Cloud para la infraestructura,
            asegurando escalabilidad y disponibilidad.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
