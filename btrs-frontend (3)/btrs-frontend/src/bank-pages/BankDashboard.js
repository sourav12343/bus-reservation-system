import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function BankDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/accounts/${user.userId}`);
      setAccounts(response.data);
      if (response.data.length > 0) {
        fetchTransactions(response.data[0].accountNumber);
      }
    } catch (err) {
      console.error('Error fetching accounts:', err);
    }
  };

  const fetchTransactions = async (accountNumber) => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/transactions/${accountNumber}`);
      setTransactions(response.data.slice(0, 5));
    } catch (err) {
      console.error('Error fetching transactions:', err);
    }
  };

  const quickActions = [
    { icon: '💸', title: 'Transfer', path: '/transfer' },
    { icon: '📱', title: 'Pay Bills', path: '/bills' },
    { icon: '🏠', title: 'Loans', path: '/loans' },
    { icon: '💳', title: 'Cards', path: '/cards' },
    { icon: '📊', title: 'Statements', path: '/statements' },
    { icon: '👥', title: 'Beneficiaries', path: '/beneficiaries' },
  ];

  return (
    <div className="bank-container">
      <div className="bank-card">
        <h2 style={{ color: '#1e3c72' }}>Welcome, {user.fullName}!</h2>
        <p style={{ color: '#666', marginTop: '0.5rem' }}>Manage your accounts and transactions</p>
      </div>

      <div className="bank-dashboard-grid">
        {accounts.map((account) => (
          <div key={account.id} className="bank-account-card">
            <h3>{account.accountType} Account</h3>
            <div className="bank-account-number">A/C: {account.accountNumber}</div>
            <div style={{ fontSize: '0.9rem', opacity: 0.9 }}>IFSC: {account.ifscCode}</div>
            <div className="bank-balance">₹{parseFloat(account.balance).toLocaleString('en-IN')}</div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>Available Balance</div>
          </div>
        ))}
      </div>

      <div className="bank-card">
        <h3 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Quick Actions</h3>
        <div className="bank-quick-actions">
          {quickActions.map((action, index) => (
            <div
              key={index}
              className="bank-quick-action"
              onClick={() => navigate(action.path)}
            >
              <div className="bank-quick-action-icon">{action.icon}</div>
              <div>{action.title}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bank-card">
        <h3 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Recent Transactions</h3>
        {transactions.length > 0 ? (
          <table className="bank-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>To Account</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.id}>
                  <td>{new Date(txn.transactionDate).toLocaleDateString()}</td>
                  <td>{txn.transactionId}</td>
                  <td>{txn.transactionType}</td>
                  <td>{txn.toAccountNumber}</td>
                  <td>₹{parseFloat(txn.amount).toLocaleString('en-IN')}</td>
                  <td className={`bank-status-${txn.status.toLowerCase()}`}>{txn.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p style={{ textAlign: 'center', color: '#666' }}>No transactions yet</p>
        )}
      </div>
    </div>
  );
}

export default BankDashboard;
