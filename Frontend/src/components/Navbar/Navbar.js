// src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../../services/auth.service';
import NotificationsDropdown from '../NotificationsDropdown';

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    onLogout(undefined);
    navigate('/user-login');
  };

  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/" style={{ marginRight: '1rem' }}>Home</Link>

      {!user ? (
        <>
          <Link to="/form" style={{ marginRight: '1rem' }}>Sign Up</Link>
          <Link to="/user-login">Log In</Link>
        </>
      ) : (
        <>
          <Link to="/user-dashboard" style={{ margin: '0 1rem' }}>Dashboard</Link>

          {/* CUSTOMER-only links */}
          {user.roles.includes('ROLE_CUSTOMER') && (
            <>
              <Link to="/balance" style={{ margin: '0 1rem' }}>Balance</Link>
              <Link to="/deposit" style={{ margin: '0 1rem' }}>Deposit</Link>
              <Link to="/withdraw" style={{ margin: '0 1rem' }}>Withdraw</Link>
              <Link to="/transfer" style={{ margin: '0 1rem' }}>Transfer</Link>
              <Link to="/history" style={{ margin: '0 1rem' }}>History</Link>
              <Link to="/kyc" style={{ margin: '0 1rem' }}>KYC Upload</Link>
            </>
          )}

          {/* EMPLOYEE-only link */}
          {user.roles.includes('ROLE_EMPLOYEE') && (
            <Link to="/employee/kyc" style={{ margin: '0 1rem' }}>
              Review KYC
            </Link>
          )}

          {/* ADMIN-only link */}
          {user.roles.includes('ROLE_ADMIN') && (
            <>
              <Link to="/admin" style={{ margin: '0 1rem' }}>Admin Dashboard</Link>
              <Link to="/admin/rules" style={{ margin: '0 1rem' }}>
                Rules
              </Link>
              <Link to="/admin/behavior">Fraud Alerts</Link>
            </>

          )}
          <NotificationsDropdown />

          <button onClick={handleLogout} style={{ marginLeft: '1rem' }}>
            Log Out
          </button>
        </>
      )}
    </nav>
  );
}
