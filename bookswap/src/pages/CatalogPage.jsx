import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function CatalogPage() {
  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({
    title: "",
    author: "",
    minYear: "",
    maxYear: "",
    condition: "",
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:8080/books", {
        data: filters, // отправим фильтры как JSON (если бекенд поддерживает)
      });
      setBooks(res.data.items || res.data); // зависит от формата ответа
    } catch (e) {
      console.error("Ошибка загрузки книг");
    }
  };

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Каталог книг</h1>

      <form onSubmit={handleSearch} className="grid grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          name="title"
          placeholder="Название"
          value={filters.title}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="author"
          placeholder="Автор"
          value={filters.author}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="minYear"
          placeholder="Год от"
          value={filters.minYear}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="maxYear"
          placeholder="Год до"
          value={filters.maxYear}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <select
          name="condition"
          value={filters.condition}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">Любое состояние</option>
          <option value="NEW">Новая</option>
          <option value="GOOD">Хорошее</option>
          <option value="USED">Б/У</option>
          <option value="DAMAGED">Повреждена</option>
        </select>
        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Найти
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {books.map((book) => (
          <Link
            key={book.id}
            to={`/books/${book.id}`}
            className="block border rounded p-4 hover:shadow"
          >
            <h3 className="font-bold text-lg">{book.title}</h3>
            <p className="text-sm text-gray-600">{book.author}</p>
            <p className="text-sm">Год: {book.yearReleased}</p>
            <p className="text-sm">Состояние: {translateCondition(book.condition)}</p>
          </Link>
        ))}
      </div>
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
