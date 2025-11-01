import { Navigate } from 'react-router-dom';

function BankProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem('bankUser') || 'null');
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

export default BankProtectedRoute;
