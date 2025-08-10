import React, { useState } from 'react';
import accountService from '../../services/account.service';
import './DepositPage.css'
export default function DepositPage() {
    const [amount, setAmount] = useState('');
    const [message, setMessage] = useState();

    const handleDeposit = async () => {
        try {
            const updated = await accountService.deposit(Number(amount));
            setMessage(`Deposited ₹${amount}. New balance: ₹${updated.balance.toFixed(2)}`);
            setAmount('');
        } catch (err) {
            setMessage(`Error: ${err.response?.data || err.message}`);
        }
    };

    return (
        <div className="deposit-container">
            <h2 className="deposit-heading">Deposit Funds</h2>
            <input
                className="deposit-input"
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
            />
            <button
                className="deposit-button"
                onClick={handleDeposit}
                disabled={!amount}>Deposit</button>
            {message && <p className="deposit-message">{message}</p>}
        </div>
    );
}
