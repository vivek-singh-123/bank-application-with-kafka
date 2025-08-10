import React, { useState, useEffect } from 'react';
import './NotificationsPage.css';
import notificationService from '../../services/notification.service';

export default function NotificationsPage() {
  const [notifs, setNotifs] = useState([]);

  useEffect(() => {
    notificationService
      .getNotifications()
      .then(res => setNotifs(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="notifications-page">
      <h2>My Notifications</h2>
      {notifs.length === 0 ? (
        <p>You have no notifications.</p>
      ) : (
        <ul className="notif-list">
          {notifs.map(n => (
            <li key={n.id} className={n.read ? 'read' : 'unread'}>
              <div className="notif-content">{n.content}</div>
              <div className="notif-time">
                {new Date(n.createdAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
