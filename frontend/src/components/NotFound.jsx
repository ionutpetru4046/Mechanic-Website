import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found__content">
        <span className="not-found__code" aria-hidden="true">
          404
        </span>

        <span className="not-found__eyebrow">Page not found</span>

        <h1>Looks like you&apos;ve taken a wrong turn.</h1>

        <p>
          Sorry, the page you&apos;re looking for doesn&apos;t exist or may have
          been moved. Let&apos;s get you back on the road.
        </p>

        <Link to="/" className="btn btn-primary not-found__button">
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
