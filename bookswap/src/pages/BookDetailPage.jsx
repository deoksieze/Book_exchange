import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../hooks/useAuth";

export default function BookDetailPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/books/${id}`)
      .then((res) => setBook(res.data))
      .catch(() => setError("Книга не найдена"));
  }, [id]);

  const handleExchange = async () => {
    const token = localStorage.getItem("token");
    try {
      await axios.post(`http://localhost:8080/exchanges/${id}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Заявка на обмен отправлена!");
    } catch (err) {
      setMessage("Ошибка при отправке заявки.");
    }
  };

  if (error) return <p className="text-red-600">{error}</p>;
  if (!book) return <p>Загрузка...</p>;

  const isOwner = book.userId === user?.user_id;

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">{book.title}</h2>
      <p><strong>Автор:</strong> {book.author}</p>
      <p><strong>Год:</strong> {book.yearReleased}</p>
      <p><strong>Состояние:</strong> {translateCondition(book.condition)}</p>
      <p><strong>Описание:</strong> {book.description || "Нет описания"}</p>
      <p><strong>Место обмена:</strong> {book.address}</p>
      <p><strong>ID владельца:</strong> {book.userId}</p>

      {isAuthenticated && !isOwner && (
        <button
          onClick={handleExchange}
          className="mt-4 bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Предложить обмен
        </button>
      )}

      {message && <p className="mt-2 text-blue-600">{message}</p>}
    </div>
  );
}

function translateCondition(value) {
  switch (value) {
    case "NEW": return "Новая";
    case "GOOD": return "Хорошее";
    case "USED": return "Б/У";
    case "DAMAGED": return "Повреждена";
    default: return value;
  }
}
