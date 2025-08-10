import React, { useState } from 'react';
import accountService from '../../services/account.service';
import './TransferPage.css'
export default function TransferPage() {
  const [toUsername, setToUsername] = useState('');
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState();

  const handleTransfer = async () => {
    try {
      const updated = await accountService.transfer(toUsername, Number(amount));
      setMessage(`Transferred ₹${amount} to ${toUsername}. New balance: ₹${updated.balance.toFixed(2)}`);
      setToUsername('');
      setAmount('');
    } catch (err) {
      setMessage(`Error: ${err.response?.data || err.message}`);
    }
  };

  return (
    <div className="transfer-container">
      <h2 className="transfer-heading">Transfer Funds</h2>
      <input
        className="transfer-input"
        type="text"
        placeholder="Recipient Username"
        value={toUsername}
        onChange={e => setToUsername(e.target.value)}
      />
      <input
      className="transfer-input"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />
      <button
      className="transfer-button"
        onClick={handleTransfer}
        disabled={!toUsername || !amount}
      >
        Transfer
      </button>
      {message && <p className="transfer-message">{message}</p>}
    </div>
  );
}
