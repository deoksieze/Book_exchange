import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import CatCard from '../components/CatCard';

const catsData = [
  { id: 1, name: 'Барсик', color: 'серый', rarity: 'обычный' },
  { id: 2, name: 'Мурзик', color: 'черный', rarity: 'редкий' },
  { id: 3, name: 'Васька', color: 'рыжий', rarity: 'обычный' },
  { id: 4, name: 'Рыжик', color: 'рыжий', rarity: 'легендарный' },
  { id: 5, name: 'Черныш', color: 'черный', rarity: 'эпический' },
].map(cat => ({
  ...cat,
  url: `images/cat_${cat.id.toString().padStart(2, '0')}.jpg`,
  tags: [cat.color, cat.rarity]
}));

const rarityOptions = ['все', 'обычный', 'редкий', 'легендарный', 'эпический'];

export default function Main() {
  const { setAvatar } = useContext(AuthContext);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('все');

  const filteredCats = catsData.filter(cat => {
    const matchesSearch = cat.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRarity = selectedRarity === 'все' || cat.rarity === selectedRarity;
    return matchesSearch && matchesRarity;
  });

  const handleCatClick = (url) => {
    setAvatar(url);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Поиск картинок</h1>
      
      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Поиск по имени кота"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        
        <select
          value={selectedRarity}
          onChange={(e) => setSelectedRarity(e.target.value)}
          style={styles.raritySelect}
        >
          {rarityOptions.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div style={styles.catsGrid}>
        {filteredCats.map(cat => (
          <CatCard
            key={cat.id}
            cat={cat}
            onClick={() => handleCatClick(cat.url)}
          />
        ))}
      </div>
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
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  searchInput: {
    padding: '10px 15px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #0C2A24',
    backgroundColor: '#BD935C',
    width: '300px',
    outline: 'none',
  },
  raritySelect: {
    padding: '10px 15px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #BD935C',
    backgroundColor: '#BD935C',
    cursor: 'pointer',
  },
  catsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    justifyContent: 'center',
  }
};