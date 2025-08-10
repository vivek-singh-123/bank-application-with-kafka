import React, { useState } from 'react';
import accountService from '../../services/account.service';
import './WithdrawPage.css'

export default function WithdrawPage() {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState();

  const handleWithdraw = async () => {
    try {
      const updated = await accountService.withdraw(Number(amount));
      setMessage(`Withdrew ₹${amount}. New balance: ₹${updated.balance.toFixed(2)}`);
      setAmount('');
    } catch (err) {
      setMessage(`Error: ${err.response?.data || err.message}`);
    }
  };

  return (
    <div className="withdraw-container">
      <h2 className="withdraw-heading">Withdraw Funds</h2>
      <input
        className="withdraw-input"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <button
        className="withdraw-button"
        onClick={handleWithdraw}
        disabled={!amount}
      >
        Withdraw
      </button>
      {message && <p className="withdraw-message">{message}</p>}
    </div>
  );
}
