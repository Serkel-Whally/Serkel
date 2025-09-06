import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

interface SettingsData {
  appearance: {
    theme: 'light' | 'dark' | 'system';
    locale: string;
    timezone: string;
  };
  privacy: {
    profileDiscoverable: boolean;
    emailNotifications: boolean;
    marketingEmails: boolean;
    dataSharing: boolean;
  };
  notifications: {
    projectUpdates: boolean;
    taskAssignments: boolean;
    comments: boolean;
    mentions: boolean;
    deadlines: boolean;
    weeklyDigest: boolean;
  };
  integrations: {
    slack: boolean;
    discord: boolean;
    email: boolean;
    webhook: boolean;
  };
}

const Settings: React.FC = () => {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('appearance');

  const [settings, setSettings] = useState<SettingsData>({
    appearance: {
      theme: theme,
      locale: 'en-US',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
    },
    privacy: {
      profileDiscoverable: true,
      emailNotifications: true,
      marketingEmails: false,
      dataSharing: false
    },
    notifications: {
      projectUpdates: true,
      taskAssignments: true,
      comments: true,
      mentions: true,
      deadlines: true,
      weeklyDigest: false
    },
    integrations: {
      slack: false,
      discord: false,
      email: true,
      webhook: false
    }
  });

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('nexusflow-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Failed to parse saved settings:', error);
      }
    }
  }, []);

  const handleAppearanceChange = (field: string, value: any) => {
    if (field === 'theme') {
      setTheme(value);
    }
    setSettings(prev => ({
      ...prev,
      appearance: {
        ...prev.appearance,
        [field]: value
      }
    }));
  };

  const handlePrivacyChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      privacy: {
        ...prev.privacy,
        [field]: value
      }
    }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [field]: value
      }
    }));
  };

  const handleIntegrationChange = (field: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        [field]: value
      }
    }));
  };

  const saveSettings = async (section: string) => {
    setLoading(true);
    try {
      // Save to localStorage
      localStorage.setItem('nexusflow-settings', JSON.stringify(settings));
      
      // In a real app, you'd save to the backend
      // await settingsAPI.updateSettings(settings);
      
      toast.success(`${section} settings saved successfully!`);
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const resetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      localStorage.removeItem('nexusflow-settings');
      setTheme('system');
      setSettings({
        appearance: {
          theme: 'system',
          locale: 'en-US',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
        },
        privacy: {
          profileDiscoverable: true,
          emailNotifications: true,
          marketingEmails: false,
          dataSharing: false
        },
        notifications: {
          projectUpdates: true,
          taskAssignments: true,
          comments: true,
          mentions: true,
          deadlines: true,
          weeklyDigest: false
        },
        integrations: {
          slack: false,
          discord: false,
          email: true,
          webhook: false
        }
      });
      toast.success('Settings reset to default');
    }
  };

  const tabs = [
    { id: 'appearance', name: 'Appearance', icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z' },
    { id: 'privacy', name: 'Privacy', icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
    { id: 'notifications', name: 'Notifications', icon: 'M15 17h5l-5 5v-5zM4.828 7l2.586 2.586a2 2 0 002.828 0L12 7H4.828z' },
    { id: 'integrations', name: 'Integrations', icon: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <button
          onClick={resetSettings}
          className="btn-ghost text-red-600 hover:text-red-700"
        >
          Reset to Default
        </button>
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
            </button>
          ))}
        </nav>
      </div>

      {/* Appearance Settings */}
      {activeTab === 'appearance' && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Appearance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="label">Theme</label>
              <select 
                className="input" 
                value={theme} 
                onChange={(e) => handleAppearanceChange('theme', e.target.value)}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="system">System</option>
              </select>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Choose your preferred color scheme</p>
            </div>
            <div>
              <label className="label">Language</label>
              <select 
                className="input" 
                value={settings.appearance.locale} 
                onChange={(e) => handleAppearanceChange('locale', e.target.value)}
              >
                <option value="en-US">English (US)</option>
                <option value="en-GB">English (UK)</option>
                <option value="es-ES">Spanish</option>
                <option value="fr-FR">French</option>
                <option value="de-DE">German</option>
              </select>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Interface language</p>
            </div>
            <div>
              <label className="label">Timezone</label>
              <select 
                className="input" 
                value={settings.appearance.timezone} 
                onChange={(e) => handleAppearanceChange('timezone', e.target.value)}
              >
                <option value="UTC">UTC</option>
                <option value="America/New_York">Eastern Time</option>
                <option value="America/Chicago">Central Time</option>
                <option value="America/Denver">Mountain Time</option>
                <option value="America/Los_Angeles">Pacific Time</option>
                <option value="Europe/London">London</option>
                <option value="Europe/Paris">Paris</option>
                <option value="Asia/Tokyo">Tokyo</option>
              </select>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Time display format</p>
            </div>
          </div>
          <div className="mt-6">
            <button 
              className="btn-primary" 
              onClick={() => saveSettings('Appearance')}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Appearance Settings'}
            </button>
          </div>
        </div>
      )}

      {/* Privacy Settings */}
      {activeTab === 'privacy' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Privacy & Data</h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Make profile discoverable</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Allow other users to find your profile</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.privacy.profileDiscoverable}
                  onChange={(e) => handlePrivacyChange('profileDiscoverable', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Email notifications</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Receive important updates via email</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.privacy.emailNotifications}
                  onChange={(e) => handlePrivacyChange('emailNotifications', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Marketing emails</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Receive product updates and promotional content</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.privacy.marketingEmails}
                  onChange={(e) => handlePrivacyChange('marketingEmails', e.target.checked)}
                />
              </label>
              <label className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Data sharing</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Allow anonymous usage data to improve the product</p>
                </div>
                <input 
                  type="checkbox" 
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={settings.privacy.dataSharing}
                  onChange={(e) => handlePrivacyChange('dataSharing', e.target.checked)}
                />
              </label>
            </div>
            <div className="mt-6">
              <button 
                className="btn-primary" 
                onClick={() => saveSettings('Privacy')}
                disabled={loading}
              >
                {loading ? 'Saving...' : 'Save Privacy Settings'}
              </button>
            </div>
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Data Export & Deletion</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Export your data</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Download a copy of all your data</p>
                </div>
                <button className="btn-secondary">Export Data</button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Delete account</span>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Permanently delete your account and all data</p>
                </div>
                <button className="btn-danger">Delete Account</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notification Settings */}
      {activeTab === 'notifications' && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Notification Preferences</h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-gray-700">Project updates</span>
                <p className="text-sm text-gray-500">When projects are created, updated, or completed</p>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.notifications.projectUpdates}
                onChange={(e) => handleNotificationChange('projectUpdates', e.target.checked)}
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
                checked={settings.notifications.taskAssignments}
                onChange={(e) => handleNotificationChange('taskAssignments', e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-gray-700">Comments</span>
                <p className="text-sm text-gray-500">When someone comments on your tasks or projects</p>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.notifications.comments}
                onChange={(e) => handleNotificationChange('comments', e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between">
              <div>
                <span className="text-sm font-medium text-gray-700">Mentions</span>
                <p className="text-sm text-gray-500">When someone mentions you in comments</p>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.notifications.mentions}
                onChange={(e) => handleNotificationChange('mentions', e.target.checked)}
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
                checked={settings.notifications.deadlines}
                onChange={(e) => handleNotificationChange('deadlines', e.target.checked)}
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
                checked={settings.notifications.weeklyDigest}
                onChange={(e) => handleNotificationChange('weeklyDigest', e.target.checked)}
              />
            </label>
          </div>
          <div className="mt-6">
            <button 
              className="btn-primary" 
              onClick={() => saveSettings('Notifications')}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Notification Settings'}
            </button>
          </div>
        </div>
      )}

      {/* Integration Settings */}
      {activeTab === 'integrations' && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Integrations</h2>
          <div className="space-y-4">
            <label className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">S</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Slack</span>
                  <p className="text-sm text-gray-500">Get notifications in your Slack workspace</p>
                </div>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.integrations.slack}
                onChange={(e) => handleIntegrationChange('slack', e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-indigo-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">D</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Discord</span>
                  <p className="text-sm text-gray-500">Send updates to your Discord server</p>
                </div>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.integrations.discord}
                onChange={(e) => handleIntegrationChange('discord', e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">@</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Email</span>
                  <p className="text-sm text-gray-500">Send notifications via email</p>
                </div>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.integrations.email}
                onChange={(e) => handleIntegrationChange('email', e.target.checked)}
              />
            </label>
            <label className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="h-10 w-10 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold">W</span>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Webhook</span>
                  <p className="text-sm text-gray-500">Send data to external services via webhooks</p>
                </div>
              </div>
              <input 
                type="checkbox" 
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                checked={settings.integrations.webhook}
                onChange={(e) => handleIntegrationChange('webhook', e.target.checked)}
              />
            </label>
          </div>
          <div className="mt-6">
            <button 
              className="btn-primary" 
              onClick={() => saveSettings('Integrations')}
              disabled={loading}
            >
              {loading ? 'Saving...' : 'Save Integration Settings'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
