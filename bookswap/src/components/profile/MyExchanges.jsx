import { useEffect, useState } from "react";
import axios from "axios";

export default function MyExchanges() {
  const [exchanges, setExchanges] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8080/exchanges", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setExchanges(res.data))
      .catch(() => setError("Не удалось загрузить обмены"));
  }, []);

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  if (exchanges.length === 0) {
    return <p>У вас пока нет заявок на обмен.</p>;
  }

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold mb-2">Мои обмены</h3>
      <ul className="space-y-2">
        {exchanges.map((ex) => (
          <li key={ex.id} className="border p-4 rounded shadow-sm">
            <p><strong>ID обмена:</strong> {ex.id}</p>
            <p><strong>ID книги:</strong> {ex.bookId}</p>
            <p><strong>Статус:</strong> {translateStatus(ex.exchangeStatus)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function translateStatus(status) {
  switch (status) {
    case "PENDING":
      return "Ожидает подтверждения";
    case "CONFIRMED":
      return "Подтвержден";
    case "REJECTED":
      return "Отклонен";
    default:
      return status;
  }
}
