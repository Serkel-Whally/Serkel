import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useProject } from '../../context/ProjectContext';
import NotificationCenter from '../ui/NotificationCenter';
import { Link, useNavigate } from 'react-router-dom';

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const { projects, tasks } = useProject();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  // Sample notifications
  const [notifications] = useState([
    {
      id: '1',
      type: 'info' as const,
      title: 'New Project Created',
      message: 'Project "Website Redesign" has been created successfully',
      timestamp: new Date().toISOString(),
      read: false,
                            actionUrl: '/dashboard/projects'
    },
    {
      id: '2',
      type: 'success' as const,
      title: 'Task Completed',
      message: 'Task "Design Homepage Layout" has been marked as completed',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: false,
                            actionUrl: '/dashboard/tasks'
    },
    {
      id: '3',
      type: 'warning' as const,
      title: 'Deadline Approaching',
      message: 'Project "Mobile App" deadline is in 2 days',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: true,
                            actionUrl: '/dashboard/projects'
    }
  ]);

  const [searchResults, setSearchResults] = useState<{
    projects: any[];
    tasks: any[];
    users: any[];
  }>({ projects: [], tasks: [], users: [] });
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Search in projects and tasks
      const projectResults = projects.filter(project => 
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (project.description && project.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      
      const taskResults = tasks.filter(task => 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()))
      );

      // Mock user search (in a real app, you'd search actual users)
      const userResults = [
        { id: 'user-1', name: 'John Doe', email: 'john@example.com', type: 'user' },
        { id: 'user-2', name: 'Jane Smith', email: 'jane@example.com', type: 'user' },
        { id: 'user-3', name: 'Mike Johnson', email: 'mike@example.com', type: 'user' }
      ].filter(user => 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
      );

      const results = {
        projects: projectResults.map(p => ({ ...p, type: 'project' })),
        tasks: taskResults.map(t => ({ ...t, type: 'task' })),
        users: userResults
      };

      setSearchResults(results);
      setShowSearchResults(true);

      // If there are results, show them; otherwise navigate to search page
      if (projectResults.length > 0 || taskResults.length > 0 || userResults.length > 0) {
        // Results will be shown in dropdown
      } else {
        navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      }
    }
  };

  const handleSearchResultClick = (result: any) => {
    setShowSearchResults(false);
    setSearchQuery('');
    
    switch (result.type) {
      case 'project':
        navigate(`/projects/${result.id}`);
        break;
      case 'task':
        navigate(`/tasks/${result.id}`);
        break;
      case 'user':
        navigate(`/team/${result.id}`);
        break;
      default:
        break;
    }
  };

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim().length > 0) {
      // Real-time search as user types
      const projectResults = projects.filter(project => 
        project.name.toLowerCase().includes(query.toLowerCase()) ||
        (project.description && project.description.toLowerCase().includes(query.toLowerCase()))
      );
      
      const taskResults = tasks.filter(task => 
        task.title.toLowerCase().includes(query.toLowerCase()) ||
        (task.description && task.description.toLowerCase().includes(query.toLowerCase()))
      );

      const userResults = [
        { id: 'user-1', name: 'John Doe', email: 'john@example.com', type: 'user' },
        { id: 'user-2', name: 'Jane Smith', email: 'jane@example.com', type: 'user' },
        { id: 'user-3', name: 'Mike Johnson', email: 'mike@example.com', type: 'user' }
      ].filter(user => 
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.email.toLowerCase().includes(query.toLowerCase())
      );

      setSearchResults({
        projects: projectResults.map(p => ({ ...p, type: 'project' })),
        tasks: taskResults.map(t => ({ ...t, type: 'task' })),
        users: userResults
      });
      setShowSearchResults(true);
    } else {
      setShowSearchResults(false);
    }
  };

  const handleMarkAsRead = (id: string) => {
    console.log('Mark notification as read:', id);
    // In a real app, this would update the notification state
  };

  const handleMarkAllAsRead = () => {
    console.log('Mark all notifications as read');
    // In a real app, this would update all notifications
  };

  const handleDeleteNotification = (id: string) => {
    console.log('Delete notification:', id);
    // In a real app, this would remove the notification
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Left side */}
        <div className="flex items-center">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <div className="ml-4 lg:ml-0 flex items-center space-x-3">
            <Link to="/dashboard" className="flex items-center space-x-2">
              <img src="/logo.svg" alt="NexusFlow" className="h-8 w-8" />
              <span className="text-xl font-bold text-gray-900">NexusFlow</span>
            </Link>
            <div className="hidden lg:block">
              <h1 className="text-lg font-semibold text-gray-900">Dashboard</h1>
              <p className="text-sm text-gray-500">Welcome back, {user?.name}</p>
            </div>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div ref={searchRef} className="hidden md:block relative">
            <form onSubmit={handleSearch} className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search projects, tasks, people..."
                value={searchQuery}
                onChange={handleSearchInputChange}
                onFocus={() => searchQuery.trim() && setShowSearchResults(true)}
                className="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </form>

            {/* Search Results Dropdown */}
            {showSearchResults && (searchResults.projects.length > 0 || searchResults.tasks.length > 0 || searchResults.users.length > 0) && (
              <div className="absolute z-50 w-80 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                <div className="py-1">
                  {/* Projects */}
                  {searchResults.projects.length > 0 && (
                    <div className="px-3 py-2">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Projects</div>
                      {searchResults.projects.slice(0, 3).map((project) => (
                        <button
                          key={project.id}
                          onClick={() => handleSearchResultClick(project)}
                          className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center space-x-3"
                        >
                          <div className="h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{project.name}</div>
                            <div className="text-sm text-gray-500 truncate">{project.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Tasks */}
                  {searchResults.tasks.length > 0 && (
                    <div className="px-3 py-2">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Tasks</div>
                      {searchResults.tasks.slice(0, 3).map((task) => (
                        <button
                          key={task.id}
                          onClick={() => handleSearchResultClick(task)}
                          className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center space-x-3"
                        >
                          <div className="h-8 w-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                            </svg>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{task.title}</div>
                            <div className="text-sm text-gray-500 truncate">{task.status.replace('_', ' ')}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Users */}
                  {searchResults.users.length > 0 && (
                    <div className="px-3 py-2">
                      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">People</div>
                      {searchResults.users.slice(0, 3).map((user) => (
                        <button
                          key={user.id}
                          onClick={() => handleSearchResultClick(user)}
                          className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center space-x-3"
                        >
                          <div className="h-8 w-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-purple-600">
                              {user.name.split(' ').map((n: string) => n[0]).join('')}
                            </span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-gray-900 truncate">{user.name}</div>
                            <div className="text-sm text-gray-500 truncate">{user.email}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* View All Results */}
                  {(searchResults.projects.length > 3 || searchResults.tasks.length > 3 || searchResults.users.length > 3) && (
                    <div className="border-t border-gray-100">
                      <button
                        onClick={() => navigate(`/search?q=${encodeURIComponent(searchQuery)}`)}
                        className="w-full text-left px-3 py-2 text-sm text-primary-600 hover:bg-gray-50"
                      >
                        View all results for "{searchQuery}"
                      </button>
                    </div>
                  )}
            </div>
              </div>
            )}
          </div>

          {/* Notifications */}
          <NotificationCenter
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onDelete={handleDeleteNotification}
          />

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100"
            >
              <div className="h-8 w-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.name?.charAt(0)}
                </span>
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
              </div>
              <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50">
                <Link to="/dashboard/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Profile
                </Link>
                <Link to="/dashboard/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Settings
                </Link>
                <Link to="/dashboard/notifications" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Notifications
                </Link>
                <Link to="/dashboard/billing" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                  Billing
                </Link>
                <hr className="my-1" />
                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
