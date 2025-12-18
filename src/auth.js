const LS_SESSION_KEY = "gm_session";

export function saveSession(session) {
  localStorage.setItem(LS_SESSION_KEY, JSON.stringify(session));
}

export function getSession() {
  try {
    const raw = localStorage.getItem(LS_SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem(LS_SESSION_KEY);
}
