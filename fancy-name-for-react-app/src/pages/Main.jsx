import { useEffect, useState } from 'react';
import axios from 'axios';
import BookCard from '../components/BookCard';

const conditionOptions = ['', 'NEW', 'GOOD', 'USED', 'DAMAGED'];

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [filter, setFilter] = useState({
    author: null,
    title: null,
    condition: null,
    minYear: null,
    maxYear: null
  });

  const [loading, setLoading] = useState(false);

  const fetchBooks = async () => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8080/books/filtered', {
        ...filter,
        minYear: filter.minYear ? parseInt(filter.minYear) : null,
        maxYear: filter.maxYear ? parseInt(filter.maxYear) : null
      });
      setBooks(response.data.items || []);
    } catch (error) {
      console.error('Ошибка при получении книг:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilter(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchBooks();
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Библиотека</h1>

      <form style={styles.filters} onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Название книги"
          value={filter.title}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          name="author"
          placeholder="Автор"
          value={filter.author}
          onChange={handleChange}
          style={styles.input}
        />
        <select
          name="condition"
          value={filter.condition}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="">Любое состояние</option>
          {conditionOptions.filter(c => c).map(cond => (
            <option key={cond} value={cond}>
              {cond}
            </option>
          ))}
        </select>
        <input
          type="number"
          name="minYear"
          placeholder="Мин. год"
          value={filter.minYear}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="number"
          name="maxYear"
          placeholder="Макс. год"
          value={filter.maxYear}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Фильтровать
        </button>
      </form>

      {loading ? (
        <p style={{ textAlign: 'center', color: 'white' }}>Загрузка...</p>
      ) : (
        <div style={styles.grid}>
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: '#0D1A26',
    minHeight: '100vh',
    padding: '40px 20px',
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#BD935C',
  },
  filters: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '15px',
    justifyContent: 'center',
    marginBottom: '30px',
  },
  input: {
    padding: '10px 15px',
    borderRadius: '8px',
    fontSize: '14px',
    border: '1px solid #BD935C',
    backgroundColor: '#fff',
    minWidth: '180px',
  },
  select: {
    padding: '10px 15px',
    borderRadius: '8px',
    fontSize: '14px',
    border: '1px solid #BD935C',
    backgroundColor: '#fff',
    minWidth: '180px',
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#BD935C',
    color: 'white',
    fontSize: '14px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px',
  },
};
