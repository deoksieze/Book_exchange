import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const CatCard = ({ cat, onClick }) => {
  const { favorites, setFavorites, setAvatar } = useContext(AuthContext);
  const isFavorite = favorites.some(fav => fav.id === cat.id);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (isFavorite) {
      setFavorites(prev => prev.filter(fav => fav.id !== cat.id));
    } else {
      setFavorites(prev => [...prev, cat]);
    }
  };

  const handleImageClick = () => {
    setAvatar(cat.url);
  };

  const rarityColors = {
    'обычный': '#A8A878',
    'редкий': '#6890F0',
    'легендарный': '#F8D030',
    'эпический': '#B8A038'
  };

  return (
    <div style={styles.card}>
      <img
        src={cat.url}
        alt={cat.name}
        style={styles.image}
        onClick={handleImageClick}
      />
      <div style={styles.info}>
        <h3 style={styles.name}>{cat.name}</h3>
        <div style={styles.tags}>
          <span style={styles.tag}>{cat.color}</span>
          <span style={{
            ...styles.tag,
            backgroundColor: rarityColors[cat.rarity] || '#A8A878'
          }}>
            {cat.rarity}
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
    overflow: 'hidden',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
    ':hover': {
      transform: 'translateY(-5px)'
    }
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    cursor: 'pointer'
  },
  info: {
    padding: '15px',
    textAlign: 'center'
  },
  name: {
    margin: '0 0 10px 0',
    fontSize: '18px',
    color: '#333'
  },
  tags: {
    display: 'flex',
    justifyContent: 'center',
    gap: '8px',
    marginBottom: '12px'
  },
  tag: {
    padding: '4px 8px',
    borderRadius: '12px',
    backgroundColor: '#FFC0CB',
    fontSize: '12px',
    color: 'white'
  },
  favoriteButton: {
    padding: '8px 12px',
    backgroundColor: '#FF69B4',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#FF1493'
    }
  }
};

export default CatCard;