import { useState } from 'react';
import API from '../../api/api';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/authContext';
import styles from './AuthForm.module.css';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    setError('');
    setIsLoading(true);

    try {
      const res = await API.post('/auth/register', form);
      const { token, ...user } = res.data;

      if (!token) {
        throw new Error('Registration succeeded but no token returned');
      }

      login(user, token);

      const destination = location.state?.from;

      if (destination) {
        navigate(
          {
            pathname: destination.pathname,
            search: destination.search || '',
            hash: destination.hash || '',
          },
          {
            replace: true,
            state: destination.state || null,
          },
        );
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError(
        err.response?.data?.message || err.message || 'Registration failed',
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Full name
        </label>
        <input
          id="name"
          className={styles.input}
          type="text"
          name="name"
          placeholder="Your full name"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
          required
          minLength={2}
          maxLength={80}
          disabled={isLoading}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="reg-email" className={styles.label}>
          Email address
        </label>
        <input
          id="reg-email"
          className={styles.input}
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
          required
          disabled={isLoading}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="reg-password" className={styles.label}>
          Password
        </label>

        <div className={styles.passwordField}>
          <input
            id="reg-password"
            className={styles.input}
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Create a password"
            value={form.password}
            onChange={handleChange}
            autoComplete="new-password"
            required
            minLength={8}
            disabled={isLoading}
          />

          <button
            type="button"
            className={styles.passwordToggle}
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isLoading}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <span className={styles.helper}>Use at least 8 characters.</span>
      </div>

      <button type="submit" className={styles.submit} disabled={isLoading}>
        {isLoading && <span className={styles.spinner} aria-hidden="true" />}
        {isLoading ? 'Creating account...' : 'Create your account'}
      </button>
    </form>
  );
};

export default Register;
