import './Contact.css';
import { useState } from 'react';

export default function Contact() {
  const [feedback, setFeedback] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFeedback({ ...feedback, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your feedback!');
    setFeedback({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact">
      <h2>Contact Us</h2>

      <div className="contact-card">
        <span>📞</span>
        <div>
          <h4>Phone</h4>
          <p>+91 9876543210</p>
        </div>
      </div>

      <div className="contact-card">
        <span>📧</span>
        <div>
          <h4>Email</h4>
          <p>support@yummyfood.com</p>
        </div>
      </div>

      <div className="contact-card">
        <span>📍</span>
        <div>
          <h4>Address</h4>
          <p>123, Food Street, Tasty Town, India</p>
        </div>
      </div>

      <h3>Send Us Your Feedback</h3>
      <form className="feedback-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={feedback.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={feedback.email}
          onChange={handleChange}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="4"
          value={feedback.message}
          onChange={handleChange}
          required
        />
        <button type="submit">Send Message</button>
      </form>

      <div className="contact-quote">
        🍽️ “Where every bite feels like home – welcome to YummyFood!”
      </div>
    </div>
  );
}
