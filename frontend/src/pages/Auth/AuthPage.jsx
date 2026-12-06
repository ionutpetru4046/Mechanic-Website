import { useState } from 'react';
import { Link } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import logo from '../../assets/logo.jpg';
import PropTypes from 'prop-types';
import './AuthPage.css';

const AuthPage = ({ initialMode = 'login' }) => {
  const [isLogin, setIsLogin] = useState(initialMode === 'login');

  return (
    <main className="auth-page">
      <section className="auth-page__panel">
        <div className="auth-page__brand">
          <Link
            to="/"
            className="auth-page__logo-link"
            aria-label="Expert Automotive home"
          >
            <img src={logo} alt="" className="auth-page__logo" />
            <span>EXPERT AUTOMOTIVE</span>
          </Link>

          <div className="auth-page__message">
            <span className="auth-page__eyebrow">YOUR TRUSTED GARAGE</span>
            <h1>Keeping you moving, with confidence.</h1>
            <p>
              Quality automotive care, straightforward service and a team
              dedicated to keeping your vehicle at its best.
            </p>
          </div>

          <div className="auth-page__panel-footer">
            <span className="auth-page__panel-line" />
            <span>PROFESSIONAL CARE. PERSONAL SERVICE.</span>
          </div>
        </div>
      </section>

      <section className="auth-page__formWrap">
        <div className="auth-card">
          <Link to="/" className="auth-card__mobile-brand">
            <img src={logo} alt="" />
            <span>EXPERT AUTOMOTIVE</span>
          </Link>

          <div className="auth-card__heading">
            <span className="auth-page__eyebrow">
              {isLogin ? 'WELCOME BACK' : 'GET STARTED'}
            </span>
            <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>
            <p className="auth-card__sub">
              {isLogin
                ? 'Sign in to manage your appointments and vehicle services.'
                : 'Create an account to book and manage your vehicle services.'}
            </p>
          </div>

          <div className="auth-card__body">
            {isLogin ? <Login /> : <Register />}
          </div>

          <p className="auth-card__toggle">
            {isLogin ? (
              <>
                New to Expert Automotive?{' '}
                <button type="button" onClick={() => setIsLogin(false)}>
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button type="button" onClick={() => setIsLogin(true)}>
                  Sign in
                </button>
              </>
            )}
          </p>

          <p className="auth-card__secure">
            Your account information is protected and secure.
          </p>
        </div>
      </section>
    </main>
  );
};

AuthPage.propTypes = {
  initialMode: PropTypes.oneOf(['login', 'register']),
};

export default AuthPage;
