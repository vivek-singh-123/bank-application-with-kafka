import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // ← added
import notificationService from '../services/notification.service';
import './NotificationsDropdown.css';

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const [notifs, setNotifs] = useState([]);
  const navigate = useNavigate(); // ← added

  // Fetch notifications only when dropdown is open
  useEffect(() => {
    if (open) {
      notificationService
        .getNotifications()
        .then(res => setNotifs(res.data))
        .catch(console.error);
    }
  }, [open]);

  const unreadCount = notifs.filter(n => !n.read).length;

  const handleMarkRead = (id) => {
    notificationService.markAsRead(id)
      .then(() => {
        setNotifs(prev =>
          prev.map(n => n.id === id ? { ...n, read: true } : n)
        );
      })
      .catch(console.error);
  };

  const handleViewAll = () => {
    setOpen(false); // close dropdown
    navigate('/notifications'); // redirect to full page
  };

  return (
    <div className="notifications-container">
      <div
        className="bell-icon"
        onClick={() => setOpen(o => !o)}
      >
        🔔
        {unreadCount > 0 && (
          <span className="badge">{unreadCount}</span>
        )}
      </div>

      {open && (
        <div className="notifications-dropdown">
          {notifs.length === 0 && (
            <div className="no-notifs">No notifications</div>
          )}
          {notifs.map(n => (
            <div
              key={n.id}
              className={`notif-item ${n.read ? 'read' : 'unread'}`}
              onClick={() => handleMarkRead(n.id)}
            >
              <div className="notif-message">{n.content}</div>
              <div className="notif-time">
                {new Date(n.createdAt).toLocaleString()}
              </div>
            </div>
          ))}

          {/* View All button */}
          <div className="notif-footer">
            <button className="view-all-btn" onClick={handleViewAll}>
              View All Notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
