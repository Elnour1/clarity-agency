// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="py-5 border-top border-secondary border-opacity-25">
      <div className="container">
        <div className="row g-4 mb-4">
          <div className="col-12 col-md-6 col-lg-4">
            <h4 className="fw-bold mb-3">Clarity</h4>
            <p className="text-light-muted small">
              Empowering brands with modern web engineering, human-centered UI/UX design, and measurable digital growth strategies.
            </p>
          </div>
          <div className="col-6 col-md-3 col-lg-4">
            <h6 className="fw-bold mb-3">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><a href="#home" className="text-decoration-none text-light-muted">Home</a></li>
              <li><a href="#about" className="text-decoration-none text-light-muted">About Us</a></li>
              <li><a href="#services" className="text-decoration-none text-light-muted">Services</a></li>
              <li><a href="#portfolio" className="text-decoration-none text-light-muted">Portfolio</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-3 col-lg-4">
            <h6 className="fw-bold mb-3">Follow Us</h6>
            <div className="d-flex gap-3 fs-5">
              <a href="#" className="text-light-muted" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-light-muted" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="text-light-muted" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-light-muted" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
            </div>
          </div>
        </div>
        <div className="text-center pt-3 border-top border-secondary border-opacity-25">
          <p className="text-light-muted small mb-0">&copy; 2026 NourElhoda Elsayed. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}