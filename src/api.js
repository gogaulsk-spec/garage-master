const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export async function apiLogin(email, password) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || "Ошибка входа");
  }

  return data; // { ok, token, user }
}

export async function apiMe(token) {
  const res = await fetch(`${API_URL}/api/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Ошибка");
  return data; // { ok, user }
}

export async function apiGetGarages() {
  const res = await fetch(`${API_URL}/api/garages`);
  const data = await res.json().catch(() => ({}));

  if (!res.ok) throw new Error(data.error || "Ошибка загрузки гаражей");
  return data; // { ok, items: [...] }
}

export async function apiCreateGarage(token, address) {
  const res = await fetch(`${API_URL}/api/garages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ address }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Ошибка создания гаража");
  return data; // { ok, garage }
}

export async function apiAdminUsers(token) {
  const res = await fetch(`${API_URL}/api/admin/users`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Ошибка");
  return data; // { ok, items }
}