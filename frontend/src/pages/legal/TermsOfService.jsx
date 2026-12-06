import { Link } from 'react-router-dom';
import './LegalPages.css';

function TermsOfService() {
  return (
    <main className="legal-page">
      <div className="legal-page__container">
        <header className="legal-page__header">
          <p className="legal-page__eyebrow">Legal information</p>
          <h1>Terms of Service</h1>
          <p className="legal-page__intro">
            Please read these Terms of Service before using the Expert
            Automotive website, creating an account or requesting a service
            booking.
          </p>
          <p className="legal-page__updated">Last updated: 6 December 2026</p>
        </header>

        <div className="legal-page__content">
          <section className="legal-section">
            <h2>1. About these terms</h2>
            <p>
              These Terms govern your use of the Expert Automotive website and
              its online features, including customer accounts, service bookings
              and contact forms.
            </p>
            <p>
              The website is operated under the name Expert Automotive. The
              legal business name and full operator details must be confirmed
              before these Terms are published.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Using the website</h2>
            <p>When using this website, you agree to:</p>
            <ul>
              <li>Provide accurate and up-to-date information.</li>
              <li>Use the website only for lawful purposes.</li>
              <li>Keep your account login details secure.</li>
              <li>
                Not attempt to gain unauthorised access to the website, its
                systems or another customer&apos;s account.
              </li>
              <li>
                Not interfere with the operation, security or availability of
                the website.
              </li>
              <li>
                Not submit false, misleading, abusive or unlawful content.
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>3. Customer accounts</h2>
            <p>
              Some features, including service bookings and booking management,
              require you to create an account and sign in.
            </p>
            <p>
              You are responsible for keeping your login credentials
              confidential and for activity carried out through your account.
              Please contact us if you believe your account has been accessed
              without your permission.
            </p>
            <p>
              We may restrict access to an account where reasonably necessary to
              protect the website, customers or our business, or where there is
              suspected misuse.
            </p>
          </section>

          <section className="legal-section">
            <h2>4. Service bookings</h2>
            <p>
              The website allows registered customers to submit a request for an
              automotive service by selecting a service, date and time and,
              optionally, providing additional notes.
            </p>
            <p>
              Submitting a booking request does not, by itself, guarantee that
              the requested appointment is available or confirmed. A booking may
              initially have a pending status and may later be confirmed,
              completed or cancelled.
            </p>
            <p>
              Customers should check their account for booking updates and
              contact us if they need clarification about an appointment.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Changes and cancellations</h2>
            <p>
              Customers can use the website&apos;s available booking features to
              update or delete their own bookings, subject to the functionality
              available at the time.
            </p>
            <p>
              If you need to make an urgent change or cancellation, please
              contact Expert Automotive directly. Any cancellation charges,
              notice periods or other appointment conditions must be agreed
              separately where applicable.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Services and pricing</h2>
            <p>
              Information about services on this website is provided for general
              guidance. The exact work required may depend on the vehicle&apos;s
              condition and the results of an inspection.
            </p>
            <p>
              Any estimate, quotation, parts cost, labour charge or additional
              work should be discussed and agreed with Expert Automotive before
              the relevant work is carried out.
            </p>
            <p>
              These website Terms do not establish prices, deposits, payment
              deadlines, warranties or service guarantees that have not been
              separately communicated and agreed.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Payments</h2>
            <p>
              The current website booking functionality submits service
              requests. These Terms do not represent that online payment
              processing is available through the website.
            </p>
            <p>
              Payment arrangements for automotive work should be confirmed
              directly with Expert Automotive before work begins.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Website availability</h2>
            <p>
              We aim to keep the website available and functioning properly, but
              we do not guarantee uninterrupted or error-free access.
              Maintenance, updates, technical problems or circumstances outside
              our control may affect availability.
            </p>
          </section>

          <section className="legal-section">
            <h2>9. Intellectual property</h2>
            <p>
              Unless otherwise stated, website content, branding, graphics,
              text, layout and other materials are owned by or used with
              permission by the relevant rights holders.
            </p>
            <p>
              You may view and use the website for personal, non-commercial
              purposes. You must not reproduce, distribute, modify or
              commercially exploit website materials without the appropriate
              permission.
            </p>
          </section>

          <section className="legal-section">
            <h2>10. Third-party services and links</h2>
            <p>
              The website may contain links to or integrations with third-party
              services, including Google Maps. Those services are provided under
              their own terms and privacy policies.
            </p>
            <p>
              We are not responsible for the content, availability or privacy
              practices of external websites and services.
            </p>
          </section>

          <section className="legal-section">
            <h2>11. Limitation of liability</h2>
            <p>
              Nothing in these Terms excludes or limits liability where doing so
              would be unlawful, including liability that cannot be excluded
              under applicable Irish or European Union law.
            </p>
            <p>
              To the extent permitted by law, we are not responsible for losses
              arising solely from temporary website unavailability, technical
              interruptions or misuse of the website by users or third parties.
            </p>
            <p>
              These website Terms do not replace any separate agreement
              governing automotive repair work or limit statutory consumer
              rights.
            </p>
          </section>

          <section className="legal-section">
            <h2>12. Privacy and personal data</h2>
            <p>
              Your use of the website may involve the processing of personal
              data. Please read our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link> for information
              about what data we collect, how we use it and your data protection
              rights.
            </p>
          </section>

          <section className="legal-section">
            <h2>13. Changes to these Terms</h2>
            <p>
              We may update these Terms when our website, services or legal
              requirements change. The latest version will be published on this
              page with its updated date.
            </p>
            <p>
              Changes will not remove rights that you have under applicable
              consumer protection law.
            </p>
          </section>

          <section className="legal-section">
            <h2>14. Governing law</h2>
            <p>
              These Terms are governed by the laws of Ireland, subject to any
              mandatory consumer protection rights and rules that apply to you.
            </p>
            <p>
              Any dispute will be handled by the courts with jurisdiction under
              applicable law.
            </p>
          </section>

          <section className="legal-section">
            <h2>15. Contact</h2>
            <p>If you have questions about these Terms, please contact:</p>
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
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/cookie-policy">Cookie Policy</Link>
        </nav>
      </div>
    </main>
  );
}

export default TermsOfService;
