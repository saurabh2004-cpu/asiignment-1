
export function getActiveTask(file, tasks) {
  const matches = tasks.filter((task) =>
    task.relatedFiles.includes(file)
  );

  if (matches.length === 0) return null;
  // if (matches.length === 1) return matches[0];
  // return matches;

  return Array.from(matches);
}


export function getTaskStatus(file, events, activeFile, hasTask) {
  if (!hasTask) return "No Matching Task";

  const hasPastEdits = events.some((e) => e.file === file);

  if (hasPastEdits) return "Recently Active";

  if (file === activeFile) return "In Progress";

  return "Not Started";
}