function Navbar() {
  return (
    <nav className="navbar">
      <div className="container d-flex justify-content-between align-items-center">
        
        <div className="d-flex align-items-center gap-2">
          <img className="logo" src="/images/logo.png" alt="Emma3TC Logo" />
          <h2 className="brand m-0">Emma3TC</h2>
        </div>

        <ul className="nav-links m-0">
          <li><a href="#home">Inicio</a></li>
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#projects">Proyectos</a></li>
        </ul>

        <div>
          <a href="#contact" className="btn btn-primary">
            Contacto
          </a>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;