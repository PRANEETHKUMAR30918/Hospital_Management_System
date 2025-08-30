import { Link } from "react-router-dom";
import "./home.css";

export default function Home() {
  return (
    <div className="home-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-logo">Healthcare System</div>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Register</Link></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <h1 className="hero-title">Welcome to Healthcare Appointment System</h1>
        <p className="hero-text">
          Book, reschedule, or cancel your doctor appointments anytime, anywhere.
          Our system helps patients, doctors, and admins stay connected and organized.
        </p>
        <div>
          <Link to="/login" className="btn btn-blue">Login</Link>
          <Link to="/register" className="btn btn-green">Register</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-grid">
        <div className="feature-card">
          <h3>👨‍⚕️ Easy Appointments</h3>
          <p>Patients can quickly book, reschedule, or cancel appointments online.</p>
        </div>
        <div className="feature-card">
          <h3>📅 Doctor Management</h3>
          <p>Doctors can manage schedules, accept/reject requests, and provide consultations.</p>
        </div>
        <div className="feature-card">
          <h3>🔑 Admin Control</h3>
          <p>Admins manage patients, doctors, and appointments for smooth operations.</p>
        </div>
      </section>
    </div>
  );
}
