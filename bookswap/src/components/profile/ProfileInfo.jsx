import { useEffect, useState } from "react";
import axios from "axios";

export default function ProfileInfo() {
  const [form, setForm] = useState({
    name: "",
    contacts: "",
    age: 0,
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://localhost:8080/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setForm({
          name: res.data.name,
          contacts: res.data.contacts,
          age: res.data.age,
        });
      })
      .catch(() => setMessage("Ошибка загрузки данных"));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    axios
      .patch("http://localhost:8080/users/update", form, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => setMessage("Изменения сохранены"))
      .catch(() => setMessage("Ошибка при сохранении"));
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
        <div>
          <label className="block font-medium mb-1">Имя</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Контакты</label>
          <input
            type="text"
            name="contacts"
            value={form.contacts}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Возраст</label>
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>
        <button
          type="submit"
          className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600"
        >
          Сохранить
        </button>
      </form>
      {message && <p className="text-blue-600">{message}</p>}
    </div>
  );
}
