import { useState } from 'react';
import { API_URL } from '../config';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data));
        if (data.role?.toLowerCase() === 'admin') {
          navigate('/admin');
        } else {
          navigate('/catalog');
        }
      } else {
        setError(data.message || 'Invalid email or password.');
      }
    } catch (err) {
      setError('Failed to connect to the server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Brand Logo */}
        <div className="brand-logo">🎓</div>

        <h2 className="text-center fw-bold mb-1" style={{ fontSize: '1.5rem', color: '#1e293b' }}>
          Welcome back!
        </h2>
        <p className="text-center text-muted mb-4" style={{ fontSize: '.9rem' }}>
          Sign in to your Gisul account
        </p>

        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2 py-2" role="alert">
            <span>⚠️</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="login-email" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              className="form-control"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              autoFocus
            />
          </div>

          <div className="mb-4">
            <label htmlFor="login-password" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
              Password
            </label>
            <input
              id="login-password"
              type="password"
              className="form-control"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 py-2"
            disabled={loading}
            id="login-submit-btn"
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                Signing in…
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div className="d-flex align-items-center my-3 gap-2">
          <hr className="flex-grow-1 m-0" />
          <span className="text-muted" style={{ fontSize: '.8rem' }}>or</span>
          <hr className="flex-grow-1 m-0" />
        </div>

        <p className="text-center m-0" style={{ fontSize: '.88rem' }}>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="fw-semibold" style={{ color: '#4f46e5' }}>
            Create one free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;