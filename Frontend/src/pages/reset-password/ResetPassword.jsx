import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import authService from '../../services/auth.service';
import './ResetPassword.css';

export default function ResetPassword() {
  const loc = useLocation();
  const navigate = useNavigate();
  const username = loc.state?.username || '';
  const [newPwd, setNewPwd] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await authService.changePassword({ username, newPassword: newPwd });
      setMsg('Password changed! Redirecting...');
      setTimeout(() => navigate('/user-login'), 1500);
    } catch {
      setMsg('Failed to change password.');
    }
  };

  return (
    <div className="reset-card">
      <h2>Set New Password</h2>
      <p>for <strong>{username}</strong></p>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          placeholder="New password"
          value={newPwd}
          onChange={e => setNewPwd(e.target.value)}
          required
        />
        <button type="submit">Change Password</button>
      </form>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
