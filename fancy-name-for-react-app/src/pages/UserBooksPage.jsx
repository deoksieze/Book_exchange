import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const initialForm = {
  title: '',
  author: '',
  yearReleased: '',
  description: '',
  condition: 'NEW',
  address: ''
};

const conditionOptions = ['NEW', 'GOOD', 'USED', 'DAMAGED'];

export default function UserBooksPage() {
  const { user } = useContext(AuthContext);
  const { token } = useContext(AuthContext)
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingBookId, setEditingBookId] = useState(null);
  const {id} = useContext(AuthContext)

  useEffect(() => {
    fetchUserBooks();
  }, []);

  const fetchUserBooks = async () => {
    try {
      const res = await axios.post('http://localhost:8080/books/filtered',
        {
            userId: id
        }
      );
      setBooks(res.data.items);
    } catch (err) {
      console.error('Ошибка при получении книг пользователя', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      yearReleased: parseInt(form.yearReleased, 10),
      address: "adress"
    };

    try {
      if (editingBookId) {
        await axios.put(`http://localhost:8080/books/${editingBookId}`, payload, {
                    headers: {
          Authorization: `Bearer ${token}`,
        },
        } 
        );
      } else {
        await axios.post('http://localhost:8080/books', payload, {
                    headers: {
          Authorization: `Bearer ${token}`,
        },
        } );
      }
      setForm(initialForm);
      setEditingBookId(null);
      fetchUserBooks();
    } catch (err) {
      console.error('Ошибка при сохранении книги', err);
    }
  };

  const handleEdit = (book) => {
    setForm({
      title: book.title,
      author: book.author,
      yearReleased: book.yearReleased,
      description: book.description,
      condition: book.condition,
      address: book.address
    });
    setEditingBookId(book.id);
  };

  const handleCancel = () => {
    setForm(initialForm);
    setEditingBookId(null);
  };

  const handleDelete = async (id) => {
  if (!window.confirm('Вы уверены, что хотите удалить книгу?')) return;

  try {
    await axios.delete(`http://localhost:8080/books/${id}`, {
                    headers: {
          Authorization: `Bearer ${token}`,
        },
        } );
    setBooks(prev => prev.filter(book => book.id !== id));
  } catch (error) {
    console.error('Ошибка при удалении книги:', error);
    alert('Не удалось удалить книгу');
  }
};


  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Мои книги</h1>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="title"
          placeholder="Название"
          value={form.title}
          onChange={handleInputChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="author"
          placeholder="Автор"
          value={form.author}
          onChange={handleInputChange}
          required
          style={styles.input}
        />
        <input
          type="number"
          name="yearReleased"
          placeholder="Год выпуска"
          value={form.yearReleased}
          onChange={handleInputChange}
          required
          style={styles.input}
        />
        <textarea
          name="description"
          placeholder="Описание"
          value={form.description}
          onChange={handleInputChange}
          required
          style={styles.textarea}
        />
        <select
          name="condition"
          value={form.condition}
          onChange={handleInputChange}
          required
          style={styles.input}
        >
          {conditionOptions.map(cond => (
            <option key={cond} value={cond}>{cond}</option>
          ))}
        </select>
        <div style={styles.formActions}>
          <button type="submit" style={styles.button}>
            {editingBookId ? 'Сохранить изменения' : 'Добавить книгу'}
          </button>
          {editingBookId && (
            <button type="button" onClick={handleCancel} style={styles.cancelButton}>
              Отмена
            </button>
          )}
        </div>
      </form>

      <div style={styles.booksGrid}>
        {books.map(book => (
          <div key={book.id} style={styles.card}>
            <h3>{book.title}</h3>
            <p><strong>ID:</strong>{book.id}</p>
            <p><strong>Автор:</strong> {book.author}</p>
            <p><strong>Год:</strong> {book.yearReleased}</p>
            <p><strong>Состояние:</strong> {book.condition}</p>
            <p>{book.description}</p>
            <button onClick={() => handleEdit(book)} style={styles.editButton}>
              Редактировать
            </button>
            <button onClick={() => handleDelete(book.id)} style={styles.deleteButton}>
             Удалить
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px 20px',
    backgroundColor: '#0D1A26',
    minHeight: '100vh',
  },
  title: {
    textAlign: 'center',
    fontSize: '28px',
    marginBottom: '30px',
    color: '#aaa',

  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    maxWidth: '500px',
    margin: '0 auto 40px'
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc'
  },
  textarea: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '6px',
    border: '1px solid #ccc',
    resize: 'vertical'
  },
  formActions: {
    display: 'flex',
    gap: '10px'
  },
  button: {
    padding: '10px 15px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  cancelButton: {
    padding: '10px 15px',
    backgroundColor: '#ccc',
    color: 'black',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  booksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px'
  },
  card: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
  },
  editButton: {
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#2196F3',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer'
  },
  deleteButton: {
    backgroundColor: 'red',
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    marginLeft: '10px',
  }
};
