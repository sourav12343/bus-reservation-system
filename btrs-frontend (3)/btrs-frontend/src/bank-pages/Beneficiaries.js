import { useState, useEffect } from 'react';
import axios from 'axios';

function Beneficiaries() {
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    beneficiaryName: '',
    accountNumber: '',
    ifscCode: '',
    bankName: '',
    nickname: ''
  });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBeneficiaries();
  }, []);

  const fetchBeneficiaries = async () => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/beneficiaries/${user.userId}`);
      setBeneficiaries(response.data);
    } catch (err) {
      console.error('Error fetching beneficiaries:', err);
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
      const beneficiaryData = {
        ...formData,
        user: { id: user.userId }
      };
      await axios.post('http://localhost:8081/api/bank/beneficiaries', beneficiaryData);
      setSuccess('Beneficiary added successfully!');
      setShowForm(false);
      fetchBeneficiaries();
      setFormData({
        beneficiaryName: '',
        accountNumber: '',
        ifscCode: '',
        bankName: '',
        nickname: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add beneficiary. Please try again.');
    }
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#1e3c72' }}>Manage Beneficiaries</h2>
          <button className="bank-btn" onClick={() => setShowForm(!showForm)} style={{ width: 'auto' }}>
            {showForm ? 'View Beneficiaries' : 'Add Beneficiary'}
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
              <label>Account Number</label>
              <input
                type="text"
                name="accountNumber"
                value={formData.accountNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="bank-form-group">
              <label>IFSC Code</label>
              <input
                type="text"
                name="ifscCode"
                value={formData.ifscCode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="bank-form-group">
              <label>Bank Name</label>
              <input
                type="text"
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="bank-form-group">
              <label>Nickname (Optional)</label>
              <input
                type="text"
                name="nickname"
                value={formData.nickname}
                onChange={handleChange}
                placeholder="e.g., Mom, Friend, etc."
              />
            </div>

            <button type="submit" className="bank-btn">Add Beneficiary</button>
          </form>
        ) : (
          <>
            {beneficiaries.length > 0 ? (
              <div style={{ display: 'grid', gap: '1rem' }}>
                {beneficiaries.map((beneficiary) => (
                  <div key={beneficiary.id} className="bank-loan-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h3 style={{ color: '#1e3c72' }}>
                          {beneficiary.beneficiaryName}
                          {beneficiary.nickname && (
                            <span style={{ fontSize: '0.9rem', color: '#666', marginLeft: '0.5rem' }}>
                              ({beneficiary.nickname})
                            </span>
                          )}
                        </h3>
                        <p style={{ color: '#666', marginTop: '0.5rem' }}>
                          A/C: {beneficiary.accountNumber}
                        </p>
                        <p style={{ color: '#666' }}>
                          {beneficiary.bankName} - {beneficiary.ifscCode}
                        </p>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          className="bank-btn" 
                          style={{ width: 'auto', padding: '0.5rem 1rem' }}
                          onClick={() => window.location.href = '/transfer'}
                        >
                          Transfer
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', color: '#666' }}>
                No beneficiaries found. Add beneficiaries for quick transfers!
              </p>
            )}
          </>
        )}
      </div>

      <div className="bank-card">
        <h3 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Why Add Beneficiaries?</h3>
        <ul style={{ lineHeight: '2', fontSize: '1.1rem' }}>
          <li>✓ Quick and easy fund transfers</li>
          <li>✓ No need to enter details every time</li>
          <li>✓ Secure and verified accounts</li>
          <li>✓ Organize with nicknames</li>
          <li>✓ Transfer to multiple beneficiaries</li>
        </ul>
      </div>
    </div>
  );
}

export default Beneficiaries;
