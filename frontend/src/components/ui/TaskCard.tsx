import React from 'react';
import { Task } from '../../context/ProjectContext';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  onStatusChange?: (status: string) => void;
  compact?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, onStatusChange, compact = false }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'bg-success-100 text-success-800';
      case 'in_progress':
        return 'bg-primary-100 text-primary-800';
      case 'review':
        return 'bg-warning-100 text-warning-800';
      case 'todo':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-danger-500';
      case 'high':
        return 'bg-warning-500';
      case 'medium':
        return 'bg-primary-500';
      case 'low':
        return 'bg-success-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div 
      className={`card-hover cursor-pointer ${isOverdue ? 'border-l-4 border-danger-500' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h4 className="text-base font-medium text-gray-900 mb-1">
            {task.title}
          </h4>
          {task.description && (
            <p className="text-sm text-gray-600 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <span className={`badge ${getStatusColor(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
          <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`} 
               title={`${task.priority} priority`} />
        </div>
      </div>

      {/* Task details */}
      <div className="space-y-2 text-sm text-gray-600">
        {task.assignee && (
          <div className="flex items-center justify-between">
            <span>Assigned to</span>
            <div className="flex items-center space-x-2">
              <div className="h-6 w-6 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-medium">
                {task.assignee.name.charAt(0)}
              </div>
              <span className="font-medium">{task.assignee.name}</span>
            </div>
          </div>
        )}
        
        {task.dueDate && (
          <div className="flex items-center justify-between">
            <span>Due Date</span>
            <span className={`font-medium ${isOverdue ? 'text-danger-600' : ''}`}>
              {formatDate(task.dueDate)}
            </span>
          </div>
        )}

        {(task.estimatedHours || task.actualHours) && (
          <div className="flex items-center justify-between">
            <span>Time</span>
            <span className="font-medium">
              {task.actualHours || 0}h / {task.estimatedHours || 0}h
            </span>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="mt-4 pt-3 border-t border-gray-200 flex items-center justify-between">
        <div className="flex space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange?.('in_progress');
            }}
            className="btn-ghost text-xs px-2 py-1"
            disabled={task.status === 'in_progress'}
          >
            Start
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange?.('review');
            }}
            className="btn-ghost text-xs px-2 py-1"
            disabled={task.status === 'review'}
          >
            Review
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStatusChange?.('done');
            }}
            className="btn-ghost text-xs px-2 py-1"
            disabled={task.status === 'done'}
          >
            Complete
          </button>
        </div>
        
        {isOverdue && (
          <span className="text-xs text-danger-600 font-medium">
            Overdue
          </span>
        )}
      </div>
    </div>
  );
};

export default TaskCard;

