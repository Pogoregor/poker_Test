import { useState, useEffect } from 'react';
import { getLeaderboard } from '../api';
import { LeaderboardEntry } from '../types';

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState<'all' | 'year' | 'month'>('all');

  useEffect(() => {
    loadLeaderboard();
  }, [period]);

  const loadLeaderboard = async () => {
    setLoading(true);
    try {
      const data = await getLeaderboard(period);
      setEntries(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Рейтинг</h2>
      
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {(['all', 'year', 'month'] as const).map((p) => (
          <button
            key={p}
            className={`btn ${period === p ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setPeriod(p)}
          >
            {p === 'all' ? 'Всё время' : p === 'year' ? 'Год' : 'Месяц'}
          </button>
        ))}
      </div>

      <div style={{ 
        display: 'grid', 
        gap: 8,
        fontSize: 14 
      }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '40px 1fr 80px',
          padding: '8px 12px',
          fontWeight: 600,
          color: 'var(--text-secondary)'
        }}>
          <span>#</span>
          <span>Игрок</span>
          <span>Очки</span>
        </div>
        
        {entries.map((entry, index) => (
          <div
            key={entry.user_id}
            className="card"
            style={{ 
              display: 'grid', 
              gridTemplateColumns: '40px 1fr 80px',
              alignItems: 'center',
              padding: '12px'
            }}
          >
            <span style={{ 
              fontWeight: 600,
              color: index < 3 ? 'var(--primary)' : 'var(--text-secondary)'
            }}>
              {index + 1}
            </span>
            <div>
              <div style={{ fontWeight: 500 }}>{entry.username}</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                {entry.tournaments_count} турниров
              </div>
            </div>
            <div style={{ textAlign: 'right', fontWeight: 600 }}>
              {entry.total_points}
            </div>
          </div>
        ))}
      </div>
      
      {entries.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          Нет данных
        </p>
      )}
    </div>
  );
}
