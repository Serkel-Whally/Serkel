import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProject } from '../context/ProjectContext';
import ProjectCard from '../components/ui/ProjectCard';

const ClientPortal: React.FC = () => {
  const { user } = useAuth();
  const { projects } = useProject();
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [feedback, setFeedback] = useState('');

  // Filter projects for this client
  const clientProjects = projects.filter(project => 
    project.client.id === user?.id || project.client.email === user?.email
  );

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim() && selectedProject) {
      // TODO: Submit feedback to backend
      console.log('Feedback submitted:', {
        projectId: selectedProject.id,
        feedback: feedback.trim(),
        clientId: user?.id
      });
      setFeedback('');
      alert('Feedback submitted successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Client Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium mr-6">
                <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Home
              </Link>
              <img src="/logo.svg" alt="NexusFlow" className="h-10 w-10" />
              <div className="ml-3">
                <h1 className="text-xl font-bold text-primary-600">NexusFlow</h1>
                <p className="text-sm text-gray-500">Client Portal</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">Welcome, {user?.name}</span>
              <div className="h-8 w-8 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.name?.charAt(0)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Your Projects
          </h2>
          <p className="text-gray-600">
            Track the progress of your projects and provide feedback to our team.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {clientProjects.map((project) => (
            <div key={project.id} className="card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {project.name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {project.description || 'No description provided'}
                  </p>
                </div>
                <span className={`badge ${
                  project.status === 'active' ? 'bg-success-100 text-success-800' :
                  project.status === 'completed' ? 'bg-primary-100 text-primary-800' :
                  'bg-warning-100 text-warning-800'
                }`}>
                  {project.status.replace('_', ' ')}
                </span>
              </div>

              {/* Progress */}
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

              {/* Team */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>Team</span>
                  <div className="flex -space-x-2">
                    {project.team.slice(0, 3).map((member: any, index: number) => (
                      <div
                        key={member.id}
                        className="h-6 w-6 bg-primary-500 rounded-full flex items-center justify-center text-white text-xs font-medium border-2 border-white"
                        title={member.name}
                      >
                        {member.name.charAt(0)}
                      </div>
                    ))}
                    {project.team.length > 3 && (
                      <div className="h-6 w-6 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 text-xs font-medium border-2 border-white">
                        +{project.team.length - 3}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn-primary flex-1 text-sm"
                >
                  View Details
                </button>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn-secondary text-sm"
                >
                  Give Feedback
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
              <div className="mt-3">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    Feedback for {selectedProject.name}
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div>
                    <label className="label">Your Feedback</label>
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      className="input"
                      rows={4}
                      placeholder="Share your thoughts, suggestions, or concerns about this project..."
                      required
                    />
                  </div>

                  <div className="flex items-center justify-end space-x-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(null)}
                      className="btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn-primary"
                    >
                      Submit Feedback
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {clientProjects.length === 0 && (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No projects assigned</h3>
            <p className="mt-1 text-sm text-gray-500">
              You don't have any projects assigned yet. Contact your project manager for more information.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ClientPortal;






