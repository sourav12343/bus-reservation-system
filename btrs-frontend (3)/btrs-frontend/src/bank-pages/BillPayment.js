import { useState } from 'react';
import axios from 'axios';

function BillPayment() {
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [formData, setFormData] = useState({
    billType: 'ELECTRICITY',
    serviceProvider: '',
    consumerNumber: '',
    amount: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const billTypes = [
    { value: 'ELECTRICITY', label: 'Electricity' },
    { value: 'WATER', label: 'Water' },
    { value: 'GAS', label: 'Gas' },
    { value: 'MOBILE', label: 'Mobile Recharge' },
    { value: 'DTH', label: 'DTH Recharge' },
    { value: 'BROADBAND', label: 'Broadband' },
    { value: 'INSURANCE', label: 'Insurance Premium' },
  ];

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
      const billData = {
        ...formData,
        user: { id: user.userId }
      };
      const response = await axios.post('http://localhost:8081/api/bank/bills/pay', billData);
      setSuccess(`Bill paid successfully! Transaction ID: ${response.data.bill.transactionId}`);
      setFormData({
        billType: 'ELECTRICITY',
        serviceProvider: '',
        consumerNumber: '',
        amount: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
    }
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <h2 style={{ color: '#1e3c72', marginBottom: '2rem' }}>Bill Payment</h2>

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
            <label>Bill Type</label>
            <select
              name="billType"
              value={formData.billType}
              onChange={handleChange}
              required
            >
              {billTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="bank-form-group">
            <label>Service Provider</label>
            <input
              type="text"
              name="serviceProvider"
              value={formData.serviceProvider}
              onChange={handleChange}
              placeholder="e.g., BSES, Airtel, Jio"
              required
            />
          </div>

          <div className="bank-form-group">
            <label>Consumer Number / Mobile Number</label>
            <input
              type="text"
              name="consumerNumber"
              value={formData.consumerNumber}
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

          <button type="submit" className="bank-btn">Pay Bill</button>
        </form>
      </div>

      <div className="bank-card">
        <h3 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Popular Billers</h3>
        <div className="bank-services">
          <div className="bank-service-card">
            <div className="bank-service-icon">⚡</div>
            <h4>Electricity</h4>
            <p>BSES, Tata Power</p>
          </div>
          <div className="bank-service-card">
            <div className="bank-service-icon">📱</div>
            <h4>Mobile</h4>
            <p>Airtel, Jio, Vi</p>
          </div>
          <div className="bank-service-card">
            <div className="bank-service-icon">📺</div>
            <h4>DTH</h4>
            <p>Tata Sky, Dish TV</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BillPayment;
