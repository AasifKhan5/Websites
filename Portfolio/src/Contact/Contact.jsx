import React, { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  User,
  Send,
  MessageSquare,
  Briefcase,
} from "lucide-react";

import "./Contact.css";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        "https://formspree.io/f/xnpvgnpp",
        {
          method: "POST",
          body: data,
          headers: {
            Accept: "application/json",
          },
        }
      );

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-title">
        <h1>Get in <span>Touch</span></h1>
        <p>Let's connect and build something amazing together.</p>
      </div>

      <div className="contact-container">

        {/* Left Side */}
        <div className="contact-info">

          <h2>Contact Information</h2>

          <h3>Aasif Khan</h3>

          <p className="contact-role">
            Full Stack Developer | AI/ML Engineer
          </p>

          <p className="contact-description">
            I'm a passionate Full Stack Developer and AI/ML
            enthusiast. I'm open to internships, job opportunities,
            freelance projects, and collaborations. Feel free to
            reach out!
          </p>

          <div className="contact-details">

            <div className="contact-detail">
              <div className="contact-icon">
                <User size={21} />
              </div>
              <div>
                <small>Name</small>
                <p>Aasif Khan</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Briefcase size={21} />
              </div>
              <div>
                <small>Role</small>
                <p>Full Stack Developer | AI/ML Engineer</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin size={21} />
              </div>
              <div>
                <small>Location</small>
                <p>Bengaluru, India</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail size={21} />
              </div>
              <div>
                <small>Email</small>
                <a href="mailto:your-email@example.com">
                  your-email@example.com
                </a>
              </div>
            </div>

          </div>

          <h3 className="social-heading">Connect With Me</h3>

          <div className="contact-socials">

            <a
              href="https://github.com/AasifKhan5"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_LINKEDIN"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>

            <a
              href="mailto:your-email@example.com"
              aria-label="Email"
            >
              <Mail size={22} />
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="contact-form-card">

          <div className="form-heading">
            <MessageSquare size={26} />
            <h2>Send a Message</h2>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Enter message subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                required
              />
            </div>

            <button
              className="send-btn"
              type="submit"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={19} />
            </button>

            {status === "success" && (
              <p className="form-success" role="status">
                Message sent successfully!
              </p>
            )}

            {status === "error" && (
              <p className="form-error" role="alert">
                Something went wrong. Please try again.
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;