import React, { useEffect, useState } from 'react';
import { getActiveTask, getTaskStatus } from '../utils/taskUtils';
import { getEditSummary, formatTimestamp } from '../utils/editUtils';

const InsightsPanel = ({ activeFile, tasks, events }) => {
  const taskMatch = getActiveTask(activeFile, tasks);
  const summary = getEditSummary(activeFile, events);

  const [status, setStatus] = useState("Not Started");

  useEffect(() => {
    const hasPastEdits = events.some((e) => e.file === activeFile);

    setStatus(hasPastEdits ? "Recently Active" : "Not Started");

    const timer = setTimeout(() => {
      const currentStatus = getTaskStatus(activeFile, events, activeFile, !!taskMatch);
      setStatus(currentStatus);
    }, 1000);
    return () => clearTimeout(timer);

  }, [activeFile, events]);


  const renderTaskInfo = () => {
    if (!taskMatch) return <span className="status-badge error">Unassigned Work</span>;

    return (
      <div className="multiple-tasks">
        {taskMatch.length > 1 ? (
          <span className="status-badge warning">Multiple Tasks Found</span>
        ) : (
          <span className="status-badge success">Task Found</span>
        )}
        <ul>
          {taskMatch.map(t => <li key={t.id}>{t.name}</li>)}
        </ul>
      </div>
    );
  };

  return (
    <div className="card insights-panel">
      <h3>Editor Insights</h3>
      <div className="insight-grid">
        <div className="insight-item">
          <label>Active File</label>
          <div className="value active-file-name">{activeFile}</div>
        </div>

        <div className="insight-item">
          <label>Detected Task</label>
          <div className="value">{renderTaskInfo()}</div>
        </div>

        <div className="insight-item">
          <label>Status</label>
          <div className={`value status-text ${status.toLowerCase().replace(/ /g, '-')}`}>
            {status}
          </div>
        </div>

        <div className="insight-item">
          <label>Last Edited</label>
          <div className="value">{formatTimestamp(summary.lastEdited)}</div>
        </div>

        <div className="insight-item">
          <label>Edit Events</label>
          <div className="value">{summary.totalEdits}</div>
        </div>

        <div className="insight-item">
          <label>Total Lines Changed</label>
          <div className="value">{summary.totalLinesChanged}</div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
