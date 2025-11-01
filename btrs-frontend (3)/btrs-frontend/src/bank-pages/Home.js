import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  const services = [
    { icon: '💳', title: 'Accounts', description: 'Savings & Current Accounts' },
    { icon: '💸', title: 'Fund Transfer', description: 'NEFT, RTGS, IMPS, UPI' },
    { icon: '📱', title: 'Bill Payments', description: 'Pay all your bills online' },
    { icon: '🏠', title: 'Loans', description: 'Personal, Home, Car Loans' },
    { icon: '💎', title: 'Credit Cards', description: 'Premium credit cards' },
    { icon: '📊', title: 'Investments', description: 'Fixed Deposits & More' },
  ];

  return (
    <div className="bank-container">
      <div className="bank-hero">
        <h1>Welcome to World Bank</h1>
        <p>Your trusted banking partner for all financial needs</p>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="bank-btn" onClick={() => navigate('/login')} style={{ width: 'auto' }}>
            Login
          </button>
          <button className="bank-btn bank-btn-secondary" onClick={() => navigate('/register')} style={{ width: 'auto' }}>
            Open Account
          </button>
        </div>
      </div>

      <div className="bank-card">
        <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e3c72' }}>Our Services</h2>
        <div className="bank-services">
          {services.map((service, index) => (
            <div key={index} className="bank-service-card">
              <div className="bank-service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bank-card">
        <h2 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Why Choose World Bank?</h2>
        <ul style={{ lineHeight: '2', fontSize: '1.1rem' }}>
          <li>✓ 24/7 Online Banking Services</li>
          <li>✓ Secure and Fast Transactions</li>
          <li>✓ Competitive Interest Rates</li>
          <li>✓ Wide Network of Branches and ATMs</li>
          <li>✓ Dedicated Customer Support</li>
          <li>✓ Mobile Banking App</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
