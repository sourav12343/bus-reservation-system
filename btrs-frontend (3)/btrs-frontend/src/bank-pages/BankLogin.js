import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function BankLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:8081/api/bank/login', formData);
      localStorage.setItem('bankUser', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <h2 style={{ textAlign: 'center', color: '#1e3c72', marginBottom: '2rem' }}>Login to World Bank</h2>
        
        {error && (
          <div className="bank-alert bank-alert-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bank-form">
          <div className="bank-form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="bank-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="bank-btn">Login</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Don't have an account? <a href="/register" style={{ color: '#2a5298' }}>Register here</a>
        </p>
      </div>
    </div>
  );
}

export default BankLogin;
