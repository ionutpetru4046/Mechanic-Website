import { Link } from 'react-router-dom';
import './LegalPages.css';

function CookiePolicy() {
  return (
    <main className="legal-page">
      <div className="legal-page__container">
        <header className="legal-page__header">
          <p className="legal-page__eyebrow">Legal information</p>
          <h1>Cookie Policy</h1>
          <p className="legal-page__intro">
            This Cookie Policy explains how Expert Automotive uses cookies and
            similar technologies when you visit our website.
          </p>
          <p className="legal-page__updated">Last updated: 6 December 2026</p>
        </header>

        <div className="legal-page__content">
          <section className="legal-section">
            <h2>1. What are cookies?</h2>
            <p>
              Cookies are small text files that websites may store on your
              device when you visit them. They can help websites remember
              information about your visit, maintain sessions or support certain
              website features.
            </p>
            <p>
              Websites may also use similar technologies, including browser
              local storage and other methods of storing or accessing
              information on your device.
            </p>
          </section>

          <section className="legal-section">
            <h2>2. Technologies used by this website</h2>
            <p>
              The current website implementation uses browser local storage to
              support customer authentication.
            </p>
            <div className="legal-detail">
              <p>
                <strong>Technology:</strong> Browser local storage
              </p>
              <p>
                <strong>Key:</strong> <code>token</code>
              </p>
              <p>
                <strong>Purpose:</strong> Stores the authentication token used
                to keep a customer signed in and authenticate requests to the
                website API.
              </p>
              <p>
                <strong>Duration:</strong> The authentication token is generated
                with a seven-day expiry. It is also removed when the customer
                logs out or when the application clears an invalid session.
              </p>
            </div>
            <p>
              Local storage is not a cookie. However, storing or accessing
              information on a user&apos;s device may still be subject to
              applicable privacy and electronic communications rules.
            </p>
          </section>

          <section className="legal-section">
            <h2>3. Third-party content</h2>
            <p>
              The Contact page includes an embedded Google Maps map to show the
              location of Expert Automotive.
            </p>
            <p>
              When the map is loaded, your browser connects to Google. Google
              may use cookies or similar technologies and may process technical
              information in accordance with its own policies.
            </p>
            <p>For further information, please review:</p>
            <ul>
              <li>
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google&apos;s Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="https://policies.google.com/technologies/cookies"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google&apos;s information about cookies
                </a>
              </li>
            </ul>
          </section>

          <section className="legal-section">
            <h2>4. Analytics and advertising</h2>
            <p>
              The current website code reviewed for this policy does not contain
              an implementation of Google Analytics, advertising pixels or
              similar analytics and advertising tracking scripts.
            </p>
            <p>
              If these technologies are introduced in the future, this policy
              must be updated and any required consent obtained before they are
              used.
            </p>
          </section>

          <section className="legal-section">
            <h2>5. Managing cookies and browser storage</h2>
            <p>
              You can use your browser settings to view, block or delete cookies
              and manage locally stored website data. The available controls
              depend on the browser and device you use.
            </p>
            <p>
              Removing the authentication token or blocking local storage may
              prevent you from staying signed in or using account features such
              as booking management.
            </p>
            <p>
              Blocking third-party content may prevent the embedded Google Maps
              map from displaying correctly.
            </p>
          </section>

          <section className="legal-section">
            <h2>6. Your choices and consent</h2>
            <p>
              Under applicable Irish and European rules, consent may be required
              before certain cookies or similar technologies are stored on or
              accessed from your device. Exceptions may apply to technologies
              that are strictly necessary for a service you have requested.
            </p>
            <p>
              Where consent is required, it should be requested before the
              relevant technology is used. You should also be able to withdraw
              or change your choice.
            </p>
            <p>
              The website operator should review the behaviour of the embedded
              Google Maps content and any other third-party technologies, and
              implement an appropriate consent mechanism where required.
            </p>
          </section>

          <section className="legal-section">
            <h2>7. Changes to this policy</h2>
            <p>
              We may update this Cookie Policy if the website starts using new
              cookies, browser storage technologies or third-party services, or
              if legal requirements change.
            </p>
            <p>
              The latest version will be published on this page with its updated
              date.
            </p>
          </section>

          <section className="legal-section">
            <h2>8. Contact us</h2>
            <p>
              If you have questions about this Cookie Policy or how this website
              uses cookies and similar technologies, please contact:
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
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-of-service">Terms of Service</Link>
        </nav>
      </div>
    </main>
  );
}

export default CookiePolicy;
