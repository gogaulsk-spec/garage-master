import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiLogin } from "../api";
import { getSession, saveSession } from "../auth";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  useEffect(() => {
    const session = getSession();
    if (session?.user?.role === "client") navigate("/cabinet/client");
    if (session?.user?.role === "master") navigate("/cabinet/master");
    if (session?.user?.role === "admin") navigate("/admin");
  }, [navigate]);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = await apiLogin(email, password);
      // сохраняем токен + user
      saveSession({ token: data.token, user: data.user });

      const role = data.user.role;
      if (role === "client") navigate("/cabinet/client");
      else if (role === "master") navigate("/cabinet/master");
      else navigate("/admin");
      
    } catch (err) {
      setError(err.message || "Ошибка");
    }
  }

  return (
    <div>
      <h2>Вход</h2>

      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}

      <form onSubmit={onSubmit}>
        <div>
          <label>Email</label>
          <br />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        </div>

        <div style={{ marginTop: 10 }}>
          <label>Пароль</label>
          <br />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
        </div>

        <button style={{ marginTop: 12 }} type="submit">
          Войти
        </button>
      </form>

     

      <hr />

      <p>
        Тестовые логины:
        <br />
        admin@test.com / admin123
        <br />
        user@test.com / user123
        <br />
        master@test.com / master123
      </p>
    </div>
  );
}

export default Login;
