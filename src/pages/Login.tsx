import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'user' | 'provider' | 'agent'>('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let response;
      if (userType === 'user') {
        response = await authAPI.login({ email, password });
        login(response.data.token, response.data.user, 'user');
        navigate('/dashboard');
      } else if (userType === 'provider') {
        response = await authAPI.loginProvider({ email, password });
        login(response.data.token, response.data.provider, 'provider');
        navigate('/provider/dashboard');
      } else {
        response = await authAPI.loginAgent({ phone: email, password });
        login(response.data.token, response.data.agent, 'agent');
        navigate('/agent/dashboard');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
      <h2>Login</h2>
      <div style={{ marginBottom: '20px' }}>
        <label>
          <input
            type="radio"
            value="user"
            checked={userType === 'user'}
            onChange={(e) => setUserType(e.target.value as 'user')}
          />
          Customer
        </label>
        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            value="provider"
            checked={userType === 'provider'}
            onChange={(e) => setUserType(e.target.value as 'provider')}
          />
          Provider
        </label>
        <label style={{ marginLeft: '20px' }}>
          <input
            type="radio"
            value="agent"
            checked={userType === 'agent'}
            onChange={(e) => setUserType(e.target.value as 'agent')}
          />
          Delivery Agent
        </label>
      </div>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>
            {userType === 'agent' ? 'Phone' : 'Email'}
            <input
              type={userType === 'agent' ? 'text' : 'email'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </label>
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            />
          </label>
        </div>
        {error && <div style={{ color: 'red', marginBottom: '15px' }}>{error}</div>}
        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: loading ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
    </div>
  );
};

export default Login;

