export const tasks = [
  {
    id: 1,
    name: "Login Feature",
    relatedFiles: ["auth.js", "login.js", "button.js", "dashboard.js"]
  },
 
  {
    id: 2,
    name: "Dashboard",
    relatedFiles: ["dashboard.js", "stats.js"]
  },
  {
    id: 3,
    name: "Settings Page",
    relatedFiles: ["settings.js", "profile.js"]
  },
  {
    id: 4,
    name: "Shared Components",
    relatedFiles: ["button.js", "layout.js"]
  },
];

export const initialEvents = [
  {
    file: "auth.js",
    timestamp: Date.now() - 3600000,
    linesAdded: 15,
    linesRemoved: 5
  },
  {
    file: "dashboard.js",
    timestamp: Date.now() - 7200000,
    linesAdded: 45,
    linesRemoved: 10
  }
];

export const allFiles = [
  "auth.js",
  "login.js",
  "dashboard.js",
  "stats.js",
  "settings.js",
  "profile.js",
  "button.js",
  "layout.js",
  "config.json", // Unassigned
  "utils.js"     // Unassigned
];