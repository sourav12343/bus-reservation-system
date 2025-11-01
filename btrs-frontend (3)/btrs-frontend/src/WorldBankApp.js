import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import BankNavbar from "./bank-components/BankNavbar";
import Home from "./bank-pages/Home";
import BankLogin from "./bank-pages/BankLogin";
import BankRegister from "./bank-pages/BankRegister";
import BankDashboard from "./bank-pages/BankDashboard";
import Transfer from "./bank-pages/Transfer";
import BillPayment from "./bank-pages/BillPayment";
import Loans from "./bank-pages/Loans";
import Cards from "./bank-pages/Cards";
import Statements from "./bank-pages/Statements";
import Beneficiaries from "./bank-pages/Beneficiaries";
import BankProtectedRoute from "./bank-components/BankProtectedRoute";
import "./bank-styles.css";

function WorldBankApp() {
  return (
    <Router>
      <BankNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<BankLogin />} />
        <Route path="/register" element={<BankRegister />} />
        <Route path="/dashboard" element={<BankProtectedRoute><BankDashboard /></BankProtectedRoute>} />
        <Route path="/transfer" element={<BankProtectedRoute><Transfer /></BankProtectedRoute>} />
        <Route path="/bills" element={<BankProtectedRoute><BillPayment /></BankProtectedRoute>} />
        <Route path="/loans" element={<BankProtectedRoute><Loans /></BankProtectedRoute>} />
        <Route path="/cards" element={<BankProtectedRoute><Cards /></BankProtectedRoute>} />
        <Route path="/statements" element={<BankProtectedRoute><Statements /></BankProtectedRoute>} />
        <Route path="/beneficiaries" element={<BankProtectedRoute><Beneficiaries /></BankProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default WorldBankApp;
