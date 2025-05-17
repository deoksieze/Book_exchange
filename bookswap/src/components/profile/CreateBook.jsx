import { useState } from "react";
import axios from "axios";

const conditions = ["NEW", "GOOD", "USED", "DAMAGED"];

export default function CreateBook() {
  const [form, setForm] = useState({
    title: "",
    author: "",
    yearReleased: "",
    description: "",
    condition: "GOOD",
    address: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const token = localStorage.getItem("token");

    try {
      await axios.post("http://localhost:8080/books", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage("Книга успешно добавлена!");
      setForm({
        title: "",
        author: "",
        yearReleased: "",
        description: "",
        condition: "GOOD",
        address: "",
      });
    } catch (err) {
      setMessage("Ошибка при создании карточки.");
    }
  };

  return (
    <div className="max-w-xl space-y-4">
      <h3 className="text-xl font-semibold mb-2">Создание карточки</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Название книги"
          value={form.title}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="author"
          placeholder="Автор"
          value={form.author}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <input
          type="number"
          name="yearReleased"
          placeholder="Год выпуска"
          value={form.yearReleased}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <textarea
          name="description"
          placeholder="Описание"
          value={form.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <select
          name="condition"
          value={form.condition}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          {conditions.map((c) => (
            <option key={c} value={c}>
              {translateCondition(c)}
            </option>
          ))}
        </select>
        <input
          type="text"
          name="address"
          placeholder="Место обмена"
          value={form.address}
          onChange={handleChange}
          required
          className="w-full p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Добавить
        </button>
      </form>
      {message && <p className="text-blue-600">{message}</p>}
    </div>
  );
}

function translateCondition(value) {
  switch (value) {
    case "NEW":
      return "Новая";
    case "GOOD":
      return "Хорошее";
    case "USED":
      return "Б/У";
    case "DAMAGED":
      return "Повреждена";
    default:
      return value;
  }
}
