import { useState } from 'react';
import { API_URL } from '../config';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Student',
  });
  const [error, setError]     = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Basic front-end validation
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Account created successfully! Redirecting to login…');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError('Unable to connect to the server. Please try again later.');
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
          Create your account
        </h2>
        <p className="text-center text-muted mb-4" style={{ fontSize: '.9rem' }}>
          Join Gisul and start learning today
        </p>

        {/* Alerts */}
        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2 py-2" role="alert">
            <span>⚠️</span> {error}
          </div>
        )}
        {success && (
          <div className="alert alert-success d-flex align-items-center gap-2 py-2" role="alert">
            <span>✅</span> {success}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="mb-3">
            <label htmlFor="reg-name" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
              Full Name
            </label>
            <input
              id="reg-name"
              type="text"
              className="form-control"
              name="name"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              required
              autoFocus
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="reg-email" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              className="form-control"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Role */}
          <div className="mb-3">
            <label htmlFor="reg-role" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
              I am registering as
            </label>
            <select
              id="reg-role"
              className="form-select"
              name="role"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="Student">Student</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          {/* Password row */}
          <div className="row g-3 mb-3">
            <div className="col-6">
              <label htmlFor="reg-password" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                className="form-control"
                name="password"
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-6">
              <label htmlFor="reg-confirm" className="form-label fw-medium" style={{ fontSize: '.85rem' }}>
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type="password"
                className="form-control"
                name="confirmPassword"
                placeholder="Repeat password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-100 py-2 mt-1"
            disabled={loading}
            id="register-submit-btn"
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true" />
                Creating account…
              </>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="d-flex align-items-center my-3 gap-2">
          <hr className="flex-grow-1 m-0" />
          <span className="text-muted" style={{ fontSize: '.8rem' }}>or</span>
          <hr className="flex-grow-1 m-0" />
        </div>

        <p className="text-center m-0" style={{ fontSize: '.88rem' }}>
          Already have an account?{' '}
          <Link to="/login" className="fw-semibold" style={{ color: '#4f46e5' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
