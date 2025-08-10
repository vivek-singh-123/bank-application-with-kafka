import React, { useEffect, useState } from 'react';
import kycService from '../../services/kyc.service';
import './KycReview.css';

export default function KycReview() {
  const [docs, setDocs] = useState([]);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    loadPending();
  }, []);

  const loadPending = () =>
    kycService.getPending()
      .then(res => setDocs(res.data))
      .catch(() => setDocs([]));

  const handleApprove = async id => {
    try {
      await kycService.approveDoc(id);
      setMsg(`Document ${id} approved.`);
      loadPending();
    } catch {
      setMsg('Approve failed.');
    }
  };

  const handleReject = async id => {
    try {
      await kycService.rejectDoc(id);
      setMsg(`Document ${id} rejected.`);
      loadPending();
    } catch {
      setMsg('Reject failed.');
    }
  };

  return (
    <div className="review-card">
      <h2>Pending KYC Documents</h2>
      {msg && <p className="review-msg">{msg}</p>}
      <table className="review-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Type</th>
            <th>Submitted At</th>
            <th>Preview</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {docs.length === 0 && (
            <tr><td colSpan="6">No pending documents.</td></tr>
          )}
          {docs.map(doc => (
            <tr key={doc.id}>
              <td>{doc.id}</td>
              <td>{doc.user?.username || doc.userId}</td>
              <td>{doc.type}</td>
              <td>{new Date(doc.submittedAt).toLocaleString()}</td>
              <td>
                <a href={`/api/kyc/files/${doc.id}`} target="_blank" rel="noopener noreferrer">
                  View
                </a>
              </td>
              <td>
                <button onClick={() => handleApprove(doc.id)}>Approve</button>
                <button onClick={() => handleReject(doc.id)}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
