import React, { useState, useEffect } from 'react';
import { Calendar, AlertCircle } from 'lucide-react';

const TaskForm = ({ onSubmit, initialValues, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('pending');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  const isEditMode = !!initialValues;

  useEffect(() => {
    if (initialValues) {
      setTitle(initialValues.title || '');
      setDescription(initialValues.description || '');
      setStatus(initialValues.status || 'pending');
      
      if (initialValues.dueDate) {
        // Format to YYYY-MM-DD for date input
        const dateObj = new Date(initialValues.dueDate);
        const formattedDate = dateObj.toISOString().split('T')[0];
        setDueDate(formattedDate);
      } else {
        setDueDate('');
      }
    } else {
      setTitle('');
      setDescription('');
      setStatus('pending');
      setDueDate('');
    }
    setError('');
  }, [initialValues]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    if (title.length > 100) {
      setError('Title cannot exceed 100 characters');
      return;
    }
    if (description.length > 500) {
      setError('Description cannot exceed 500 characters');
      return;
    }

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      status,
      dueDate: dueDate || null
    };

    onSubmit(taskData);
  };

  return (
    <form className="task-form glass-card" onSubmit={handleSubmit}>
      <h3 className="form-title">{isEditMode ? 'Edit Task' : 'Create New Task'}</h3>
      
      {error && (
        <div className="form-error animate-fade-in">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="task-title">Title *</label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Design Landing Page"
          maxLength={100}
          required
        />
        <div className="form-info">
          <span>{title.length}/100 characters</span>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="task-desc">Description</label>
        <textarea
          id="task-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g., Create wireframes and style guides..."
          maxLength={500}
          rows={3}
        />
        <div className="form-info">
          <span>{description.length}/500 characters</span>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="task-status">Status</label>
          <div className="select-wrapper">
            <select
              id="task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="task-dueDate">Due Date</label>
          <div className="date-input-wrapper">
            <Calendar className="date-icon" size={16} />
            <input
              id="task-dueDate"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {isEditMode ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
