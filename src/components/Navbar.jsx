export default function Navbar() {
  return (
    <header className="sticky-top">
      <nav id="mainNavbar" className="navbar navbar-expand-lg navbar-dark bg-dark-navy border-bottom border-secondary border-opacity-25 py-3">
        <div className="container">
          <a className="navbar-brand fw-bold fs-4 text-white" href="#home">Clarity</a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarContent"
            aria-controls="navbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-2">
              <li className="nav-item"><a className="nav-link active" href="#home">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#services">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#portfolio">Portfolio</a></li>
              <li className="nav-item"><a className="nav-link" href="#team">Team</a></li>
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Dropdown
                </a>
                <ul className="dropdown-menu dropdown-menu-dark">
                  <li><a className="dropdown-item" href="#services">Web Development</a></li>
                  <li><a className="dropdown-item" href="#services">UI/UX Design</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#contact">Free Consultation</a></li>
                </ul>
              </li>
              <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
            </ul>
            <div className="d-flex">
              <a href="#contact" className="btn btn-indigo rounded-pill px-4 btn-sm py-2">Get Started</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}