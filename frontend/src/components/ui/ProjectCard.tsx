import React from 'react';
import { Project } from '../../context/ProjectContext';

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success-100 text-success-800';
      case 'planning':
        return 'bg-warning-100 text-warning-800';
      case 'on_hold':
        return 'bg-gray-100 text-gray-800';
      case 'completed':
        return 'bg-primary-100 text-primary-800';
      case 'cancelled':
        return 'bg-danger-100 text-danger-800';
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
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div 
      className="card-hover cursor-pointer"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">
            {project.name}
          </h3>
          <p className="text-sm text-gray-600 line-clamp-2">
            {project.description || 'No description provided'}
          </p>
        </div>
        <div className="flex items-center space-x-2 ml-4">
          <span className={`badge ${getStatusColor(project.status)}`}>
            {project.status.replace('_', ' ')}
          </span>
          <div className={`w-3 h-3 rounded-full ${getPriorityColor(project.priority)}`} 
               title={`${project.priority} priority`} />
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
          <span>Progress</span>
          <span>{project.progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      {/* Project details */}
      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center justify-between">
          <span>Client</span>
          <span className="font-medium">{project.client.name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Team</span>
          <span className="font-medium">{project.team.length} members</span>
        </div>
        {project.endDate && (
          <div className="flex items-center justify-between">
            <span>Due Date</span>
            <span className="font-medium">{formatDate(project.endDate)}</span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <span>Budget</span>
          <span className="font-medium">
            ${project.budget.toLocaleString()} / ${project.spent.toLocaleString()} spent
          </span>
        </div>
      </div>

      {/* Team avatars */}
      {project.team.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Team</span>
            <div className="flex -space-x-2">
              {project.team.slice(0, 3).map((member, index) => (
                <div
                  key={member.id}
                  className="h-8 w-8 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white"
                  title={member.name}
                >
                  {member.name.charAt(0)}
                </div>
              ))}
              {project.team.length > 3 && (
                <div className="h-8 w-8 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-medium border-2 border-white">
                  +{project.team.length - 3}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;






