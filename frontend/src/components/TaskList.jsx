import React from 'react';
import TaskItem from './TaskItem';
import { ClipboardList, Loader2 } from 'lucide-react';

const TaskList = ({ tasks, loading, onEdit, onDelete, onToggleStatus }) => {
  if (loading) {
    return (
      <div className="list-loading">
        <Loader2 className="spinner" size={40} />
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="list-empty glass-card">
        <ClipboardList size={48} className="empty-icon" />
        <h4>No tasks found</h4>
        <p>Add some tasks to get started, or adjust your status filter.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
};

export default TaskList;
