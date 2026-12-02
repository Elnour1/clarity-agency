const teamData = [
  { name: 'Adam Carter', role: 'Chief Executive Officer', img: '/images/team1.avif', socials: ['bi-linkedin', 'bi-twitter-x'] },
  { name: 'Sarah Jenkins', role: 'Lead UI/UX Designer', img: '/images/team2.avif', socials: ['bi-linkedin', 'bi-dribbble'] },
  { name: 'Michael Ross', role: 'Senior Full-Stack Developer', img: '/images/team3.avif', socials: ['bi-github', 'bi-linkedin'] },
  { name: 'Layla Hassan', role: 'Digital Marketing Strategist', img: '/images/team4.avif', socials: ['bi-linkedin', 'bi-instagram'] },
];

export default function Team() {
  return (
    <section id="team" className="py-5">
      <div className="container py-4">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '650px' }}>
          <span className="text-indigo fw-semibold text-uppercase small">Our Experts</span>
          <h2 className="fw-bold mt-2">Meet the Clarity Team</h2>
          <p className="text-light-muted">Passionate designers, developers, and strategists dedicated to your success.</p>
        </div>

        <div className="row g-4">
          {teamData.map((member, index) => (
            <div className="col-12 col-md-6 col-lg-3" key={index}>
              <div className="card h-100 bg-card-dark text-white border-secondary border-opacity-25 text-center overflow-hidden">
                <img src={member.img} className="card-img-top team-img" alt={member.name} />
                <div className="card-body">
                  <h5 className="card-title fw-bold mb-1">{member.name}</h5>
                  <p className="text-indigo small mb-3">{member.role}</p>
                  <div className="d-flex justify-content-center gap-3">
                    {member.socials.map((icon, i) => (
                      <a href="#" className="text-light-muted" key={i}>
                        <i className={`bi ${icon}`}></i>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}