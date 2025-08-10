import React, { useEffect, useState } from 'react';
import api from '../../services/api';             // your axios instance
import { Bar } from 'react-chartjs-2';
import './AdminDashBoard.css'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import adminService from "../../services/admin.service";


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    pendingKyc: 0,
    totalDeposits: 0,
    totalTransfers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/api/admin/stats')
       .then(res => {
         setStats(res.data);
         setLoading(false);
       })
       .catch(err => {
         console.error('Failed to load admin stats', err);
         setLoading(false);
       });
  }, []);

  const chartData = {
    labels: ['Users', 'Pending KYC', 'Deposits', 'Transfers'],
    datasets: [
      {
        label: 'Count / Amount',
        data: [
          stats.totalUsers,
          stats.pendingKyc,
          stats.totalDeposits,
          stats.totalTransfers
        ],
        backgroundColor: [
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 159, 64, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)'
        ],
        borderWidth: 1
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' },
      title: {
        display: true,
        text: 'Admin Metrics'
      }
    },
    scales: {
      y: { beginAtZero: true }
    }
  };

  if (loading) {
    return <div className="admin-dashboard">Loading stats…</div>;
  }

  return (
    <div className="admin-dashboard">
      <h2>Admin Dashboard</h2>

      <div className="stats-cards">
        <div className="card">
          <h3>Total Users</h3>
          <p>{stats.totalUsers}</p>
        </div>
        <div className="card">
          <h3>Pending KYC</h3>
          <p>{stats.pendingKyc}</p>
        </div>
        <div className="card">
          <h3>Total Deposits</h3>
          <p>₹{stats.totalDeposits}</p>
        </div>
        <div className="card">
          <h3>Total Transfers</h3>
          <p>₹{stats.totalTransfers}</p>
        </div>
      </div>

      <div className="stats-chart">
        <Bar data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}
