import React from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Master from "./pages/Master";
import Login from "./pages/Login";

import ClientCabinet from "./pages/ClientCabinet";
import MasterCabinet from "./pages/MasterCabinet";
import Admin from "./pages/Admin";
import { getSession, logout } from "./auth";

function Header() {
  const navigate = useNavigate();
  const session = getSession();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header>
      <h1>Гараж.Мастер</h1>
      <p>Поиск мастеров по ремонту автомобилей</p>

      <nav style={{ marginTop: 10 }}>
        <Link to="/" style={{ marginRight: 10 }}>
          Главная
        </Link>

        {!session ? (
          <>
            <Link to="/login" style={{ marginRight: 10 }}>
              Вход
            </Link>
            <Link to="/register">Регистрация</Link>
          </>
        ) : (
          <>
            {session.role === "client" ? (
              <Link to="/cabinet/client" style={{ marginRight: 10 }}>
                ЛК клиента
              </Link>
            ) : null}

            {session.role === "master" ? (
              <Link to="/cabinet/master" style={{ marginRight: 10 }}>
                ЛК мастера
              </Link>
            ) : null}

            {session.role === "admin" ? (
              <Link to="/admin" style={{ marginRight: 10 }}>
                Админка
              </Link>
            ) : null}

            <span style={{ marginRight: 10 }}>
              {session.email} ({session.role})
            </span>

            <button onClick={handleLogout}>Выйти</button>
          </>
        )}
      </nav>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/master/:id" element={<Master />} />

          <Route path="/login" element={<Login />} />
          

          <Route path="/cabinet/client" element={<ClientCabinet />} />
          <Route path="/cabinet/master" element={<MasterCabinet />} />

          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
