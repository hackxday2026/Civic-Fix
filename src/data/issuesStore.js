// Simple localStorage-backed store for civic issues.
// Both ReportIssue.jsx (citizen side) and AdminDashboard.jsx (admin side)
// read/write through this file, so they always stay in sync.

const STORAGE_KEY = "civicfix_issues";
const EVENT_NAME = "civicfix-issues-updated";

function readAll() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to read issues:", err);
    return [];
  }
}

function writeAll(issues) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch (err) {
    console.error("Failed to save issues:", err);
  }
}

export function getIssues() {
  return readAll().sort(
    (a, b) => new Date(b.reportedAt) - new Date(a.reportedAt)
  );
}

export function addIssue({ title, description, category, priority, location, photoDataUrl }) {
  const issues = readAll();
  const newIssue = {
    id: crypto.randomUUID(),
    title,
    description,
    category,
    priority: priority || "Medium",
    location,
    photo: photoDataUrl || null,
    status: "Reported",
    resolutionPhoto: null,
    adminNote: "",
    reportedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  writeAll([...issues, newIssue]);
  return newIssue;
}

export function updateIssue(id, updates) {
  const issues = readAll().map((issue) =>
    issue.id === id
      ? { ...issue, ...updates, updatedAt: new Date().toISOString() }
      : issue
  );
  writeAll(issues);
}

export function deleteIssue(id) {
  writeAll(readAll().filter((issue) => issue.id !== id));
}

export function subscribeToIssues(callback) {
  window.addEventListener(EVENT_NAME, callback);
  return () => window.removeEventListener(EVENT_NAME, callback);
}