import "./home.css"; // reuse same styling

export default function About() {
  return (
    <div className="page-container">
      <h2 className="page-title">About Us</h2>
      <p className="page-text">
        Our Healthcare Appointment System connects patients, doctors, and
        administrators seamlessly. We simplify healthcare by making
        appointments, consultations, and management efficient and accessible.
      </p>

      <div className="features-grid">
        <div className="feature-card">
          <h3>🌍 Our Mission</h3>
          <p>To make healthcare accessible and convenient for everyone.</p>
        </div>
        <div className="feature-card">
          <h3>💡 Our Vision</h3>
          <p>Empowering patients and doctors with smart digital tools.</p>
        </div>
        <div className="feature-card">
          <h3>🤝 Our Values</h3>
          <p>Trust, transparency, and commitment to better healthcare.</p>
        </div>
      </div>
    </div>
  );
}
