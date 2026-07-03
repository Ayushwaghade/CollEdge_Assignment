import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './api/taskApi';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { Sparkles } from 'lucide-react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [editingTask, setEditingTask] = useState(null);
  
  // Custom toast notifications
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  // Fetch tasks on load, status changes, or sorting changes
  const fetchTasksList = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getTasks(statusFilter, sortBy);
      setTasks(data);
    } catch (err) {
      setError('Could not load tasks. Please check your connection.');
      addToast('Error fetching tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasksList();
  }, [statusFilter, sortBy]);

  // Create Task
  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await createTask(taskData);
      
      // Update local state directly for responsive feedback
      if (statusFilter === 'all' || statusFilter === newTask.status) {
        setTasks(prev => {
          const list = [newTask, ...prev];
          if (sortBy === 'dueDate') {
            return [...list].sort((a, b) => {
              if (!a.dueDate) return 1;
              if (!b.dueDate) return -1;
              return new Date(a.dueDate) - new Date(b.dueDate);
            });
          }
          return list;
        });
      }
      addToast('Task created successfully');
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to create task', 'error');
    }
  };

  // Update Task
  const handleUpdateTask = async (taskData) => {
    if (!editingTask) return;
    try {
      const updated = await updateTask(editingTask._id, taskData);
      
      // Update local state directly
      setTasks(prev => {
        let list = prev.map(t => (t._id === editingTask._id ? updated : t));
        
        // Remove if it no longer matches status filter
        if (statusFilter !== 'all' && updated.status !== statusFilter) {
          list = list.filter(t => t._id !== editingTask._id);
        }
        
        // Re-sort
        if (sortBy === 'dueDate') {
          return [...list].sort((a, b) => {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate) - new Date(b.dueDate);
          });
        } else {
          return [...list].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
      });

      setEditingTask(null);
      addToast('Task updated successfully');
    } catch (err) {
      addToast(err.response?.data?.message || 'Failed to update task', 'error');
    }
  };

  // Toggle status checkbox (Complete / Pending toggle)
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    
    // Snappy UX: update local state immediately (optimistic UI)
    const oldTasks = [...tasks];
    setTasks(prev => {
      let list = prev.map(t => (t._id === task._id ? { ...t, status: newStatus } : t));
      if (statusFilter !== 'all' && newStatus !== statusFilter) {
        list = list.filter(t => t._id !== task._id);
      }
      return list;
    });

    try {
      await updateTask(task._id, { status: newStatus });
      addToast(`Task marked as ${newStatus}`);
    } catch (err) {
      setTasks(oldTasks);
      addToast('Failed to update status', 'error');
    }
  };

  // Delete Task
  const handleDeleteTask = async (id) => {
    // Optimistic UI update
    const oldTasks = [...tasks];
    setTasks(prev => prev.filter(t => t._id !== id));
    
    try {
      await deleteTask(id);
      if (editingTask && editingTask._id === id) {
        setEditingTask(null);
      }
      addToast('Task deleted successfully');
    } catch (err) {
      setTasks(oldTasks);
      addToast('Failed to delete task', 'error');
    }
  };

  return (
    <>
      {/* Dynamic Toast Container */}
      <div className="toast-container">
        {toasts.map(toast => (
          <div key={toast.id} className={`toast toast-${toast.type} animate-fade-in`}>
            {toast.message}
          </div>
        ))}
      </div>

      <header className="app-header">
        <div className="app-title-group">
          <div className="app-logo">
            <Sparkles size={22} />
          </div>
          <h1 className="app-title">TaskFlow</h1>
        </div>
        <div className="app-version text-muted">MERN Task Tracker</div>
      </header>

      <main className="app-content">
        <div className="sidebar">
          {/* Reusable creation / edit form */}
          <TaskForm
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            initialValues={editingTask}
            onCancel={() => setEditingTask(null)}
          />

          {/* Filtering and sorting selectors */}
          <div className="glass-card">
            <FilterBar
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
            />
          </div>
        </div>

        <div className="main-area">
          {error && (
            <div className="form-error" style={{ marginBottom: '1.5rem' }}>
              <span>{error}</span>
            </div>
          )}
          <TaskList
            tasks={tasks}
            loading={loading}
            onEdit={setEditingTask}
            onDelete={handleDeleteTask}
            onToggleStatus={handleToggleStatus}
          />
        </div>
      </main>
    </>
  );
}

export default App;
