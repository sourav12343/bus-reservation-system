import { useState, useEffect } from 'react';
import axios from 'axios';

function Transfer() {
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [accounts, setAccounts] = useState([]);
  const [formData, setFormData] = useState({
    fromAccountNumber: '',
    toAccountNumber: '',
    amount: '',
    transactionType: 'NEFT',
    description: '',
    beneficiaryName: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/accounts/${user.userId}`);
      setAccounts(response.data);
      if (response.data.length > 0) {
        setFormData({ ...formData, fromAccountNumber: response.data[0].accountNumber });
      }
    } catch (err) {
      console.error('Error fetching accounts:', err);
    }
  };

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
      const response = await axios.post('http://localhost:8081/api/bank/transfer', formData);
      setSuccess(`Transfer successful! Transaction ID: ${response.data.transactionId}`);
      setFormData({
        ...formData,
        toAccountNumber: '',
        amount: '',
        description: '',
        beneficiaryName: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed. Please try again.');
    }
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <h2 style={{ color: '#1e3c72', marginBottom: '2rem' }}>Fund Transfer</h2>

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
            <label>From Account</label>
            <select
              name="fromAccountNumber"
              value={formData.fromAccountNumber}
              onChange={handleChange}
              required
            >
              {accounts.map((account) => (
                <option key={account.id} value={account.accountNumber}>
                  {account.accountNumber} - ₹{parseFloat(account.balance).toLocaleString('en-IN')}
                </option>
              ))}
            </select>
          </div>

          <div className="bank-form-group">
            <label>Transfer Type</label>
            <select
              name="transactionType"
              value={formData.transactionType}
              onChange={handleChange}
              required
            >
              <option value="NEFT">NEFT</option>
              <option value="RTGS">RTGS</option>
              <option value="IMPS">IMPS</option>
              <option value="UPI">UPI</option>
            </select>
          </div>

          <div className="bank-form-group">
            <label>Beneficiary Name</label>
            <input
              type="text"
              name="beneficiaryName"
              value={formData.beneficiaryName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="bank-form-group">
            <label>To Account Number</label>
            <input
              type="text"
              name="toAccountNumber"
              value={formData.toAccountNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="bank-form-group">
            <label>Amount (₹)</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              min="1"
              step="0.01"
              required
            />
          </div>

          <div className="bank-form-group">
            <label>Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
            />
          </div>

          <button type="submit" className="bank-btn">Transfer Now</button>
        </form>
      </div>
    </div>
  );
}

export default Transfer;
