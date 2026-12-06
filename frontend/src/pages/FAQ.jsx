import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FAQSection from '../components/FAQSection';
import './FAQ.css';

function FAQ() {
  return (
    <main className="faq-page">
      <section className="faq-hero">
        <div className="faq-container">
          <span className="faq-eyebrow">HELP & SUPPORT</span>
          <h1>Frequently Asked Questions</h1>
          <p>
            Find answers to common questions about our services, bookings and
            looking after your vehicle.
          </p>
        </div>
      </section>

      <FAQSection />

      <section className="faq-cta">
        <div className="faq-container faq-cta__inner">
          <div>
            <span className="faq-eyebrow">WE ARE HERE TO HELP</span>
            <h2>Still have questions?</h2>
            <p>
              Get in touch with our team and we will be happy to help.
            </p>
          </div>

          <div className="faq-cta__actions">
            <Link to="/contact" className="faq-button faq-button--primary">
              Contact Us <ArrowRight size={17} />
            </Link>
            <Link to="/book-now" className="faq-button faq-button--secondary">
              Schedule Service
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default FAQ;
