import { useState, useEffect } from 'react';
import axios from 'axios';

function Loans() {
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [loans, setLoans] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    loanType: 'PERSONAL',
    loanAmount: '',
    tenureMonths: '',
    interestRate: '10.5',
    purpose: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchLoans();
  }, []);

  const fetchLoans = async () => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/loans/${user.userId}`);
      setLoans(response.data);
    } catch (err) {
      console.error('Error fetching loans:', err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculateEMI = () => {
    const P = parseFloat(formData.loanAmount);
    const r = parseFloat(formData.interestRate) / 12 / 100;
    const n = parseInt(formData.tenureMonths);
    
    if (P && r && n) {
      const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      return emi.toFixed(2);
    }
    return 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const loanData = {
        ...formData,
        monthlyEmi: calculateEMI(),
        user: { id: user.userId }
      };
      await axios.post('http://localhost:8081/api/bank/loans', loanData);
      setSuccess('Loan application submitted successfully!');
      setShowForm(false);
      fetchLoans();
      setFormData({
        loanType: 'PERSONAL',
        loanAmount: '',
        tenureMonths: '',
        interestRate: '10.5',
        purpose: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Application failed. Please try again.');
    }
  };

  const loanTypes = [
    { value: 'PERSONAL', label: 'Personal Loan', rate: '10.5%' },
    { value: 'HOME', label: 'Home Loan', rate: '8.5%' },
    { value: 'CAR', label: 'Car Loan', rate: '9.0%' },
    { value: 'EDUCATION', label: 'Education Loan', rate: '7.5%' },
  ];

  return (
    <div className="bank-container">
      <div className="bank-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#1e3c72' }}>Loans</h2>
          <button className="bank-btn" onClick={() => setShowForm(!showForm)} style={{ width: 'auto' }}>
            {showForm ? 'View Loans' : 'Apply for Loan'}
          </button>
        </div>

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

        {showForm ? (
          <form onSubmit={handleSubmit} className="bank-form">
            <div className="bank-form-group">
              <label>Loan Type</label>
              <select
                name="loanType"
                value={formData.loanType}
                onChange={handleChange}
                required
              >
                {loanTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label} - {type.rate}
                  </option>
                ))}
              </select>
            </div>

            <div className="bank-form-group">
              <label>Loan Amount (₹)</label>
              <input
                type="number"
                name="loanAmount"
                value={formData.loanAmount}
                onChange={handleChange}
                min="10000"
                required
              />
            </div>

            <div className="bank-form-group">
              <label>Tenure (Months)</label>
              <input
                type="number"
                name="tenureMonths"
                value={formData.tenureMonths}
                onChange={handleChange}
                min="6"
                max="360"
                required
              />
            </div>

            <div className="bank-form-group">
              <label>Interest Rate (%)</label>
              <input
                type="number"
                name="interestRate"
                value={formData.interestRate}
                onChange={handleChange}
                step="0.1"
                required
              />
            </div>

            <div className="bank-form-group">
              <label>Purpose</label>
              <textarea
                name="purpose"
                value={formData.purpose}
                onChange={handleChange}
                rows="3"
                required
              />
            </div>

            {formData.loanAmount && formData.tenureMonths && (
              <div className="bank-alert bank-alert-success">
                Estimated Monthly EMI: ₹{calculateEMI()}
              </div>
            )}

            <button type="submit" className="bank-btn">Submit Application</button>
          </form>
        ) : (
          <>
            {loans.length > 0 ? (
              loans.map((loan) => (
                <div key={loan.id} className="bank-loan-card">
                  <div className="bank-loan-header">
                    <div>
                      <h3>{loan.loanType} Loan</h3>
                      <p style={{ color: '#666' }}>Loan No: {loan.loanNumber}</p>
                    </div>
                    <span className={`bank-loan-status ${loan.status.toLowerCase()}`}>
                      {loan.status}
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '1rem' }}>
                    <div>
                      <p style={{ color: '#666', fontSize: '0.9rem' }}>Loan Amount</p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{parseFloat(loan.loanAmount).toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p style={{ color: '#666', fontSize: '0.9rem' }}>Monthly EMI</p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{parseFloat(loan.monthlyEmi).toLocaleString('en-IN')}</p>
                    </div>
                    <div>
                      <p style={{ color: '#666', fontSize: '0.9rem' }}>Tenure</p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{loan.tenureMonths} months</p>
                    </div>
                    <div>
                      <p style={{ color: '#666', fontSize: '0.9rem' }}>Interest Rate</p>
                      <p style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{loan.interestRate}%</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ textAlign: 'center', color: '#666' }}>No loans found. Apply for a loan to get started!</p>
            )}
          </>
        )}
      </div>

      <div className="bank-card">
        <h3 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Loan Products</h3>
        <div className="bank-services">
          {loanTypes.map((type) => (
            <div key={type.value} className="bank-service-card">
              <div className="bank-service-icon">🏦</div>
              <h4>{type.label}</h4>
              <p>Interest Rate: {type.rate}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Loans;
