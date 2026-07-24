// Simple client-side admin auth (demo-level, not production security).
// Credentials are checked locally and a session flag is stored in localStorage.

const SESSION_KEY = "civicfix_admin_session";

// Change these to whatever you want your admin login to be.
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

export function loginAdmin(username, password) {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    localStorage.setItem(SESSION_KEY, "true");
    return true;
  }
  return false;
}

export function logoutAdmin() {
  localStorage.removeItem(SESSION_KEY);
}

export function isAdminLoggedIn() {
  return localStorage.getItem(SESSION_KEY) === "true";
}