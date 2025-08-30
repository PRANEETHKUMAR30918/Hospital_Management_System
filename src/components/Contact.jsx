import "./home.css";

export default function Contact() {
  return (
    <div className="page-container">
      <h2 className="page-title">Contact Us</h2>
      <p className="page-text">
        Have questions or need support? Reach out to us anytime.
      </p>

      <div className="contact-info">
        <p><strong>Email:</strong> support@healthcare.com</p>
        <p><strong>Phone:</strong> +91 98765 43210</p>
        <p><strong>Address:</strong> 123 Healthcare Street, Hyderabad, India</p>
      </div>

      <form className="contact-form">
        <label>Name:</label>
        <input type="text" placeholder="Enter your name" required />

        <label>Email:</label>
        <input type="email" placeholder="Enter your email" required />

        <label>Message:</label>
        <textarea placeholder="Type your message" required></textarea>

        <button type="submit" className="btn btn-blue">Send Message</button>
      </form>
    </div>
  );
}
