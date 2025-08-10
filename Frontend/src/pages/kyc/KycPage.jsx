// src/pages/kyc/KycPage.jsx
import React, { useEffect, useState } from 'react';
import kycService from '../../services/kyc.service';
import './KycPage.css';

export default function KycPage() {
  const [type, setType] = useState('Aadhaar');
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [docs, setDocs] = useState([]);
  const [msg, setMsg] = useState('');

  // Load existing documents on mount
  useEffect(() => {
    loadDocs();
  }, []);

  const loadDocs = () => {
    kycService.getMyDocs()
      .then(res => setDocs(res.data))
      .catch(() => setDocs([]));
  };

  const handleFileChange = e => {
    const f = e.target.files[0];
    setFile(f);
    setPreviewUrl(f ? URL.createObjectURL(f) : '');
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!file) {
      setMsg('Please select a file first.');
      return;
    }
    try {
      await kycService.uploadDocument(type, file);
      setMsg('Uploaded!'); 
      setFile(null); 
      setPreviewUrl(''); 
      loadDocs();
    } catch {
      setMsg('Upload failed.');
    }
  };

  return (
    <div className="kyc-card">
      <h2>KYC Document Upload</h2>

      <form onSubmit={handleSubmit} className="kyc-form">
        <label>
          Document Type
          <select value={type} onChange={e => setType(e.target.value)}>
            <option value="Aadhaar">Aadhaar</option>
            <option value="PAN">PAN</option>
            <option value="Passport">Passport</option>
          </select>
        </label>

        <label>
          Choose File
          <input type="file" accept="image/*,application/pdf" onChange={handleFileChange} />
        </label>

        {previewUrl && (
          <div className="kyc-preview">
            {file.type.startsWith('image/') 
              ? <img src={previewUrl} alt="preview" />
              : <p>{file.name}</p>
            }
          </div>
        )}

        <button type="submit">Submit for Approval</button>
      </form>

      {msg && <p className="kyc-msg">{msg}</p>}

      <hr/>

      <h3>Your Documents</h3>
      <ul className="kyc-list">
        {docs.map(doc => (
          <li key={doc.id}>
            <strong>{doc.type}</strong> &mdash; {new Date(doc.submittedAt).toLocaleString()}  
            &mdash; <em>{doc.status}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}
