import { Link, useParams } from 'react-router-dom';
import { FiArrowRight, FiCheck, FiPhone } from 'react-icons/fi';
import services from '../data/services';
import './ServiceDetails.css';

function ServiceDetails() {
  const { slug } = useParams();
  const service = services[slug];

  if (!service) {
    return (
      <main className="service-details service-details--not-found">
        <div className="service-details__container">
          <span className="section-eyebrow">Our Services</span>
          <h1>Service not found</h1>
          <p>The service you are looking for is unavailable.</p>
          <Link to="/services" className="btn btn-primary">
            Explore Our Services
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="service-details">
      <section className="service-details__hero">
        <div className="service-details__hero-image">
          <img src={service.image} alt={service.imageAlt} />
        </div>

        <div className="service-details__hero-overlay" />

        <div className="service-details__container service-details__hero-content">
          <span className="section-eyebrow">{service.eyebrow}</span>

          <h1>{service.heading}</h1>

          <p>{service.description}</p>

          <Link
            to="/book-now"
            state={{ selectedService: service.bookingService }}
            className="btn btn-primary"
          >
            Book This Service
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="service-details__intro">
        <div className="service-details__container service-details__intro-grid">
          <div>
            <span className="section-eyebrow">Expert Automotive</span>
            <h2>{service.title}</h2>
          </div>

          <p>{service.introduction}</p>
        </div>
      </section>

      <section className="service-details__problems">
        <div className="service-details__container">
          <div className="service-details__section-heading">
            <span className="section-eyebrow">Know the Warning Signs</span>
            <h2>When Does Your Car Need Attention?</h2>
            <p>
              Recognising early warning signs can help prevent further damage
              and keep your vehicle safe.
            </p>
          </div>

          <div className="service-details__problem-grid">
            {service.problems.map((problem) => (
              <article
                className="service-details__problem-card"
                key={problem.title}
              >
                <span className="service-details__problem-icon">
                  <FiCheck aria-hidden="true" />
                </span>

                <h3>{problem.title}</h3>
                <p>{problem.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-details__benefits">
        <div className="service-details__container service-details__benefits-grid">
          <div>
            <span className="section-eyebrow">Our Approach</span>
            <h2>Professional Care for Your Vehicle</h2>
            <p>
              We focus on identifying the issue and recommending the appropriate
              work for your vehicle.
            </p>
          </div>

          <ul>
            {service.benefits.map((benefit) => (
              <li key={benefit}>
                <FiCheck aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="service-details__faq">
        <div className="service-details__container">
          <div className="service-details__section-heading">
            <span className="section-eyebrow">Common Questions</span>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="service-details__faq-list">
            {service.faqs.map((faq) => (
              <article className="service-details__faq-item" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-details__cta">
        <div className="service-details__container service-details__cta-content">
          <div>
            <span className="section-eyebrow">Ready to Get Started?</span>
            <h2>Book Your {service.title} Appointment</h2>
            <p>
              Get in touch with Expert Automotive to arrange your appointment.
            </p>
          </div>

          <div className="service-details__cta-actions">
            <Link
              to="/book-now"
              state={{ selectedService: service.bookingService }}
              className="btn btn-primary"
            >
              Book an Appointment
              <FiArrowRight aria-hidden="true" />
            </Link>

            <Link to="/contact" className="service-details__contact-link">
              <FiPhone aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ServiceDetails;
