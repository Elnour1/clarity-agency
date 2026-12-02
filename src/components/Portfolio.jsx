import { useState } from 'react';

const projectsData = [
  { id: 1, category: 'web', badge: 'Web App', title: 'Nova FinTech Platform', desc: 'Real-time financial analytics portal and customer dashboard.', img: '/images/Projects1.avif' },
  { id: 2, category: 'ui', badge: 'UI/UX Design', title: 'Lumina Storefront App', desc: 'Modern mobile shopping experience with streamlined checkout.', img: '/images/Projects2.avif' },
  { id: 3, category: 'marketing', badge: 'Marketing', title: 'Pulse Growth Campaign', desc: 'Multi-channel digital launch increasing conversions by 140%.', img: '/images/Projects3.avif' },
  { id: 4, category: 'web', badge: 'Web Development', title: 'TaskFlow SaaS Portal', desc: 'High-converting product website with interactive demos.', img: '/images/Projects4.avif' },
  { id: 5, category: 'ui', badge: 'UI/UX Design', title: 'MediCare Clinic System', desc: 'Accessible patient appointment and record management UI.', img: '/images/Projects5.avif' },
  { id: 6, category: 'marketing', badge: 'SEO & Content', title: 'EduSpark Learning Hub', desc: 'Content architecture and technical SEO overhaul.', img: '/images/Projects6.avif' },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter((project) => project.category === activeFilter);

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'web', label: 'Web' },
    { key: 'ui', label: 'UI/UX' },
    { key: 'marketing', label: 'Marketing' },
  ];

  return (
    <section id="portfolio" className="py-5 bg-section-alt">
      <div className="container py-4">
        <div className="text-center mx-auto mb-4" style={{ maxWidth: '650px' }}>
          <span className="text-indigo fw-semibold text-uppercase small">Our Work</span>
          <h2 className="fw-bold mt-2">Featured Projects</h2>
          <p className="text-light-muted">Explore recent digital products crafted for our clients.</p>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
          {filters.map((btn) => (
            <button
              key={btn.key}
              onClick={() => setActiveFilter(btn.key)}
              className={`btn btn-sm rounded-pill px-4 ${
                activeFilter === btn.key ? 'btn-indigo' : 'btn-outline-light'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="row g-4">
          {filteredProjects.map((project) => (
            <div className="col-12 col-md-6 col-lg-4" key={project.id}>
              <div className="card h-100 bg-card-dark text-white border-secondary border-opacity-25 overflow-hidden">
                <img src={project.img} className="card-img-top" alt={project.title} />
                <div className="card-body">
                  <span className="badge bg-indigo-subtle text-indigo mb-2">{project.badge}</span>
                  <h5 className="card-title fw-bold">{project.title}</h5>
                  <p className="card-text text-light-muted small">{project.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}