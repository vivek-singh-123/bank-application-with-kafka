// src/pages/admin/BehaviorAdmin.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function BehaviorAdmin() {
  const [anomalies, setAnomalies] = useState([]);

  useEffect(() => {
    axios.get('/api/behavior/anomalies')
      .then(res => setAnomalies(res.data))
      .catch(err => console.error('Fetch anomalies failed', err));
  }, []);

  // Prepare chart data
  const labels = anomalies.map(a =>
    new Date(a.timestamp).toLocaleString()
  );
  const data = {
    labels,
    datasets: [{
      label: 'Deviation Score',
      data: anomalies.map(a => a.score),
      tension: 0.3,
      fill: false
    }]
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Behavioral Anomalies</h2>

      <div style={{ maxWidth: 800, margin: '1rem auto' }}>
        <Line data={data} />
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ borderBottom: '1px solid #ccc', padding: '0.5rem' }}>User ID</th>
            <th style={{ borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Time</th>
            <th style={{ borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Score</th>
            <th style={{ borderBottom: '1px solid #ccc', padding: '0.5rem' }}>Details</th>
          </tr>
        </thead>
        <tbody>
          {anomalies.map(a => (
            <tr key={a.id}>
              <td style={{ padding: '0.5rem', textAlign: 'center' }}>{a.userId}</td>
              <td style={{ padding: '0.5rem', textAlign: 'center' }}>
                {new Date(a.timestamp).toLocaleString()}
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center' }}>{a.score}</td>
              <td style={{ padding: '0.5rem', textAlign: 'center' }}>{a.details}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
