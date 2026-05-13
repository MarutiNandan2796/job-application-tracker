'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Notification {
  id: string;
  type: 'interview' | 'deadline' | 'followup' | 'response' | 'general';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  actionUrl?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'interview',
      title: 'Interview Reminder',
      message: 'Technical interview with TechCorp in 2 hours',
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      isRead: false,
      actionUrl: '/calendar'
    },
    {
      id: '2',
      type: 'deadline',
      title: 'Application Deadline',
      message: 'Application for Software Engineer at StartupXYZ expires tomorrow',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      isRead: false,
      actionUrl: '/jobs'
    },
    {
      id: '3',
      type: 'response',
      title: 'New Response',
      message: 'You received a response from DataCorp regarding your application',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
      isRead: false,
      actionUrl: '/jobs'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const addNotification = (newNotification: Omit<Notification, 'id' | 'timestamp' | 'isRead'>) => {
    const notification: Notification = {
      ...newNotification,
      id: Date.now().toString(),
      timestamp: new Date(),
      isRead: false
    };
    setNotifications(prev => [notification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Simulate receiving new notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly add new notifications for demo
      if (Math.random() > 0.95) { // 5% chance every interval
        const demoNotifications = [
          {
            type: 'response' as const,
            title: 'New Message',
            message: 'You have a new message from a recruiter',
            actionUrl: '/jobs'
          },
          {
            type: 'followup' as const,
            title: 'Follow-up Reminder',
            message: 'Time to follow up on your application',
            actionUrl: '/jobs'
          }
        ];
        const randomNotification = demoNotifications[Math.floor(Math.random() * demoNotifications.length)];
        addNotification(randomNotification);
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      removeNotification
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}