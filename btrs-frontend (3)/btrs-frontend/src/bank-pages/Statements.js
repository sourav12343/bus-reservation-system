import { useState, useEffect } from 'react';
import axios from 'axios';

function Statements() {
  const user = JSON.parse(localStorage.getItem('bankUser'));
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchAccounts();
  }, []);

  const fetchAccounts = async () => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/accounts/${user.userId}`);
      setAccounts(response.data);
      if (response.data.length > 0) {
        setSelectedAccount(response.data[0].accountNumber);
        fetchTransactions(response.data[0].accountNumber);
      }
    } catch (err) {
      console.error('Error fetching accounts:', err);
    }
  };

  const fetchTransactions = async (accountNumber) => {
    try {
      const response = await axios.get(`http://localhost:8081/api/bank/transactions/${accountNumber}`);
      setTransactions(response.data);
    } catch (err) {
      console.error('Error fetching transactions:', err);
    }
  };

  const handleAccountChange = (e) => {
    const accountNumber = e.target.value;
    setSelectedAccount(accountNumber);
    fetchTransactions(accountNumber);
  };

  return (
    <div className="bank-container">
      <div className="bank-card">
        <h2 style={{ color: '#1e3c72', marginBottom: '2rem' }}>Account Statement</h2>

        <div className="bank-form-group">
          <label>Select Account</label>
          <select value={selectedAccount} onChange={handleAccountChange}>
            {accounts.map((account) => (
              <option key={account.id} value={account.accountNumber}>
                {account.accountNumber} - {account.accountType}
              </option>
            ))}
          </select>
        </div>

        {transactions.length > 0 ? (
          <>
            <div style={{ marginTop: '2rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: '#1e3c72' }}>Transaction History</h3>
              <button className="bank-btn" style={{ width: 'auto' }}>Download PDF</button>
            </div>
            
            <table className="bank-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Transaction ID</th>
                  <th>Type</th>
                  <th>Description</th>
                  <th>To Account</th>
                  <th>Beneficiary</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn.id}>
                    <td>{new Date(txn.transactionDate).toLocaleString()}</td>
                    <td>{txn.transactionId}</td>
                    <td>{txn.transactionType}</td>
                    <td>{txn.description || '-'}</td>
                    <td>{txn.toAccountNumber}</td>
                    <td>{txn.beneficiaryName || '-'}</td>
                    <td style={{ fontWeight: 'bold' }}>₹{parseFloat(txn.amount).toLocaleString('en-IN')}</td>
                    <td className={`bank-status-${txn.status.toLowerCase()}`}>{txn.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div style={{ marginTop: '2rem', padding: '1rem', background: '#f8f9fa', borderRadius: '8px' }}>
              <h4 style={{ color: '#1e3c72', marginBottom: '1rem' }}>Summary</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                <div>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Transactions</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{transactions.length}</p>
                </div>
                <div>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>Total Debited</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#dc3545' }}>
                    ₹{transactions.reduce((sum, txn) => sum + parseFloat(txn.amount), 0).toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p style={{ color: '#666', fontSize: '0.9rem' }}>Successful</p>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#28a745' }}>
                    {transactions.filter(txn => txn.status === 'SUCCESS').length}
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '2rem' }}>No transactions found for this account.</p>
        )}
      </div>
    </div>
  );
}

export default Statements;
