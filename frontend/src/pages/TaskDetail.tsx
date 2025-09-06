import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProject } from '../context/ProjectContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const TaskDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { tasks, projects } = useProject();

  const task = tasks.find(t => t.id === id);
  const project = task ? projects.find(p => p.id === task.projectId) : null;

  if (!task) {
    return (
      <div className="space-y-6">
        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-900">Task not found</h2>
          <p className="text-gray-600 mt-2">The task you are looking for does not exist.</p>
          <div className="mt-4">
            <Link to="/tasks" className="btn-primary">Back to Tasks</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{task.title}</h1>
            <p className="text-gray-600 mt-1">{task.description || 'No description provided.'}</p>
          </div>
          <Link to="/tasks" className="btn-secondary">Back</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="card">
            <p className="text-sm text-gray-600">Status</p>
            <p className="text-lg font-semibold capitalize">{task.status.replace('_', ' ')}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600">Priority</p>
            <p className="text-lg font-semibold capitalize">{task.priority}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600">Project</p>
            <p className="text-lg font-semibold">{project?.name || 'Unknown Project'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
