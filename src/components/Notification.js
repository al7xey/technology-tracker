import React, { useState, useEffect } from 'react';
import './Notification.css';

let notificationId = 0;
const notifications = [];
const listeners = [];

const notify = (message, type = 'info') => {
  const id = notificationId++;
  const notification = { id, message, type };
  notifications.push(notification);
  listeners.forEach(listener => listener([...notifications]));
  
  setTimeout(() => {
    const index = notifications.findIndex(n => n.id === id);
    if (index > -1) {
      notifications.splice(index, 1);
      listeners.forEach(listener => listener([...notifications]));
    }
  }, 3000);
  
  return id;
};

export const useNotifications = () => {
  const [notifs, setNotifs] = useState([]);
  
  useEffect(() => {
    listeners.push(setNotifs);
    setNotifs([...notifications]);
    
    return () => {
      const index = listeners.indexOf(setNotifs);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    };
  }, []);
  
  return notifs;
};

export const NotificationContainer = () => {
  const notifications = useNotifications();
  
  if (notifications.length === 0) return null;
  
  return (
    <div className="notification-container">
      {notifications.map(notif => (
        <div key={notif.id} className={`notification notification-${notif.type}`}>
          <span className="notification-message">{notif.message}</span>
        </div>
      ))}
    </div>
  );
};

export default notify;

