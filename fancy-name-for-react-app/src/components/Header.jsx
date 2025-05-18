import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

export default function Header() {
  const { username, avatar, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  return (
    <header style={styles.header}>
      <nav style={styles.nav}>
        <div style={styles.links}>
          <Link to="/main" style={styles.link}>Главная</Link>
          <Link to = "/userBookPage" style={styles.link}>Мои книги</Link>
          <Link to = "/myTrades" style={styles.link}>Мои обмены (настоящие)</Link>      
          <Link to = "/admin" style={styles.link}>Админу</Link>      
        </div>
        <div style={styles.profile} onClick={() => navigate('/profile')}>
          <img src={avatar} alt="Аватар" style={styles.avatar} />
          <span>{username}</span>
        </div>
      </nav>
    </header>
  );
}

const styles = {
  header: {
    padding: '10px 20px',
    backgroundColor: '#BD935C',
    display: 'flex',
    justifyContent: 'center',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  nav: {
    width: '100%',
    maxWidth: '1200px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  links: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    color: '#333',
    textDecoration: 'none',
    fontWeight: 'bold',
    fontSize: '18px',
    cursor: 'pointer',
  },
  profile: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  avatar: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    objectFit: 'cover',
  }
};
