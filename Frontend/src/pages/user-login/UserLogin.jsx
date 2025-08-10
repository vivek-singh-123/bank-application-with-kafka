import React, { useState,useRef,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/auth.service';
import './UserLogin.css';

export default function UserLogin({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const formLoadTime = useRef(Date.now());
  const typingStart   = useRef(null);
  const [charCount, setCharCount] = useState(0);
  const mouseTrail    = useRef([]);

  useEffect(() => {
    formLoadTime.current = Date.now();
    typingStart.current = null;
    setCharCount(0);
    mouseTrail.current = [];
  }, []);

  const handleMouseMove = e => {
    mouseTrail.current.push({
      x: e.clientX,
      y: e.clientY,
      t: Date.now()
    });
  };
  const handleChange = e => {
    if (!typingStart.current) {
      typingStart.current = Date.now();
    }
    setCharCount(prev => prev + 1);

    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const now = Date.now();

    // 1) Response time (ms)
    const responseTime = now - formLoadTime.current;

    // 2) Typing speed (words per minute)
    const typingDurationMs = typingStart.current
      ? now - typingStart.current
      : 1;
    const wpm = (charCount / 5) / (typingDurationMs / 60000);

    // 3) Mouse movement speed (pixels/sec)
    let totalDist = 0;
    const events = mouseTrail.current;
    for (let i = 1; i < events.length; i++) {
      const dx = events[i].x - events[i - 1].x;
      const dy = events[i].y - events[i - 1].y;
      totalDist += Math.hypot(dx, dy);
    }
    const durationMs = events.length > 1
      ? events[events.length - 1].t - events[0].t
      : 1;
    const pxPerSec = (totalDist / durationMs) * 1000;

    // 4) Bucket mouse speed into a simple label
    let mouseLabel = 'normal';
    if (pxPerSec < 100) mouseLabel = 'slow';
    else if (pxPerSec > 1000) mouseLabel = 'fast';
    
    try {
      const data = await authService.login({
        ...form,
        responseTime,
        typingSpeed: wpm,
        mouseMovement: mouseLabel
      }); 
      if (data.firstLogin) {
        navigate('/reset-password', { state: { username: data.username } });
      } else {
        onLogin(data);
        navigate('/user-dashboard');
      }
    } catch {
      setMsg('Login failed.');
    }
  };

  return (
    <div className="login-card">
      <h2>Log In</h2>
      <form onSubmit={handleSubmit}>
        + <input
          name="username"
          placeholder="Username (e.g. cust1)"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit">Log In</button>
      </form>
      {msg && <p className="msg">{msg}</p>}
    </div>
  );
}
