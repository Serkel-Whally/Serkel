import React, { useState } from 'react';
import { Task } from '../../context/ProjectContext';
import TaskCard from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onTaskMove: (taskId: string, newStatus: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onTaskUpdate,
  onTaskMove
}) => {
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const columns = [
    {
      id: 'todo',
      title: 'To Do',
      color: 'bg-gray-100',
      textColor: 'text-gray-700',
      tasks: tasks.filter(task => task.status === 'todo')
    },
    {
      id: 'in_progress',
      title: 'In Progress',
      color: 'bg-primary-100',
      textColor: 'text-primary-700',
      tasks: tasks.filter(task => task.status === 'in_progress')
    },
    {
      id: 'review',
      title: 'Review',
      color: 'bg-warning-100',
      textColor: 'text-warning-700',
      tasks: tasks.filter(task => task.status === 'review')
    },
    {
      id: 'done',
      title: 'Done',
      color: 'bg-success-100',
      textColor: 'text-success-700',
      tasks: tasks.filter(task => task.status === 'done')
    }
  ];

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
    
    if (draggedTask && columnId !== tasks.find(t => t.id === draggedTask)?.status) {
      onTaskMove(draggedTask, columnId);
    }
    
    setDraggedTask(null);
  };

  const handleTaskStatusChange = (taskId: string, newStatus: string) => {
    onTaskUpdate(taskId, { status: newStatus as any });
  };

  return (
    <div className="flex space-x-6 overflow-x-auto pb-4">
      {columns.map((column) => (
        <div
          key={column.id}
          className="flex-shrink-0 w-80"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Column Header */}
            <div className={`px-4 py-3 rounded-t-lg ${column.color}`}>
              <div className="flex items-center justify-between">
                <h3 className={`text-sm font-semibold ${column.textColor}`}>
                  {column.title}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full ${column.color} ${column.textColor}`}>
                  {column.tasks.length}
                </span>
              </div>
            </div>

            {/* Tasks */}
            <div className="p-4 space-y-3 min-h-[200px]">
              {column.tasks.length > 0 ? (
                column.tasks.map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    className="cursor-move"
                  >
                    <TaskCard
                      task={task}
                      onStatusChange={(status) => handleTaskStatusChange(task.id, status)}
                      compact={true}
                    />
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <svg className="mx-auto h-8 w-8 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                  <p className="text-sm">Drop tasks here</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
