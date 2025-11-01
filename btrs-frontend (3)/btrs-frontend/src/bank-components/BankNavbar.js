import { Link, useNavigate } from 'react-router-dom';

function BankNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('bankUser') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('bankUser');
    navigate('/login');
  };

  return (
    <nav className="bank-navbar">
      <div className="bank-navbar-content">
        <Link to="/" className="bank-logo">
          🏦 World Bank
        </Link>
        <div className="bank-nav-links">
          {user ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/transfer">Transfer</Link>
              <Link to="/bills">Bill Payment</Link>
              <Link to="/loans">Loans</Link>
              <Link to="/cards">Cards</Link>
              <Link to="/statements">Statements</Link>
              <button onClick={handleLogout} className="bank-logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default BankNavbar;
