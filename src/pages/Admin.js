import React, { useEffect, useState } from "react";
import { getSession, logout } from "../auth";
import { apiAdminUsers } from "../api";

function Admin() {
  const session = getSession();
  const token = session?.token;

  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        const data = await apiAdminUsers(token);
        setUsers(data.items || []);
      } catch (e) {
        setError(e.message || "Ошибка");
      }
    }
    load();
  }, [token]);

  return (
    <div>
      <h2>Админ-панель</h2>
      <button onClick={logout}>Выйти</button>

      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}

      <h3>Пользователи</h3>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.email} — {u.role}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
