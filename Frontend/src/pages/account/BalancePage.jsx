import React, { useState, useEffect } from 'react';
import accountService from '../../services/account.service';
import './BalancePage.css'; 

export default function BalancePage() {
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState();

  useEffect(() => {
    accountService.getBalance()
      .then(setBalance)
      .catch(err => setError(err.response?.data || err.message));
  }, []);

  if (error) return <p className="error">Error: {error}</p>;
  if (balance === null) return <p>Loading…</p>;

  return (
    <div className="balance-container">
      <h2 className="balance-heading">Your Balance</h2>
      <p className="balance-amount">₹ {balance.toFixed(2)}</p>
    </div>
  );
}
