import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import CatCard from '../components/CatCard';

const Favorites = () => {
  const { favorites, setFavorites } = useContext(AuthContext);

  const handleRemove = (id) => {
    setFavorites((prev) => prev.filter(cat => cat.id !== id));
  };

  return (
    <div style={{ backgroundColor: '#0D1A26', minHeight: '100vh', padding: '40px 20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px', fontSize: '32px', fontWeight: 'bold', color: "white" }}>
        Избранное
      </h1>

      {favorites.length === 0 ? (
        <p style={{ textAlign: 'center', fontSize: '20px', color: '#555' }}>
          У вас пока нет избранных картинок
        </p>
      ) : (
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '20px'
        }}>
          {favorites.map(cat => (
            <CatCard
              key={cat.id}
              cat={cat}
              isFavorite={true}
              onClick={() => handleRemove(cat.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
