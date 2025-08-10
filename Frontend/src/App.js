import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar.js';

import FormPage from './pages/FormPage.jsx';
import UserLogin from './pages/user-login/UserLogin.jsx';
import ResetPassword from './pages/reset-password/ResetPassword.jsx';
import UserDashboard from './pages/dashboard/UserDashboard.jsx';

import authService from './services/auth.service.js';
import HomePage from './pages/HomePage.jsx';
import KycPage from './pages/kyc/KycPage.jsx';
import KycReview from './pages/employee/KycReview.jsx';
import BalancePage from './pages/account/BalancePage.jsx';
import DepositPage from './pages/account/DepositPage.jsx';
import WithdrawPage from './pages/account/WithdrawPage.jsx';
import TransferPage from './pages/account/TransferPage.jsx';
import HistoryPage from './pages/account/HistoryPage.jsx';
import NotificationsPage from './pages/notification-page/NotificationsPage.jsx';
import AdminDashboard from './pages/admin/AdminDashBoard.jsx';
import RulesPage from './pages/admin/RulesPage.jsx';
import BehaviorAdmin from './pages/admin/BehaviorAdmin.jsx';
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const u = authService.getCurrentUser();
    if (u) setCurrentUser(u);
  }, []);

  return (
    <>
      <Navbar user={currentUser} onLogout={() => setCurrentUser(null)} />
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/form" element={<FormPage />} />
          <Route
            path="/user-login"
            element={<UserLogin onLogin={setCurrentUser} />}
          />

          <Route path="/reset-password" element={<ResetPassword />} />
          <Route
            path="/user-dashboard"
            element={
              currentUser
                ? <UserDashboard user={currentUser} />
                : <Navigate to="/user-login" replace />
            }
          />
          <Route
            path="/kyc"
            element={
              currentUser
                ? <KycPage />
                : <Navigate to="/user-login" replace />
            }
          />
          <Route
            path="/employee/kyc"
            element={
              currentUser?.roles.includes('ROLE_EMPLOYEE')
                ? <KycReview />
                : <Navigate to="/user-login" replace />
            }
          />
          <Route path="/balance" element={<BalancePage/>} />
          <Route path="/deposit" element={<DepositPage />} />
          <Route path="/withdraw" element={<WithdrawPage />} />
          <Route path="/transfer" element={<TransferPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="*" element={<Navigate to="/form" replace />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/rules" element={<RulesPage />} />
          <Route path="/admin/behavior" element={<BehaviorAdmin />} />
        </Routes>
      </div>
    </>
  );
}
