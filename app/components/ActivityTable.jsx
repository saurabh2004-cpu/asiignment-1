import React from 'react';
import { formatTimestamp } from '../utils/editUtils';
import { getActiveTask } from '../utils/taskUtils';

const ActivityTable = ({ events, tasks }) => {
  const sortedEvents = [...events].sort((a, b) => b.timestamp - a.timestamp);

  const getTaskName = (file) => {
    const taskMatch = getActiveTask(file, tasks);
    if (!taskMatch) return "None";
    if (taskMatch.length > 1) return "Multiple...";
    return taskMatch[0].name;
  };

  return (
    <div className="card activity-table-card">
      <h3>Edit Activity</h3>
      <div className="table-wrapper">
        <table className="modern-table">
          <thead>
            <tr>
              <th>File</th>
              <th>Timestamp</th>
              <th>Added</th>
              <th>Removed</th>
              <th>Matched Task</th>
            </tr>
          </thead>
          <tbody>
            {sortedEvents.map((event, index) => (
              <tr key={`${event.timestamp}-${index}`}>
                <td className="file-cell">{event.file}</td>
                <td>{formatTimestamp(event.timestamp)}</td>
                <td className="added">+{event.linesAdded}</td>
                <td className="removed">-{event.linesRemoved}</td>
                <td>
                  <span className={`task-badge ${getTaskName(event.file) === "None" ? 'unassigned' : ''}`}>
                    {getTaskName(event.file)}
                  </span>
                </td>
              </tr>
            ))}
            {sortedEvents.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">No edit activity yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityTable;
