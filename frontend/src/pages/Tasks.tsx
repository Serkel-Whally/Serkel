import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import TaskCard from '../components/ui/TaskCard';
import TimeTracker from '../components/ui/TimeTracker';

const Tasks: React.FC = () => {
  const { tasks, projects, addTask, updateTask } = useProject();
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState('all');
  const navigate = useNavigate();

  // Add some sample tasks on first load
  useEffect(() => {
    if (tasks.length === 0 && projects.length > 0) {
      // Add sample tasks
      addTask({
        title: 'Design Homepage Layout',
        description: 'Create wireframes and mockups for the new homepage design',
        projectId: projects[0]?.id || '',
        status: 'in_progress',
        priority: 'high',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedHours: 8,
        assignee: {
          id: '1',
          name: 'John Doe',
          avatar: ''
        }
      });

      addTask({
        title: 'Implement User Authentication',
        description: 'Set up login and registration functionality',
        projectId: projects[0]?.id || '',
        status: 'todo',
        priority: 'medium',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedHours: 12,
        assignee: {
          id: '2',
          name: 'Jane Smith',
          avatar: ''
        }
      });

      addTask({
        title: 'Mobile App UI Design',
        description: 'Design the mobile interface for the app',
        projectId: projects[1]?.id || '',
        status: 'todo',
        priority: 'low',
        dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
        estimatedHours: 16
      });
    }
  }, [tasks.length, projects.length, addTask]);

  const filteredTasks = tasks.filter(task => {
    if (filter !== 'all' && task.status !== filter) return false;
    if (selectedProject !== 'all' && task.projectId !== selectedProject) return false;
    return true;
  });

  const getStatusCounts = () => {
    return {
      all: tasks.length,
      todo: tasks.filter(t => t.status === 'todo').length,
      in_progress: tasks.filter(t => t.status === 'in_progress').length,
      review: tasks.filter(t => t.status === 'review').length,
      done: tasks.filter(t => t.status === 'done').length
    };
  };

  const statusCounts = getStatusCounts();

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <p className="text-gray-600 mt-1">Manage and track all your tasks</p>
        </div>
        <button 
          onClick={() => navigate('/kanban')}
          className="btn-primary"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Task
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Time Tracker */}
        <div className="lg:col-span-1">
          <TimeTracker onTimeEntry={(entry) => {
            console.log('Time entry saved:', entry);
            // TODO: Save to backend
          }} />
        </div>

        {/* Tasks Content */}
        <div className="lg:col-span-3">
          {/* Filters */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-4 mb-4">
              {[
                { key: 'all', label: 'All Tasks', count: statusCounts.all },
                { key: 'todo', label: 'To Do', count: statusCounts.todo },
                { key: 'in_progress', label: 'In Progress', count: statusCounts.in_progress },
                { key: 'review', label: 'Review', count: statusCounts.review },
                { key: 'done', label: 'Done', count: statusCounts.done }
              ].map(({ key, label, count }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === key
                      ? 'bg-primary-100 text-primary-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {label} ({count})
                </button>
              ))}
            </div>

            {/* Project Filter */}
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-gray-700">Project:</label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="input w-48"
              >
                <option value="all">All Projects</option>
                {projects.map(project => (
                  <option key={project.id} value={project.id}>
                    {project.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tasks Grid */}
          {filteredTasks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  onStatusChange={(status) => {
                    updateTask(task.id, { status: status as 'todo' | 'in_progress' | 'review' | 'done' });
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No tasks found</h3>
              <p className="mt-1 text-sm text-gray-500">
                {filter === 'all' 
                  ? 'Get started by creating a new task.' 
                  : `No tasks with status "${filter.replace('_', ' ')}" found.`
                }
              </p>
              <div className="mt-6">
                <button className="btn-primary">
                  <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  New Task
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Tasks;
