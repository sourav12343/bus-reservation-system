import { useState, useEffect } from 'react';
import axios from 'axios';

function Cards() {
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [cards, setCards] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cardType: 'DEBIT',
    cardHolderName: user.fullName,
    accountId: ''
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
        setFormData({ ...formData, accountId: response.data[0].id });
        fetchCards(response.data[0].accountNumber);
      }
    } catch (err) {
      console.error('Error fetching accounts:', err);
    }
  };

  const fetchCards = async (accountNumber) => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/cards/${accountNumber}`);
      setCards(response.data);
    } catch (err) {
      console.error('Error fetching cards:', err);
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
      const cardData = {
        ...formData,
        account: { id: formData.accountId },
        creditLimit: formData.cardType === 'CREDIT' ? 100000 : null,
        availableLimit: formData.cardType === 'CREDIT' ? 100000 : null
      };
      await axios.post('http://localhost:8081/api/bank/cards', cardData);
      setSuccess('Card request submitted successfully!');
      setShowForm(false);
      if (accounts.length > 0) {
        fetchCards(accounts[0].accountNumber);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Request failed. Please try again.');
    }
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#1e3c72' }}>My Cards</h2>
          <button className="bank-btn" onClick={() => setShowForm(!showForm)} style={{ width: 'auto' }}>
            {showForm ? 'View Cards' : 'Request New Card'}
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
              <label>Card Type</label>
              <select
                name="cardType"
                value={formData.cardType}
                onChange={handleChange}
                required
              >
                <option value="DEBIT">Debit Card</option>
                <option value="CREDIT">Credit Card</option>
              </select>
            </div>

            <div className="bank-form-group">
              <label>Card Holder Name</label>
              <input
                type="text"
                name="cardHolderName"
                value={formData.cardHolderName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="bank-form-group">
              <label>Link to Account</label>
              <select
                name="accountId"
                value={formData.accountId}
                onChange={handleChange}
                required
              >
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.accountNumber} - {account.accountType}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="bank-btn">Request Card</button>
          </form>
        ) : (
          <>
            {cards.length > 0 ? (
              <div style={{ display: 'grid', gap: '2rem' }}>
                {cards.map((card) => (
                  <div key={card.id} className="bank-card-display">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div>
                        <h3>{card.cardType} Card</h3>
                        <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>World Bank</p>
                      </div>
                      <div style={{ fontSize: '2rem' }}>💳</div>
                    </div>
                    <div className="bank-card-number">
                      {card.cardNumber.replace(/(.{4})/g, '$1 ')}
                    </div>
                    <div className="bank-card-details">
                      <div>
                        <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>Card Holder</p>
                        <p style={{ fontWeight: 'bold' }}>{card.cardHolderName}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>Valid Thru</p>
                        <p style={{ fontWeight: 'bold' }}>{new Date(card.expiryDate).toLocaleDateString('en-US', { month: '2-digit', year: '2-digit' })}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '0.8rem', opacity: 0.8 }}>CVV</p>
                        <p style={{ fontWeight: 'bold' }}>***</p>
                      </div>
                    </div>
                    {card.cardType === 'CREDIT' && (
                      <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}>
                        <p style={{ fontSize: '0.9rem' }}>Credit Limit: ₹{parseFloat(card.creditLimit).toLocaleString('en-IN')}</p>
                        <p style={{ fontSize: '0.9rem' }}>Available: ₹{parseFloat(card.availableLimit).toLocaleString('en-IN')}</p>
                      </div>
                    )}
                    <div style={{ marginTop: '1rem' }}>
                      <span style={{ 
                        padding: '0.5rem 1rem', 
                        background: card.blocked ? '#ff4757' : '#2ecc71', 
                        borderRadius: '20px',
                        fontSize: '0.9rem'
                      }}>
                        {card.blocked ? 'Blocked' : 'Active'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', color: '#666' }}>No cards found. Request a new card to get started!</p>
            )}
          </>
        )}
      </div>

      <div className="bank-card">
        <h3 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Card Features</h3>
        <ul style={{ lineHeight: '2', fontSize: '1.1rem' }}>
          <li>✓ Zero Annual Fee for first year</li>
          <li>✓ Contactless Payment Support</li>
          <li>✓ Reward Points on every transaction</li>
          <li>✓ 24/7 Customer Support</li>
          <li>✓ Instant Card Block/Unblock</li>
          <li>✓ EMI Conversion Facility</li>
        </ul>
      </div>
    </div>
  );
}

export default Cards;
