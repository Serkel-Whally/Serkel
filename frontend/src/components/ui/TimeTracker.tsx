import React, { useState, useEffect } from 'react';
import { useProject } from '../../context/ProjectContext';

interface TimeTrackerProps {
  projectId?: string;
  taskId?: string;
  onTimeEntry?: (entry: { hours: number; description: string; projectId: string; taskId?: string }) => void;
}

const TimeTracker: React.FC<TimeTrackerProps> = ({ projectId, taskId, onTimeEntry }) => {
  const { projects, tasks } = useProject();
  const [isRunning, setIsRunning] = useState(false);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [description, setDescription] = useState('');
  const [selectedProject, setSelectedProject] = useState(projectId || '');
  const [selectedTask, setSelectedTask] = useState(taskId || '');

  // Update elapsed time every second when timer is running
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && startTime) {
      interval = setInterval(() => {
        setElapsedTime(Math.floor((Date.now() - startTime.getTime()) / 1000));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, startTime]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    if (!selectedProject) {
      alert('Please select a project first');
      return;
    }
    
    setIsRunning(true);
    setStartTime(new Date());
    setElapsedTime(0);
  };

  const stopTimer = () => {
    setIsRunning(false);
    setStartTime(null);
  };

  const saveTimeEntry = () => {
    if (!selectedProject || elapsedTime === 0) {
      alert('Please select a project and have some time tracked');
      return;
    }

    const hours = elapsedTime / 3600; // Convert seconds to hours
    
    onTimeEntry?.({
      hours: parseFloat(hours.toFixed(2)),
      description: description || 'Time tracked',
      projectId: selectedProject,
      taskId: selectedTask || undefined
    });

    // Reset form
    setElapsedTime(0);
    setDescription('');
    setSelectedTask('');
  };

  const resetTimer = () => {
    setIsRunning(false);
    setStartTime(null);
    setElapsedTime(0);
  };

  // Get tasks for selected project
  const projectTasks = selectedProject 
    ? tasks.filter(task => task.projectId === selectedProject)
    : [];

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Time Tracker</h3>
      
      {/* Project Selection */}
      <div className="mb-4">
        <label className="label">Project</label>
        <select
          value={selectedProject}
          onChange={(e) => {
            setSelectedProject(e.target.value);
            setSelectedTask(''); // Reset task when project changes
          }}
          className="input"
          disabled={isRunning}
        >
          <option value="">Select a project</option>
          {projects.map(project => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      {/* Task Selection */}
      {selectedProject && projectTasks.length > 0 && (
        <div className="mb-4">
          <label className="label">Task (Optional)</label>
          <select
            value={selectedTask}
            onChange={(e) => setSelectedTask(e.target.value)}
            className="input"
            disabled={isRunning}
          >
            <option value="">Select a task</option>
            {projectTasks.map(task => (
              <option key={task.id} value={task.id}>
                {task.title}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Timer Display */}
      <div className="mb-4 text-center">
        <div className="text-4xl font-mono font-bold text-primary-600 mb-2">
          {formatTime(elapsedTime)}
        </div>
        <div className="text-sm text-gray-500">
          {isRunning ? 'Timer is running...' : 'Timer is stopped'}
        </div>
      </div>

      {/* Timer Controls */}
      <div className="flex space-x-2 mb-4">
        {!isRunning ? (
          <button
            onClick={startTimer}
            className="btn-success flex-1"
            disabled={!selectedProject}
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m-6-8h8a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2z" />
            </svg>
            Start Timer
          </button>
        ) : (
          <button
            onClick={stopTimer}
            className="btn-danger flex-1"
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
            </svg>
            Stop Timer
          </button>
        )}
        
        <button
          onClick={resetTimer}
          className="btn-secondary"
          disabled={isRunning}
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        </button>
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="label">Description</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input"
          placeholder="What did you work on?"
        />
      </div>

      {/* Save Button */}
      {elapsedTime > 0 && !isRunning && (
        <button
          onClick={saveTimeEntry}
          className="btn-primary w-full"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Save Time Entry ({formatTime(elapsedTime)})
        </button>
      )}
    </div>
  );
};

export default TimeTracker;






