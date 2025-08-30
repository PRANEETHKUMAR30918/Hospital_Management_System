import { useState } from "react";
import "./home.css";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    role: "patient",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match ❌");
      return;
    }

    setError("");

    const userData = {
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      password: formData.password,
      role: formData.role,
    };

    console.log("User Registered:", userData);

    // 🔗 Backend integration later:
    // fetch("/api/register", { method: "POST", ... })
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2 className="page-title">Create Your Account</h2>
        <p className="page-subtext">
          Join us today and access your healthcare dashboard.
        </p>

        {error && <p className="error-text">{error}</p>}

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <div className="form-row">
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <select name="role" value={formData.role} onChange={handleChange}>
            <option value="patient">Patient</option>
            <option value="doctor">Doctor</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit" className="btn btn-blue">
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
