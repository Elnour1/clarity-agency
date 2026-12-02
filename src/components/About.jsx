export default function About() {
  return (
    <section id="about" className="py-5 bg-section-alt">
      <div className="container py-4">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6">
            <img
              src="/images/about.avif"
              alt="Clarity Agency Team Collaboration"
              className="img-fluid rounded-4 shadow"
            />
          </div>
          <div className="col-12 col-lg-6">
            <span className="text-indigo fw-semibold text-uppercase small">Discover Our Story</span>
            <h2 className="fw-bold mt-2 mb-3">Innovative Solutions for a Digital-First World</h2>
            <p className="text-light-muted mb-3">
              Founded with a vision to bridge the gap between creativity and technology, Clarity helps startups and enterprises build scalable digital products.
            </p>
            <p className="text-light-muted mb-4">
              Our multidisciplinary team combines user-centered design, clean engineering, and data-driven marketing to deliver measurable results.
            </p>
            <ul className="list-unstyled d-flex flex-column gap-2 mb-4">
              <li><i className="bi bi-check-circle-fill text-indigo me-2"></i> Agile & transparent development workflow</li>
              <li><i className="bi bi-check-circle-fill text-indigo me-2"></i> Tailored UI/UX experiences focused on conversion</li>
              <li><i className="bi bi-check-circle-fill text-indigo me-2"></i> Dedicated post-launch support and optimization</li>
            </ul>
            <button
              type="button"
              className="btn btn-outline-light rounded-pill px-4"
              data-bs-toggle="modal"
              data-bs-target="#companyModal"
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}