import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import API from '../api/api';
import './Contact.css';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({
    success: '',
    error: '',
    loading: false,
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ success: '', error: '', loading: true });

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        success: '',
        error: 'Please fill in every field.',
        loading: false,
      });
      return;
    }

    try {
      const response = await API.post('/contact', {
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
      });

      setStatus({ success: response.data.message, error: '', loading: false });
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus({
        success: '',
        error:
          err.response?.data?.message ||
          err.message ||
          'Failed to send your message.',
        loading: false,
      });
      console.error('Contact submit error:', err);
    }
  };

  return (
    <section className="contact section">
      <div className="section-inner contact-page">
        <p className="section-eyebrow">Get in touch</p>
        <h2 className="section-title contact-heading">Contact us</h2>
        <p className="section-subtitle">
          Visit us in Phibsborough or reach out — we are happy to help.
        </p>

        <div className="contact-info">
          <a
            href="mailto:contact@expertautomotive.com"
            className="contact-card"
          >
            <Mail className="contact-icon" aria-hidden />
            <div>
              <p className="contact-label">Email</p>
              <p className="contact-text">contact@expertautomotive.com</p>
            </div>
          </a>
          <a href="tel:+353877113822" className="contact-card">
            <Phone className="contact-icon" aria-hidden />
            <div>
              <p className="contact-label">Phone</p>
              <p className="contact-text">087 711 3822</p>
            </div>
          </a>
          <div className="contact-card contact-card--static">
            <MapPin className="contact-icon" aria-hidden />
            <div>
              <p className="contact-label">Address</p>
              <p className="contact-text">
                59B Dorset Street Lower, Phibsborough, Dublin 1, D01 C5R3
              </p>
            </div>
          </div>
        </div>

        <div className="contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3 className="contact-form-title">Send us a message</h3>
            {status.error && (
              <div className="contact-alert contact-alert--error" role="alert">
                {status.error}
              </div>
            )}

            {status.success && (
              <div
                className="contact-alert contact-alert--success"
                role="status"
              >
                {status.success}
              </div>
            )}

            <label className="contact-field">
              Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="contact-input"
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>

            <label className="contact-field">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="contact-input"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />
            </label>

            <label className="contact-field">
              Message
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="contact-textarea"
                placeholder="How can we help you today?"
                rows="6"
                required
              />
            </label>

            <button
              type="submit"
              className="contact-submit"
              disabled={status.loading}
            >
              {status.loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        <div className="map-container">
          <iframe
            title="Expert Automotive location"
            src="https://www.google.com/maps?q=59B+Dorset+Street+Lower,+Phibsborough,+Dublin+1,+D01+C5R3,+Ireland&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default Contact;
