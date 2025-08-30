import "./home.css"; // reuse same styling

export default function Services() {
  return (
    <div className="page-container">
      <h2 className="page-title">Our Healthcare Services</h2>
      <p className="page-text">
        We provide a wide range of healthcare services to make your experience
        smooth and reliable.
      </p>

      <div className="features-grid">
        <div className="feature-card">
          <h3>🏥 General Consultation</h3>
          <p>Schedule appointments with experienced doctors anytime.</p>
        </div>
        <div className="feature-card">
          <h3>💊 Online Prescriptions</h3>
          <p>Get e-prescriptions from doctors after consultations.</p>
        </div>
        <div className="feature-card">
          <h3>🧪 Lab Test Bookings</h3>
          <p>Book diagnostic tests and receive reports online.</p>
        </div>
        <div className="feature-card">
          <h3>📱 24/7 Support</h3>
          <p>Our support team is available round the clock.</p>
        </div>
      </div>
    </div>
  );
}
