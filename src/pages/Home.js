import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiGetGarages } from "../api";

function Home() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setError("");
      try {
        const data = await apiGetGarages();
        if (!cancelled) setItems(data.items || []);
      } catch (e) {
        if (!cancelled) setError(e.message || "Ошибка");
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <h2>Гаражи мастеров</h2>

      {error ? <p style={{ color: "crimson" }}>{error}</p> : null}

      {items.length === 0 ? (
        <p>Пока нет гаражей. Зайдите под мастером и добавьте первый.</p>
      ) : (
        <div>
          {items.map((g) => (
            <div key={g.id} style={{ marginBottom: 12 }}>
              <h3>Гараж #{g.id}</h3>
              <p>Адрес: {g.address}</p>
              <p>Мастер: {g.master_email}</p>
              <Link to={`/master/${g.id}`}>Открыть</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
