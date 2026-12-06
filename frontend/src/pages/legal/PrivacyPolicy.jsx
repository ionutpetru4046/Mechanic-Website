import { Link } from 'react-router-dom';
import './LegalPages.css';

function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <div className="legal-page__container">
        <header className="legal-page__header">
          <p className="legal-page__eyebrow">Legal information</p>
          <h1>Privacy Policy</h1>
          <p className="legal-page__intro">
            This Privacy Policy explains how Expert Automotive collects, uses
            and protects personal data when you visit our website, create an
            account, contact us or book a service.
          </p>
          <p className="legal-page__updated">Last updated: 6 December 2026</p>
        </header>

        <div className="legal-page__content">
          <section className="legal-section">
            <h2>1. Who we are</h2>
            <p>
              The website is operated under the name Expert Automotive. The data
              controller is:
            </p>
            <div className="legal-detail">
              <p>
                <strong>Legal name:</strong> [LEGAL BUSINESS NAME]
              </p>
              <p>
                <strong>Address:</strong> 59B Dorset Street Lower, Phibsborough,
                Dublin 1, D01 C5R3, Ireland
              </p>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:contact@expertautomotive.com">
                  contact@expertautomotive.com
                </a>
              </p>
              <p>
                <strong>Phone:</strong> 087 711 3822
              </p>
            </div>
            <p>
              The legal business name and controller details should be confirmed
              before this policy is published.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Personal data we collect</h2>
            <p>Depending on how you use the website, we may collect:</p>
            <ul>
              <li>
                <strong>Account information:</strong> your name, email address
                and password. Passwords are hashed before they are stored; we do
                not store them as plain text.
              </li>
              <li>
                <strong>Booking information:</strong> the service you request,
                preferred date and time, notes you provide, booking status and
                the account associated with the booking.
              </li>
              <li>
                <strong>Contact information:</strong> your name, email address
                and the message you submit through our contact form.
              </li>
              <li>
                <strong>Technical information:</strong> information processed by
                the website, browser or hosting infrastructure when you access
                the service. The exact logs and retention periods depend on the
                infrastructure providers used.
              </li>
            </ul>
            <p>
              Please do not include unnecessary sensitive or confidential
              information in booking notes or contact messages.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. How we use your information</h2>
            <p>We use personal data for purposes including:</p>
            <ul>
              <li>Creating and managing customer accounts.</li>
              <li>Authenticating users and protecting account access.</li>
              <li>Receiving, managing and updating service bookings.</li>
              <li>
                Responding to enquiries submitted through the contact form.
              </li>
              <li>Operating, maintaining and securing the website.</li>
              <li>Meeting applicable legal obligations.</li>
            </ul>
            <p>
              We do not describe these activities as marketing purposes. If we
              introduce marketing communications, this policy will need to be
              updated and any required consent obtained.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Legal bases for processing</h2>
            <p>
              Under the GDPR, we must have a lawful basis for processing
              personal data. Depending on the circumstances, this may include:
            </p>
            <ul>
              <li>
                <strong>Contract or pre-contractual steps:</strong> where
                processing is necessary to create an account, handle a booking
                or respond to a service request.
              </li>
              <li>
                <strong>Legitimate interests:</strong> where necessary to
                operate, maintain and protect the website and business, provided
                those interests do not override your rights.
              </li>
              <li>
                <strong>Legal obligation:</strong> where processing is required
                by applicable law.
              </li>
              <li>
                <strong>Consent:</strong> where consent is required, including
                for certain non-essential cookies or similar technologies.
              </li>
            </ul>
            <p>
              The applicable legal basis depends on the specific processing
              activity and should be confirmed by the business operator.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Account security and authentication</h2>
            <p>
              When you register or sign in, the website uses an authentication
              token (JWT) to maintain your authenticated session. This token is
              stored in your browser&apos;s local storage under the key{' '}
              <code>token</code> and is sent to the API in an Authorization
              header when required.
            </p>
            <p>
              Authentication tokens are generated with a seven-day expiry. You
              can remove the locally stored token by logging out. If a token is
              invalid or expires, you may need to sign in again.
            </p>
            <p>
              Passwords are hashed using bcrypt before being saved. No method of
              internet transmission or electronic storage can be guaranteed to
              be completely secure.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Bookings and contact messages</h2>
            <p>
              Bookings are associated with the account used to submit them.
              Customers can access and manage their own bookings through the
              website. Authorised administrators can access booking information
              to manage service requests.
            </p>
            <p>
              Contact form submissions include your name, email address and
              message. The current website implementation writes these
              submissions to backend application logs rather than saving them in
              the booking database. Access to and retention of those logs depend
              on the hosting and logging configuration.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Sharing and third-party services</h2>
            <p>
              Personal data may be processed by service providers that support
              the operation of the website, such as database, hosting or
              infrastructure providers. The specific providers and their roles
              must be confirmed by the website operator.
            </p>
            <p>
              The Contact page embeds Google Maps to display our location. When
              the map is loaded, your browser connects to Google. Google may
              process technical information, such as your IP address and browser
              data, under its own privacy terms.
            </p>
            <p>
              For more information, please review{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noreferrer"
              >
                Google&apos;s Privacy Policy
              </a>
              .
            </p>
            <p>
              We do not sell personal data. Any additional sharing or
              international data transfers must be assessed and disclosed where
              applicable.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Data retention</h2>
            <p>
              Personal data should only be retained for as long as necessary for
              the purposes for which it was collected, including any applicable
              legal, accounting or dispute-resolution requirements.
            </p>
            <p>
              Specific retention periods for customer accounts, bookings,
              contact messages and technical logs have not been confirmed in
              this policy. The business operator should define and document
              those periods before publication.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Your data protection rights</h2>
            <p>
              Subject to the conditions and exceptions under applicable data
              protection law, you may have the right to:
            </p>
            <ul>
              <li>Request access to your personal data.</li>
              <li>Request correction of inaccurate or incomplete data.</li>
              <li>Request erasure of your personal data.</li>
              <li>Request restriction of processing.</li>
              <li>Object to certain types of processing.</li>
              <li>Request data portability where applicable.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>
            <p>
              To exercise a right, contact us at{' '}
              <a href="mailto:contact@expertautomotive.com">
                contact@expertautomotive.com
              </a>
              .
            </p>
            <p>
              You also have the right to lodge a complaint with the Irish Data
              Protection Commission (DPC). Its website is{' '}
              <a
                href="https://www.dataprotection.ie/"
                target="_blank"
                rel="noreferrer"
              >
                www.dataprotection.ie
              </a>
              .
            </p>
          </section>

          <section className="legal-section">
            <h2>10. Children&apos;s privacy</h2>
            <p>
              This website is intended for people seeking automotive services.
              It is not designed to collect personal data specifically from
              children.
            </p>
          </section>

          <section className="legal-section">
            <h2>11. Changes to this policy</h2>
            <p>
              We may update this Privacy Policy when our services,
              data-processing activities or legal requirements change. The
              latest version will be published on this page with its updated
              date.
            </p>
          </section>

          <section className="legal-section">
            <h2>12. Contact us</h2>
            <p>
              If you have questions about this Privacy Policy or how personal
              data is handled, contact:
            </p>
            <p>
              <strong>Expert Automotive</strong>
              <br />
              59B Dorset Street Lower, Phibsborough, Dublin 1, D01 C5R3, Ireland
              <br />
              <a href="mailto:contact@expertautomotive.com">
                contact@expertautomotive.com
              </a>
              <br />
              <a href="tel:+353877113822">087 711 3822</a>
            </p>
          </section>
        </div>

        <nav className="legal-page__related" aria-label="Other legal pages">
          <Link to="/terms-of-service">Terms of Service</Link>
          <Link to="/cookie-policy">Cookie Policy</Link>
        </nav>
      </div>
    </main>
  );
}

export default PrivacyPolicy;
