import React from 'react';
import { Calendar, Edit2, Trash2, CheckCircle, Circle } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete, onToggleStatus }) => {
  const { _id, title, description, status, dueDate } = task;

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const isOverdue = () => {
    if (!dueDate || status === 'completed') return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);
    return due < today;
  };

  const getStatusClass = () => {
    switch (status) {
      case 'completed':
        return 'badge-completed';
      case 'in-progress':
        return 'badge-in-progress';
      default:
        return 'badge-pending';
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      default:
        return 'Pending';
    }
  };

  return (
    <div className={`task-item glass-card ${status === 'completed' ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="task-item-body">
        <div className="task-item-header">
          <button 
            type="button" 
            className="status-checkbox" 
            onClick={() => onToggleStatus(task)}
            aria-label={status === 'completed' ? 'Mark as pending' : 'Mark as completed'}
          >
            {status === 'completed' ? (
              <CheckCircle className="icon-checked" size={20} />
            ) : (
              <Circle className="icon-unchecked" size={20} />
            )}
          </button>
          <h4 className="task-title">{title}</h4>
        </div>
        
        {description && <p className="task-description">{description}</p>}
      </div>

      <div className="task-item-footer">
        <div className="task-details">
          <span className={`status-badge ${getStatusClass()}`}>
            {getStatusLabel()}
          </span>
          
          {dueDate && (
            <span className={`due-date ${isOverdue() ? 'text-overdue' : ''}`}>
              <Calendar size={14} />
              <span>{formatDate(dueDate)}</span>
              {isOverdue() && <span className="overdue-label">Overdue</span>}
            </span>
          )}
        </div>

        <div className="task-actions">
          <button 
            type="button" 
            className="btn-icon btn-edit" 
            onClick={() => onEdit(task)}
            title="Edit Task"
          >
            <Edit2 size={16} />
          </button>
          <button 
            type="button" 
            className="btn-icon btn-delete" 
            onClick={() => onDelete(_id)}
            title="Delete Task"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
