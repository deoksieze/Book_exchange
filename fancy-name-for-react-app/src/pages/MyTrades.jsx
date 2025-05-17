import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const STATUS_COLORS = {
  PENDING: 'orange',
  CONFIRMED: 'green',
  REJECTED: 'red',
};

const MyTrades = () => {
  const [sentTrades, setSentTrades] = useState([]);
  const [receivedTrades, setReceivedTrades] = useState([]);
const { token } = useContext(AuthContext);

  useEffect(() => {
  const fetchTrades = async () => {
    try {
      const [sentRes, receivedRes] = await Promise.all([
        axios.get(`http://localhost:8080/exchanges/sent`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
        axios.get(`http://localhost:8080/exchanges/received`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      ]);

      setSentTrades(sentRes.data);
      setReceivedTrades(receivedRes.data);
    } catch (error) {
      console.error('Ошибка при загрузке обменов:', error);
    }
  };

  fetchTrades();
}, [token]); // <- вот здесь пустой массив


  const handleRespond = async (tradeId, accepted) => {
  const url = accepted
    ? `http://localhost:8080/exchanges/confirm/${tradeId}`
    : `http://localhost:8080/exchanges/reject/${tradeId}`;

  try {
    await axios.put(url, null, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Обновляем статус обмена в локальном состоянии
    setReceivedTrades(prev =>
      prev.map(t =>
        t.id === tradeId
          ? { ...t, status: accepted ? 'CONFIRMED' : 'REJECTED' }
          : t
      )
    );
  } catch (error) {
    console.error('Ошибка при ответе на обмен:', error);
  }
};


  return (
    <div style={{ backgroundColor: '#0D1A26', minHeight: '100vh', padding: '40px 20px', color: 'white' }}>
      <h1 style={{ textAlign: 'center', fontSize: '32px', marginBottom: '30px' }}>
        Мои обмены
      </h1>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        {/* Предложенные обмены */}
        <div style={{ flex: 1 }}>
          <h2>Вы предложили</h2>
          {sentTrades.length === 0 ? (
            <p>Нет предложенных обменов</p>
          ) : (
            sentTrades.map(trade => (
              <div key={trade.id} style={styles.tradeCard}>
                <p><strong>Книга:</strong> {trade.bookTitle}</p>
                <p><strong>Кому:</strong> {trade.creatorName}</p>
                <p><strong>Статус:</strong> <span style={{ color: STATUS_COLORS[trade.exchangeStatus] }}>{trade.exchangeStatus}</span></p>
              </div>
            ))
          )}
        </div>

        {/* Полученные обмены */}
        <div style={{ flex: 1 }}>
          <h2>Вам предложили</h2>
          {receivedTrades.length === 0 ? (
            <p>Нет входящих обменов</p>
          ) : (
            receivedTrades.map(trade => (
              <div key={trade.id} style={styles.tradeCard}>
                <p><strong>Книга:</strong> {trade.bookTitle}</p>
                <p><strong>От кого:</strong> {trade.requesterName}</p>
                <p><strong>Статус:</strong> <span style={{ color: STATUS_COLORS[trade.exchangeStatus] }}>{trade.exchangeStatus}</span></p>
                {trade.exchangeStatus === 'PENDING' && (
                  <div style={{ marginTop: '10px' }}>
                    <button
                      onClick={() => handleRespond(trade.id, true)}
                      style={{ ...styles.button, backgroundColor: 'green' }}
                    >
                      Принять
                    </button>
                    <button
                      onClick={() => handleRespond(trade.id, false)}
                      style={{ ...styles.button, backgroundColor: 'red' }}
                    >
                      Отклонить
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  tradeCard: {
    border: '1px solid #BD935C',
    borderRadius: '8px',
    padding: '15px',
    marginBottom: '15px',
    backgroundColor: '#132B3A',
  },
  button: {
    color: 'white',
    border: 'none',
    padding: '6px 12px',
    borderRadius: '6px',
    cursor: 'pointer',
    marginRight: '10px',
  },
};

export default MyTrades;
