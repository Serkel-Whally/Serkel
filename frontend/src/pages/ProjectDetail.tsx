import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

interface ProjectDetailData {
  id: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  startDate: string;
  endDate: string;
  budget: number;
  spent: number;
  progress: number;
  client: {
    id: string;
    name: string;
    email: string;
    avatar: string;
  };
  team: Array<{
    id: string;
    name: string;
    email: string;
    avatar: string;
    role: string;
  }>;
  tasks: Array<{
    id: string;
    title: string;
    status: string;
    priority: string;
    assignee: string;
    dueDate: string;
  }>;
  timeEntries: Array<{
    id: string;
    user: string;
    task: string;
    duration: number;
    date: string;
  }>;
  files: Array<{
    id: string;
    name: string;
    size: number;
    type: string;
    uploadedBy: string;
    uploadedAt: string;
  }>;
  comments: Array<{
    id: string;
    user: string;
    content: string;
    createdAt: string;
  }>;
}

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { projects, updateProject, deleteProject } = useProject();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);

  const [project, setProject] = useState<ProjectDetailData | null>(null);

  // Load project data
  useEffect(() => {
    if (id) {
      // In a real app, you'd fetch from the API
      // For now, we'll use mock data
      setProject({
        id: id,
        name: 'Website Redesign',
        description: 'Complete redesign of the company website with modern UI/UX and improved performance.',
        status: 'ACTIVE',
        priority: 'HIGH',
        startDate: '2024-01-01',
        endDate: '2024-03-31',
        budget: 50000,
        spent: 32000,
        progress: 65,
        client: {
          id: 'client-1',
          name: 'Acme Corp',
          email: 'contact@acmecorp.com',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face'
        },
        team: [
          {
            id: 'user-1',
            name: 'John Doe',
            email: 'john@example.com',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
            role: 'Project Manager'
          },
          {
            id: 'user-2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
            role: 'Designer'
          },
          {
            id: 'user-3',
            name: 'Mike Johnson',
            email: 'mike@example.com',
            avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
            role: 'Developer'
          }
        ],
        tasks: [
          {
            id: 'task-1',
            title: 'Design Homepage Layout',
            status: 'DONE',
            priority: 'HIGH',
            assignee: 'Jane Smith',
            dueDate: '2024-01-15'
          },
          {
            id: 'task-2',
            title: 'Implement Responsive Design',
            status: 'IN_PROGRESS',
            priority: 'HIGH',
            assignee: 'Mike Johnson',
            dueDate: '2024-02-01'
          },
          {
            id: 'task-3',
            title: 'Content Migration',
            status: 'TODO',
            priority: 'MEDIUM',
            assignee: 'John Doe',
            dueDate: '2024-02-15'
          }
        ],
        timeEntries: [
          {
            id: 'time-1',
            user: 'Jane Smith',
            task: 'Design Homepage Layout',
            duration: 8,
            date: '2024-01-10'
          },
          {
            id: 'time-2',
            user: 'Mike Johnson',
            task: 'Implement Responsive Design',
            duration: 12,
            date: '2024-01-12'
          }
        ],
        files: [
          {
            id: 'file-1',
            name: 'design-mockups.fig',
            size: 2.5,
            type: 'Design',
            uploadedBy: 'Jane Smith',
            uploadedAt: '2024-01-08'
          },
          {
            id: 'file-2',
            name: 'requirements.pdf',
            size: 1.2,
            type: 'Document',
            uploadedBy: 'John Doe',
            uploadedAt: '2024-01-05'
          }
        ],
        comments: [
          {
            id: 'comment-1',
            user: 'Jane Smith',
            content: 'Initial design mockups are ready for review.',
            createdAt: '2024-01-08T10:30:00Z'
          },
          {
            id: 'comment-2',
            user: 'Mike Johnson',
            content: 'The responsive implementation is progressing well.',
            createdAt: '2024-01-12T14:20:00Z'
          }
        ]
      });
    }
  }, [id]);

  const handleStatusChange = async (newStatus: string) => {
    if (!project) return;
    
    setLoading(true);
    try {
      // In a real app, you'd call the API
      // await projectAPI.updateStatus(project.id, newStatus);
      
      setProject(prev => prev ? { ...prev, status: newStatus } : null);
      toast.success('Project status updated successfully');
    } catch (error) {
      toast.error('Failed to update project status');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!project) return;
    
    setLoading(true);
    try {
      // In a real app, you'd call the API
      // await projectAPI.delete(project.id);
      
      deleteProject(project.id);
      toast.success('Project deleted successfully');
      navigate('/projects');
    } catch (error) {
      toast.error('Failed to delete project');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'PLANNING': return 'bg-blue-100 text-blue-800';
      case 'ON_HOLD': return 'bg-yellow-100 text-yellow-800';
      case 'COMPLETED': return 'bg-gray-100 text-gray-800';
      case 'CANCELLED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      case 'URGENT': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
    { id: 'tasks', name: 'Tasks', icon: 'M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' },
    { id: 'team', name: 'Team', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z' },
    { id: 'files', name: 'Files', icon: 'M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { id: 'time', name: 'Time Tracking', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
  ];

  if (!project) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Loading project...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
          <p className="text-gray-600 mt-1">{project.description}</p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowEditModal(true)}
            className="btn-secondary"
          >
            Edit Project
          </button>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="btn-danger"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Status and Priority */}
      <div className="flex items-center space-x-4">
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(project.status)}`}>
          {project.status}
        </span>
        <span className={`px-3 py-1 text-sm font-medium rounded-full ${getPriorityColor(project.priority)}`}>
          {project.priority} Priority
        </span>
        <div className="flex items-center text-sm text-gray-600">
          <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-600">{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300" 
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Client Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Client Information</h3>
              <div className="flex items-center space-x-4">
                <img
                  src={project.client.avatar}
                  alt={project.client.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{project.client.name}</h4>
                  <p className="text-sm text-gray-600">{project.client.email}</p>
                </div>
              </div>
            </div>

            {/* Budget Information */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Budget & Spending</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Total Budget</p>
                  <p className="text-2xl font-bold text-gray-900">${project.budget.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Amount Spent</p>
                  <p className="text-2xl font-bold text-gray-900">${project.spent.toLocaleString()}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Budget Usage</span>
                  <span className="text-gray-900">{Math.round((project.spent / project.budget) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full" 
                    style={{ width: `${(project.spent / project.budget) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Recent Comments */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Comments</h3>
              <div className="space-y-4">
                {project.comments.map((comment) => (
                  <div key={comment.id} className="flex space-x-3">
                    <div className="h-8 w-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-600">
                        {comment.user.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-gray-900">{comment.user}</span>
                        <span className="text-sm text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700 mt-1">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full btn-primary">Add Task</button>
                <button className="w-full btn-secondary">Invite Team Member</button>
                <button className="w-full btn-secondary">Upload File</button>
                <button className="w-full btn-secondary">Start Timer</button>
              </div>
            </div>

            {/* Project Stats */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Project Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tasks</span>
                  <span className="font-medium">{project.tasks.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Team Members</span>
                  <span className="font-medium">{project.team.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Files</span>
                  <span className="font-medium">{project.files.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Time Logged</span>
                  <span className="font-medium">
                    {project.timeEntries.reduce((total, entry) => total + entry.duration, 0)}h
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tasks Tab */}
      {activeTab === 'tasks' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Project Tasks</h3>
            <button className="btn-primary">Add Task</button>
          </div>
          <div className="space-y-4">
            {project.tasks.map((task) => (
              <div key={task.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className={`h-3 w-3 rounded-full ${
                    task.status === 'DONE' ? 'bg-green-500' :
                    task.status === 'IN_PROGRESS' ? 'bg-yellow-500' :
                    'bg-gray-300'
                  }`}></div>
                  <div>
                    <h4 className="font-medium text-gray-900">{task.title}</h4>
                    <p className="text-sm text-gray-600">Assigned to {task.assignee}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className="text-sm text-gray-600">
                    Due {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Team Members</h3>
            <button 
              onClick={() => setShowTeamModal(true)}
              className="btn-primary"
            >
              Add Member
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.team.map((member) => (
              <div key={member.id} className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="h-10 w-10 rounded-full"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{member.name}</h4>
                  <p className="text-sm text-gray-600">{member.role}</p>
                  <p className="text-xs text-gray-500">{member.email}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Files Tab */}
      {activeTab === 'files' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Project Files</h3>
            <button className="btn-primary">Upload File</button>
          </div>
          <div className="space-y-4">
            {project.files.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="h-10 w-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <svg className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{file.name}</h4>
                    <p className="text-sm text-gray-600">
                      {file.size} MB • {file.type} • Uploaded by {file.uploadedBy}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    {new Date(file.uploadedAt).toLocaleDateString()}
                  </span>
                  <button className="text-primary-600 hover:text-primary-800 text-sm font-medium">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Time Tracking Tab */}
      {activeTab === 'time' && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Time Entries</h3>
            <button className="btn-primary">Log Time</button>
          </div>
          <div className="space-y-4">
            {project.timeEntries.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{entry.task}</h4>
                  <p className="text-sm text-gray-600">Logged by {entry.user}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">{entry.duration}h</p>
                  <p className="text-sm text-gray-600">
                    {new Date(entry.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Project</h3>
              <p className="text-sm text-gray-600 mb-6">
                Are you sure you want to delete this project? This action cannot be undone and will remove all associated tasks, files, and data.
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteProject}
                  className="btn-danger"
                  disabled={loading}
                >
                  {loading ? 'Deleting...' : 'Delete Project'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;