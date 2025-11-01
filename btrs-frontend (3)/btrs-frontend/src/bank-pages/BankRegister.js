import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function BankRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    email: '',
    fullName: '',
    phoneNumber: '',
    address: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('http://localhost:8081/api/bank/register', formData);
      setSuccess(`Registration successful! Your account number is ${response.data.accountNumber}`);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <h2 style={{ textAlign: 'center', color: '#1e3c72', marginBottom: '2rem' }}>Open Account with World Bank</h2>
        
        {error && (
          <div className="bank-alert bank-alert-error">
            {error}
          </div>
        )}

        {success && (
          <div className="bank-alert bank-alert-success">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="bank-form">
          <div className="bank-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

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
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="bank-form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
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

          <div className="bank-form-group">
            <label>Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>

          <button type="submit" className="bank-btn">Register</button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1rem' }}>
          Already have an account? <a href="/login" style={{ color: '#2a5298' }}>Login here</a>
        </p>
      </div>
    </div>
  );
}

export default BankRegister;
