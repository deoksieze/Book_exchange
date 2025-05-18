import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminPage = () => {
  const { token, role } = useContext(AuthContext);
  const navigate = useNavigate();

  const [bookIdToDelete, setBookIdToDelete] = useState('');
  const [statistics, setStatistics] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);
  const [deleteStatus, setDeleteStatus] = useState(null);

  // Проверка роли при заходе на страницу
  useEffect(() => {
    console.log('useEffect: проверка роли пользователя');
    console.log('Пользователь:', role);
    if (!role) {
      console.log('Пользователь не авторизован, редирект на главную');
      navigate('/');
      return;
    }
    if (role !== 'ADMIN') {
      console.log('Роль пользователя не ADMIN, редирект на главную');
      navigate('/');
    } else {
      console.log('Пользователь - админ, доступ разрешён');
    }
  }, [role, navigate]);

  // Загрузка статистики
  useEffect(() => {
    const fetchStatistics = async () => {
      setLoadingStats(true);
      console.log('Загрузка статистики...');
      try {
        const res = await axios.get('http://localhost:8080/admin/statistics', {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log('Статистика получена:', res.data);
        setStatistics(res.data);
      } catch (error) {
        console.error('Ошибка при загрузке статистики:', error);
      } finally {
        setLoadingStats(false);
      }
    };

    if (token) {
      fetchStatistics();
    } else {
      console.log('Нет токена, статистика не загружается');
    }
  }, [token]);

  const handleDeleteBook = async () => {
    if (!bookIdToDelete) {
      console.log('ID книги для удаления не указан');
      return;
    }

    console.log(`Запрос на удаление книги с ID: ${bookIdToDelete}`);
    try {
      await axios.delete(`http://localhost:8080/admin/book/${bookIdToDelete}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Книга успешно удалена');
      setDeleteStatus('Книга успешно удалена');
      setBookIdToDelete('');
      // Обновим статистику после удаления
      const res = await axios.get('http://localhost:8080/admin/statistics', {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('Обновленная статистика:', res.data);
      setStatistics(res.data);
    } catch (error) {
      console.error('Ошибка при удалении книги:', error);
      setDeleteStatus('Ошибка при удалении книги');
    }
  };

  if (role !== 'ADMIN') {
    console.log('Доступ запрещён. Пользователь не админ или не авторизован.');
    return null;
  }

  return (
    <div style={{ padding: '40px', backgroundColor: '#0D1A26', minHeight: '100vh', color: 'white' }}>
      <h1>Админ панель</h1>

      <section style={{ marginBottom: '30px' }}>
        <h2>Удалить книгу по ID</h2>
        <input
          type="number"
          placeholder="Введите ID книги"
          value={bookIdToDelete}
          onChange={e => setBookIdToDelete(e.target.value)}
          style={{ padding: '8px', fontSize: '16px', marginRight: '10px', width: '200px' }}
        />
        <button
          onClick={handleDeleteBook}
          style={{
            padding: '8px 16px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: '#BD935C',
            border: 'none',
            borderRadius: '4px',
            color: 'black',
          }}
        >
          Удалить
        </button>
        {deleteStatus && <p style={{ marginTop: '10px' }}>{deleteStatus}</p>}
      </section>

      <section>
        <h2>Статистика</h2>
        {loadingStats && <p>Загрузка статистики...</p>}
        {statistics && (
          <ul>
            <li>Всего книг: {statistics.totalBooks}</li>
            <li>Всего обменов: {statistics.totalExchanges}</li>
            <li>Подтверждённых обменов: {statistics.confirmed}</li>
            <li>Отклонённых обменов: {statistics.rejected}</li>
          </ul>
        )}
      </section>
    </div>
  );
};

export default AdminPage;
