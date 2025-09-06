import React, { useState, useEffect } from 'react';
import { useProject } from '../context/ProjectContext';
import KanbanBoard from '../components/ui/KanbanBoard';
import FileManager from '../components/ui/FileManager';

const Kanban: React.FC = () => {
  const { tasks, projects, updateTask } = useProject();
  const [selectedProject, setSelectedProject] = useState('all');
  const [showFileManager, setShowFileManager] = useState(false);

  // Filter tasks by selected project
  const filteredTasks = selectedProject === 'all' 
    ? tasks 
    : tasks.filter(task => task.projectId === selectedProject);

  const handleTaskUpdate = (taskId: string, updates: any) => {
    updateTask(taskId, updates);
  };

  const handleTaskMove = (taskId: string, newStatus: string) => {
    updateTask(taskId, { status: newStatus as 'todo' | 'in_progress' | 'review' | 'done' });
  };

  const handleFileUpload = (file: File) => {
    console.log('File uploaded:', file);
    // TODO: Implement file upload to backend
  };

  const handleFileDelete = (fileId: string) => {
    console.log('File deleted:', fileId);
    // TODO: Implement file deletion
  };

  const handleFileDownload = (fileId: string) => {
    console.log('File downloaded:', fileId);
    // TODO: Implement file download
  };

  // Mock files data
  const mockFiles = [
    {
      id: '1',
      name: 'project-brief.pdf',
      size: 1024000,
      type: 'application/pdf',
      uploadedAt: new Date().toISOString(),
      uploadedBy: { id: '1', name: 'John Doe' },
      url: '#'
    },
    {
      id: '2',
      name: 'design-mockup.png',
      size: 2048000,
      type: 'image/png',
      uploadedAt: new Date(Date.now() - 86400000).toISOString(),
      uploadedBy: { id: '2', name: 'Jane Smith' },
      url: '#'
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Kanban Board</h1>
          <p className="text-gray-600 mt-1">Visualize and manage your tasks</p>
        </div>
        <div className="flex items-center space-x-4">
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
          <button
            onClick={() => setShowFileManager(!showFileManager)}
            className="btn-secondary"
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Files
          </button>
          <button className="btn-primary">
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            New Task
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="mb-8">
        <KanbanBoard
          tasks={filteredTasks}
          onTaskUpdate={handleTaskUpdate}
          onTaskMove={handleTaskMove}
        />
      </div>

      {/* File Manager */}
      {showFileManager && (
        <div className="mt-8">
          <FileManager
            projectId={selectedProject !== 'all' ? selectedProject : undefined}
            files={mockFiles}
            onFileUpload={handleFileUpload}
            onFileDelete={handleFileDelete}
            onFileDownload={handleFileDownload}
          />
        </div>
      )}
    </div>
  );
};

export default Kanban;
