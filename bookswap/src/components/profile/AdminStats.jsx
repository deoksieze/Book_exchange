import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AdminStats() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:8080/admin/statistics", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setStats(res.data))
      .catch(() => setError("Не удалось загрузить статистику"));
  }, []);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!stats) return <p>Загрузка статистики...</p>;

  const chartData = [
    { status: "Ожидает", value: stats.pending },
    { status: "Подтверждено", value: stats.confirmed },
    { status: "Отклонено", value: stats.rejected },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Общая статистика</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-white border p-4 rounded shadow">
          <p className="text-gray-500">Книг</p>
          <p className="text-2xl font-bold">{stats.books}</p>
        </div>
        <div className="bg-white border p-4 rounded shadow">
          <p className="text-gray-500">Пользователей</p>
          <p className="text-2xl font-bold">{stats.users}</p>
        </div>
        <div className="bg-white border p-4 rounded shadow">
          <p className="text-gray-500">Обменов</p>
          <p className="text-2xl font-bold">{stats.exchanges}</p>
        </div>
      </div>

      <div>
        <h4 className="text-lg font-semibold mb-2">Статусы обменов</h4>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="status" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#FF6B1A" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
