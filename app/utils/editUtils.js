
export function getEditSummary(file, events) {
  const filtered = events.filter((e) => e.file === file);

  return {
    totalEdits: filtered.length,
    totalLinesChanged: filtered.reduce(
      (sum, e) => sum + e.linesAdded + e.linesRemoved,
      0
    ),
    lastEdited: filtered.length > 0
      ? Math.max(...filtered.map(e => e.timestamp))
      : null,
  };
}


export function formatTimestamp(timestamp) {
  if (!timestamp) return "Never";
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}