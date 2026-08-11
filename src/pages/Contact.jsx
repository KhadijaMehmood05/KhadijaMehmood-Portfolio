
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setSuccess(false);
  }

  function validateForm() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Please enter your name.";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!form.message.trim()) {
      newErrors.message = "Please enter a message.";
    } else if (form.message.trim().length < 10) {
      newErrors.message = "Message must contain at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateForm();

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        message: "",
      });
    }
  }

  return (
    <section className="page-section">
      <div className="page-container contact-page">
        <div className="contact-intro">
          <p className="section-label">CONTACT</p>

          <h1>
            Have an idea?
            <em> Let's talk.</em>
          </h1>

          <p>
            Whether you have a project idea, collaboration opportunity,
            or simply want to connect, feel free to send me a message.
            I'd be happy to hear from you.
          </p>

          <div className="contact-details">
            <div>
              <span>Email</span>
              <strong>khadijamehmood05@gmail.com</strong>
            </div>

            <div>
              <span>Location</span>
              <strong>Pakistan</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="name">Your Name</label>

            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              autoComplete="name"
            />

            {errors.name && <small>{errors.name}</small>}
          </div>

          <div className="input-group">
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              autoComplete="email"
            />

            {errors.email && <small>{errors.email}</small>}
          </div>

          <div className="input-group">
            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              rows="6"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or idea..."
            />

            {errors.message && <small>{errors.message}</small>}
          </div>

          <button type="submit" className="primary-btn">
            Send Message <span>↗</span>
          </button>

          {success && (
            <p className="success-message" role="status">
              Thanks for reaching out! Your message has been submitted
              successfully.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contact;

