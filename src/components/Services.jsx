const servicesData = [
  { icon: 'bi-code-slash', title: 'Web Development', desc: 'Responsive, fast, and secure websites built with modern web standards and clean architecture.' },
  { icon: 'bi-palette', title: 'UI/UX Design', desc: 'Intuitive interfaces and cohesive design systems crafted to delight users across all devices.' },
  { icon: 'bi-graph-up-arrow', title: 'SEO & Analytics', desc: 'Search engine optimization and performance tracking to maximize your organic visibility.' },
  { icon: 'bi-megaphone', title: 'Social Media Marketing', desc: 'Targeted campaigns and engaging storytelling that turn followers into loyal brand advocates.' },
  { icon: 'bi-phone', title: 'Mobile App Solutions', desc: 'Cross-platform mobile experiences engineered for smooth performance and high retention.' },
  { icon: 'bi-cloud-check', title: 'Cloud & Consulting', desc: 'Strategic technology roadmaps and cloud deployment to future-proof your operations.' },
];

export default function Services() {
  return (
    <section id="services" className="py-5">
      <div className="container py-4">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '650px' }}>
          <span className="text-indigo fw-semibold text-uppercase small">What We Offer</span>
          <h2 className="fw-bold mt-2">Our Core Digital Services</h2>
          <p className="text-light-muted">End-to-end digital capabilities tailored to accelerate your business growth.</p>
        </div>

        <div className="row g-4">
          {servicesData.map((service, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div className="card h-100 bg-card-dark text-white border-secondary border-opacity-25 p-3">
                <div className="card-body">
                  <div className="icon-box bg-indigo-subtle text-indigo rounded-3 d-inline-flex align-items-center justify-content-center mb-3">
                    <i className={`bi ${service.icon} fs-4`}></i>
                  </div>
                  <h5 className="card-title fw-bold">{service.title}</h5>
                  <p className="card-text text-light-muted">{service.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}