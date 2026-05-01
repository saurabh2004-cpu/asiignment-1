import React from 'react';

const TaskList = ({ tasks, activeFile }) => {
  return (
    <div className="card task-list">
      <h3>Task Mapping</h3>

      <div className="task-container">
        {tasks.map((task) => {
          const isActive = task.relatedFiles.includes(activeFile);
          return (
            <div key={task.id} className={`task-item ${isActive ? 'active-task' : ''}`}>
              <div className="task-header">
                <strong>{task.name}</strong>
                {isActive && <span className="active-indicator">Matched</span>}
              </div>
              <div className="file-tags">
                {task.relatedFiles.map(file => (
                  <span key={file} className={`file-tag ${file === activeFile ? 'highlight' : ''}`}>
                    {file}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TaskList;
