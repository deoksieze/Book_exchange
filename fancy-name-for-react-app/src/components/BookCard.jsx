import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const BookCard = ({ book }) => {
  const { favorites, setFavorites } = useContext(AuthContext);
  const isFavorite = favorites.some(fav => fav.id === book.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      setFavorites(prev => prev.filter(fav => fav.id !== book.id));
    } else {
      setFavorites(prev => [...prev, book]);
    }
  };

  const conditionColors = {
    NEW: '#4CAF50',
    GOOD: '#2196F3',
    USED: '#FFC107',
    DAMAGED: '#F44336',
  };

  return (
    <div style={styles.card}>
      <div style={styles.info}>
        <h3 style={styles.title}>{book.title}</h3>
        <p style={styles.description}>
          {book.description?.slice(0, 100) || 'Описание отсутствует'}...
        </p>
        <div style={styles.tags}>
          <span style={styles.tag}>{book.author}</span>
          <span style={{
            ...styles.tag,
            backgroundColor: conditionColors[book.condition] || '#A8A878'
          }}>
            {book.condition}
          </span>
        </div>
        <button
          onClick={handleFavoriteClick}
          style={styles.favoriteButton}
        >
          {isFavorite ? '★ В избранном' : '☆ В избранное'}
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '16px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
    width: '200px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold',
    margin: '0',
    color: '#333',
  },
  description: {
    fontSize: '14px',
    color: '#555',
    margin: 0,
  },
  tags: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tag: {
    padding: '4px 8px',
    borderRadius: '12px',
    backgroundColor: '#9FAD7B',
    fontSize: '12px',
    color: 'white',
    whiteSpace: 'nowrap',
  },
  favoriteButton: {
    padding: '8px 12px',
    backgroundColor: '#0C2A24',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    alignSelf: 'center',
  }
};

export default BookCard;
