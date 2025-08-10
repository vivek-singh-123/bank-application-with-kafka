import React, { useState } from 'react';
import './UserDashboard.css';
import VoiceInput from '../../components/voice/VoiceInput';
import api from '../../services/api';

export default function UserDashboard({ user }) {
  const [transcript, setTranscript] = useState('');
  const [reply, setReply] = useState('');

  // Called when VoiceInput emits final text
  const handleVoiceResult = async text => {
    setTranscript(text);
    try {
      const res = await api.post('/api/voice/interpret', { text });
      setReply(res.data.reply);
    } catch (err) {
      console.error(err);
      setReply('Sorry, I could not process that.');
    }
  };
  return (
    <>
    
    <div className="dash-card">
      <h2>Welcome, {user.username}!</h2>
      <p>Your email: <strong>{user.email}</strong></p>
      <p>Your roles: <strong>{user.roles.join(', ')}</strong></p>
      <p>Please explore your dashboard or log out when you’re done.</p>
    </div>

    <div>
      <VoiceInput onResult={handleVoiceResult} />
      {transcript && (
        <p><strong>You said:</strong> {transcript}</p>
      )}
      {reply && (
        <p><strong>Assistant:</strong> {reply}</p>
      )}
    </div>


    </>
    
  );
}
