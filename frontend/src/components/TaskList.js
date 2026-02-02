import React from 'react';
import './TaskList.css';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  if (tasks.length === 0) {
    return (
      <div className="card">
        <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '18px' }}>
          No tasks found. Create your first task!
        </p>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return '#10b981';
      case 'in_progress':
        return '#3b82f6';
      default:
        return '#f59e0b';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      default:
        return '#10b981';
    }
  };

  return (
    <div className="task-list">
      <h2 style={{ marginBottom: '20px', color: '#1f2937' }}>Your Tasks ({tasks.length})</h2>
      <div className="tasks-grid">
        {tasks.map(task => (
          <div key={task.id} className="task-card">
            <div className="task-header">
              <h3>{task.title}</h3>
              <div className="task-badges">
                <span
                  className="badge"
                  style={{ backgroundColor: getStatusColor(task.status) }}
                >
                  {task.status.replace('_', ' ')}
                </span>
                <span
                  className="badge"
                  style={{ backgroundColor: getPriorityColor(task.priority) }}
                >
                  {task.priority}
                </span>
              </div>
            </div>
            {task.description && (
              <p className="task-description">{task.description}</p>
            )}
            <div className="task-footer">
              <small className="task-date">
                Created: {new Date(task.created_at).toLocaleDateString()}
              </small>
              <div className="task-actions">
                <button
                  onClick={() => onEdit(task)}
                  className="btn btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '14px' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="btn btn-danger"
                  style={{ padding: '6px 12px', fontSize: '14px' }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TaskList;
