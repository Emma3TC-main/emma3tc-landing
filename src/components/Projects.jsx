function Projects() {
  return (
    <section className="container">
      <h2>Mis proyectos</h2>

      <div className="grid">
        <div className="card">
          <h3>Plataforma E-commerce de Inmuebles</h3>
          <img
            src="/images/irentapro.png"
            alt="Proyecto e-commerce de alquiler de inmuebles"
            width={400}
          />

          <img
            src="/images/irentapro2.png"
            alt="Proyecto e-commerce de alquiler de inmuebles"
            width={400}
          />

          <img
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
            src="/images/tienda iesj.png"
            alt="Proyecto web iESJ"
            width={400}
          />
          <img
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
            src="/images/integrador1.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <img
            src="/images/integrador2.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <img
            src="/images/integrador3.png"
            alt="Sistema de autoatención para restaurantes"
            width={400}
          />
          <img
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
            src="/images/bigdata-ml.png"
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
            src="/images/landing-cursos.png"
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
            src="/images/votacion1.png"
            alt="Sistema de votación web"
            width={400}
          />
          <img
            src="/images/votacion2.png"
            alt="Sistema de votación web"
            width={400}
          />
          <img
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
