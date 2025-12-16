import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../../services/authService';
import { loginSuccess } from '../../features/auth/authSlice';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import './LoginPage.css'; // Import file CSS bên dưới

const LoginPage = () => {
  const [email, setEmail] = useState('demo@user.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await authService.login({ email, password });
      dispatch(loginSuccess(data));
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {/* Header của Card */}
        <div className="login-header">
          <div className="logo-placeholder">HMT</div> {/* Thay bằng Logo dự án */}
          <h2>Welcome Back</h2>
          <p className="sub-text">Enter your credentials to access your account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="custom-input" // Nếu component Input hỗ trợ className
            />
          </div>
          
          <div className="form-group">
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <div className="forgot-password">
                <a href="/forgot">Forgot password?</a>
            </div>
          </div>

          {error && (
            <div className="error-message">
              <span>⚠️</span> {error}
            </div>
          )}

          <div className="form-actions">
            <Button type="submit" disabled={loading} className="btn-full-width">
              {loading ? <span className="loader"></span> : 'Sign In'}
            </Button>
          </div>
        </form>

        {/* Footer của Card */}
        <div className="login-footer">
          <p>Don't have an account? <a href="/register">Sign up</a></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;