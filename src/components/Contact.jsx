import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    agree: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '', agree: false });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="py-5 bg-section-alt">
      <div className="container py-4">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '650px' }}>
          <span className="text-indigo fw-semibold text-uppercase small">Get In Touch</span>
          <h2 className="fw-bold mt-2">Start Your Project With Us</h2>
          <p className="text-light-muted">Have an idea in mind? Reach out and let's build something extraordinary together.</p>
        </div>

        <div className="row g-4">
          <div className="col-12 col-lg-5">
            <div className="card h-100 bg-card-dark text-white border-secondary border-opacity-25 p-4">
              <h4 className="fw-bold mb-4">Contact Information</h4>
              <div className="d-flex align-items-start gap-3 mb-4">
                <i className="bi bi-geo-alt-fill text-indigo fs-4"></i>
                <div>
                  <h6 className="fw-bold mb-1">Our Location</h6>
                  <p className="text-light-muted mb-0">120 Innovation Drive, Tech District, Cairo</p>
                </div>
              </div>
              <div className="d-flex align-items-start gap-3 mb-4">
                <i className="bi bi-envelope-fill text-indigo fs-4"></i>
                <div>
                  <h6 className="fw-bold mb-1">Email Us</h6>
                  <p className="text-light-muted mb-0">hello@clarityagency.com</p>
                </div>
              </div>
              <div className="d-flex align-items-start gap-3">
                <i className="bi bi-telephone-fill text-indigo fs-4"></i>
                <div>
                  <h6 className="fw-bold mb-1">Call Us</h6>
                  <p className="text-light-muted mb-0">+20 100 555 0199</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="card bg-card-dark text-white border-secondary border-opacity-25 p-4">
              {submitted && (
                <div className="alert alert-success" role="alert">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <label htmlFor="userName" className="form-label">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control bg-dark text-white border-secondary"
                      id="userName"
                      required
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <label htmlFor="userEmail" className="form-label">Your Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control bg-dark text-white border-secondary"
                      id="userEmail"
                      required
                      placeholder="name@example.com"
                    />
                  </div>
                  <div className="col-12">
                    <label htmlFor="userSubject" className="form-label">Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-select bg-dark text-white border-secondary"
                      id="userSubject"
                      required
                    >
                      <option value="" disabled>Choose a service...</option>
                      <option value="web">Web Development</option>
                      <option value="uiux">UI/UX Design</option>
                      <option value="marketing">Digital Marketing</option>
                    </select>
                  </div>
                  <div className="col-12">
                    <label htmlFor="userMessage" className="form-label">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-control bg-dark text-white border-secondary"
                      id="userMessage"
                      rows="4"
                      required
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        name="agree"
                        checked={formData.agree}
                        onChange={handleChange}
                        id="agreeCheck"
                        required
                      />
                      <label className="form-check-label text-light-muted small" htmlFor="agreeCheck">
                        I agree to receive a response regarding my inquiry.
                      </label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-indigo rounded-pill px-5 py-2">
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}