// src/components/AboutModal.jsx
export default function AboutModal() {
  return (
    <div className="modal fade" id="companyModal" tabindex="-1" aria-labelledby="companyModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-card-dark text-white border-secondary">
          <div className="modal-header border-secondary">
            <h5 className="modal-title fw-bold" id="companyModalLabel">Why Choose Clarity?</h5>
            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body text-light-muted">
            We partner closely with every client from initial wireframing and user research to production deployment, ensuring high accessibility, clean code, and strong ROI.
          </div>
          <div className="modal-footer border-secondary">
            <button type="button" className="btn btn-indigo btn-sm rounded-pill px-4" data-bs-dismiss="modal">Got It</button>
          </div>
        </div>
      </div>
    </div>
  );
}