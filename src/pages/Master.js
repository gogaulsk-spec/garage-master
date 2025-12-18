import React from "react";
import { useParams, Link } from "react-router-dom";

function Master() {
  const { id } = useParams();

  return (
    <div>
      <h2>Карточка мастера</h2>
      <p>ID мастера: {id}</p>

      <p>Адрес: ул. Ленина, 10</p>
      <p>Услуги: Ремонт двигателя, Диагностика</p>

      <Link to="/">Назад</Link>
    </div>
  );
}

export default Master;
