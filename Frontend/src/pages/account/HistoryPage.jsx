import React, { useState, useEffect } from 'react';
import accountService from '../../services/account.service';
import './HistoryPage.css'

export default function HistoryPage() {
  const [page, setPage] = useState(0);
  const [txPage, setTxPage] = useState({ content: [], totalPages: 0 });
  const [error, setError] = useState();

  const loadPage = (p) => {
    accountService.getTransactions(p, 10)
      .then(data => setTxPage(data))
      .catch(err => setError(err.message));
  };

  useEffect(() => loadPage(page), [page]);

  if (error) return <p className="error">Error: {error}</p>;
  if (!txPage.content) return <p>Loading…</p>;

  return (
    <div className="history-container">
      <h2 className="history-heading">Transaction History</h2>
      <table className="history-table">
        <thead>
          <tr>
            <th>When</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {txPage.content.map(tx => (
            <tr key={tx.id}>
              <td>{new Date(tx.timestamp).toLocaleString()}</td>
              <td>{tx.type}</td>
              <td>₹{tx.amount.toFixed(2)}</td>
              <td>{tx.description}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => setPage(p => Math.max(p-1,0))} disabled={page===0}>
          Previous
        </button>
        <span>Page {page+1} of {txPage.totalPages}</span>
        <button onClick={() => setPage(p => Math.min(p+1, txPage.totalPages-1))}
                disabled={page+1 >= txPage.totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}
