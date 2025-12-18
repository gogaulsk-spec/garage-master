import React, { useState } from "react";
import { getSession } from "../auth";
import { apiCreateGarage } from "../api";

function MasterCabinet() {
  const session = getSession();
  const token = session?.token;

  const [address, setAddress] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setError("");

    try {
      const data = await apiCreateGarage(token, address);
      setMsg(`Гараж создан: #${data.garage.id}`);
      setAddress("");
    } catch (e2) {
      setError(e2.message || "Ошибка");
    }
  }

  return (
    <div>
      <h2>Личный кабинет мастера</h2>
      <p>Здесь мастер может добавить свой гараж (минимальный CRUD).</p>

      {msg ? <p style={{ color: "green" }}>{msg}</p> : null}
      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}

      <form onSubmit={onSubmit}>
        <div>
          <label>Адрес гаража</label>
          <br />
          <input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>

        <button style={{ marginTop: 12 }} type="submit">
          Добавить гараж
        </button>
      </form>
    </div>
  );
}

export default MasterCabinet;
