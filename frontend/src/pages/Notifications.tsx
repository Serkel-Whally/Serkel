import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

interface NotificationSettings {
  email: {
    projectUpdates: boolean;
    taskAssignments: boolean;
    comments: boolean;
    mentions: boolean;
    deadlines: boolean;
    weeklyDigest: boolean;
    marketing: boolean;
  };
  inApp: {
    showIndicator: boolean;
    playSound: boolean;
    desktopNotifications: boolean;
    mobilePush: boolean;
  };
  frequency: {
    immediate: boolean;
    daily: boolean;
    weekly: boolean;
    never: boolean;
  };
}

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

const Notifications: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('settings');
  const [settings, setSettings] = useState<NotificationSettings>({
    email: {
      projectUpdates: true,
      taskAssignments: true,
      comments: true,
      mentions: true,
      deadlines: true,
      weeklyDigest: false,
      marketing: false
    },
    inApp: {
      showIndicator: true,
      playSound: false,
      desktopNotifications: true,
      mobilePush: true
    },
    frequency: {
      immediate: true,
      daily: false,
      weekly: false,
      never: false
    }
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'info',
      title: 'New Project Created',
      message: 'Project "Website Redesign" has been created successfully',
      timestamp: new Date().toISOString(),
      read: false,
      actionUrl: '/projects'
    },
    {
      id: '2',
      type: 'success',
      title: 'Task Completed',
      message: 'Task "Design Homepage Layout" has been marked as completed',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: false,
      actionUrl: '/tasks'
    },
    {
      id: '3',
      type: 'warning',
      title: 'Deadline Approaching',
      message: 'Project "Mobile App" deadline is in 2 days',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: true,
      actionUrl: '/projects'
    },
    {
      id: '4',
      type: 'info',
      title: 'New Comment',
      message: 'John Doe commented on task "Update API Documentation"',
      timestamp: new Date(Date.now() - 10800000).toISOString(),
      read: true,
      actionUrl: '/tasks'
    },
    {
      id: '5',
      type: 'success',
      title: 'Team Member Added',
      message: 'Sarah Wilson has been added to project "E-commerce Platform"',
      timestamp: new Date(Date.now() - 14400000).toISOString(),
      read: true,
      actionUrl: '/team'
    }
  ]);

  // Load settings from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem('nexusflow-notification-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Failed to parse saved notification settings:', error);
      }
    }
  }, []);

  const handleEmailSettingChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      email: {
        ...prev.email,
        [field]: value
      }
    }));
  };

  const handleInAppSettingChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      inApp: {
        ...prev.inApp,
        [field]: value
      }
    }));
  };

  const handleFrequencyChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      frequency: {
        immediate: false,
        daily: false,
        weekly: false,
        never: false,
        [field]: value
      }
    }));
  };

  const saveSettings = async () => {
    setLoading(true);
    try {
      localStorage.setItem('nexusflow-notification-settings', JSON.stringify(settings));
      toast.success('Notification settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save notification settings');
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === id 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notification => ({ ...notification, read: true }))
    );
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
    toast.success('Notification deleted');
  };

  const clearAllNotifications = () => {
    if (window.confirm('Are you sure you want to clear all notifications?')) {
      setNotifications([]);
      toast.success('All notifications cleared');
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const tabs = [
    { id: 'settings', name: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
    { id: 'history', name: 'History', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        {activeTab === 'history' && (
          <div className="flex items-center space-x-2">
            <button
              onClick={markAllAsRead}
              className="btn-secondary text-sm"
              disabled={unreadCount === 0}
            >
              Mark All Read
            </button>
            <button
              onClick={clearAllNotifications}
              className="btn-ghost text-red-600 hover:text-red-700 text-sm"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center`}
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={tab.icon} />
              </svg>
              {tab.name}
              {tab.id === 'history' && unreadCount > 0 && (
                <span className="ml-2 bg-primary-500 text-white text-xs rounded-full px-2 py-1">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          {/* Email Notifications */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Email Notifications</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Project updates</span>
                  <p className="text-sm text-gray-500">When projects are created, updated, or completed</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.email.projectUpdates}
                  onChange={(e) => handleEmailSettingChange('projectUpdates', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Task assignments</span>
                  <p className="text-sm text-gray-500">When you're assigned to new tasks</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.email.taskAssignments}
                  onChange={(e) => handleEmailSettingChange('taskAssignments', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Comments and mentions</span>
                  <p className="text-sm text-gray-500">When someone comments or mentions you</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.email.comments}
                  onChange={(e) => handleEmailSettingChange('comments', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Deadline reminders</span>
                  <p className="text-sm text-gray-500">When tasks or projects are approaching deadlines</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.email.deadlines}
                  onChange={(e) => handleEmailSettingChange('deadlines', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Weekly digest</span>
                  <p className="text-sm text-gray-500">Weekly summary of project activity</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.email.weeklyDigest}
                  onChange={(e) => handleEmailSettingChange('weeklyDigest', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Marketing emails</span>
                  <p className="text-sm text-gray-500">Product updates and promotional content</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.email.marketing}
                  onChange={(e) => handleEmailSettingChange('marketing', e.target.checked)}
                />
              </label>
            </div>
          </div>

          {/* In-App Notifications */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">In-App Notifications</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Show unread indicator</span>
                  <p className="text-sm text-gray-500">Display notification count in the header</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.inApp.showIndicator}
                  onChange={(e) => handleInAppSettingChange('showIndicator', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Play sound on new notification</span>
                  <p className="text-sm text-gray-500">Audio alert for new notifications</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.inApp.playSound}
                  onChange={(e) => handleInAppSettingChange('playSound', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Desktop notifications</span>
                  <p className="text-sm text-gray-500">Show browser notifications when app is not focused</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.inApp.desktopNotifications}
                  onChange={(e) => handleInAppSettingChange('desktopNotifications', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Mobile push notifications</span>
                  <p className="text-sm text-gray-500">Push notifications on mobile devices</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.inApp.mobilePush}
                  onChange={(e) => handleInAppSettingChange('mobilePush', e.target.checked)}
                />
              </label>
            </div>
          </div>

          {/* Notification Frequency */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Notification Frequency</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Immediate</span>
                  <p className="text-sm text-gray-500">Send notifications as soon as they occur</p>
                </div>
                <input 
                  type="radio" 
                  name="frequency"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  checked={settings.frequency.immediate}
                  onChange={() => handleFrequencyChange('immediate', true)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Daily digest</span>
                  <p className="text-sm text-gray-500">Send a daily summary of all notifications</p>
                </div>
                <input 
                  type="radio" 
                  name="frequency"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  checked={settings.frequency.daily}
                  onChange={() => handleFrequencyChange('daily', true)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Weekly digest</span>
                  <p className="text-sm text-gray-500">Send a weekly summary of all notifications</p>
                </div>
                <input 
                  type="radio" 
                  name="frequency"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  checked={settings.frequency.weekly}
                  onChange={() => handleFrequencyChange('weekly', true)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700">Never</span>
                  <p className="text-sm text-gray-500">Disable all email notifications</p>
                </div>
                <input 
                  type="radio" 
                  name="frequency"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  checked={settings.frequency.never}
                  onChange={() => handleFrequencyChange('never', true)}
                />
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              className="btn-primary" 
              onClick={saveSettings}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Notification Settings'}
            </button>
          </div>
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4.828 7l2.586 2.586a2 2 0 002.828 0L12 7H4.828z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No notifications</h3>
              <p className="mt-1 text-sm text-gray-500">
                You're all caught up! New notifications will appear here.
              </p>
            </div>
          ) : (
            notifications.map((notification) => (
              <div
                key={notification.id}
                className={`card ${!notification.read ? 'bg-blue-50 border-blue-200' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className={`h-2 w-2 rounded-full mt-2 ${
                      notification.type === 'info' ? 'bg-blue-500' :
                      notification.type === 'success' ? 'bg-green-500' :
                      notification.type === 'warning' ? 'bg-yellow-500' :
                      'bg-red-500'
                    }`} />
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-900">{notification.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="text-xs text-blue-600 hover:text-blue-800"
                      >
                        Mark as read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className="text-xs text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
