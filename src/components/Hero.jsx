export default function Hero() {
  const stats = [
    { value: '123', label: 'Projects Completed' },
    { value: '78%', label: 'Client Satisfaction' },
    { value: '20', label: 'Team Members' },
  ];

  return (
    <section id="home" className="py-5 hero-gradient">
      <div className="container py-lg-4">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6 text-center text-lg-start">
            <span className="badge bg-indigo-subtle text-indigo rounded-pill px-3 py-2 mb-3">
              Digital Transformation Agency
            </span>
            <h1 className="display-4 fw-bold mb-3">Transform Your Digital Presence</h1>
            <p className="lead text-light-muted mb-4">
              We create innovative digital solutions that drive growth and elevate your brand. From web development to digital marketing, we're your partners in digital transformation.
            </p>
            <div className="d-flex flex-wrap justify-content-center justify-content-lg-start gap-3 mb-5">
              <a href="#contact" className="btn btn-indigo btn-lg rounded-pill px-4">Get Started</a>
              <a href="#portfolio" className="btn btn-outline-light btn-lg rounded-pill px-4">Our Work</a>
            </div>

            <div className="row g-3 pt-3 border-top border-secondary border-opacity-25 text-center text-lg-start">
              {stats.map((stat, idx) => (
                <div className="col-4" key={idx}>
                  <h3 className="fw-bold text-indigo mb-0">{stat.value}</h3>
                  <small className="text-light-muted">{stat.label}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-6 text-center">
            <img
              src="/images/hero_ai.avif"
              alt="Digital AI Network Illustration"
              className="img-fluid rounded-4 shadow-lg border border-secondary border-opacity-25"
            />
          </div>
        </div>
      </div>
    </section>
  );
}