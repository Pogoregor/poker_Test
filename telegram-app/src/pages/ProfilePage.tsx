import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { getUserHistory, updateProfile } from '../api';

export default function ProfilePage() {
  const { user, refreshUser } = useUser();
  const [history, setHistory] = useState<any[]>([]);
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadHistory();
      setUsername(user.username);
    }
  }, [user]);

  const loadHistory = async () => {
    if (!user) return;
    try {
      const data = await getUserHistory(user.id);
      setHistory(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    try {
      await updateProfile(user.id, { username });
      await refreshUser();
      setEditing(false);
    } catch (error) {
      alert('Ошибка сохранения');
    }
  };

  if (!user) return <div className="loading">Загрузка...</div>;

  const stats = {
    total: history.length,
    wins: history.filter(h => h.position === 1).length,
    top3: history.filter(h => h.position && h.position <= 3).length,
  };

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Профиль</h2>
      
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          {user.avatar_url ? (
            <img 
              src={user.avatar_url} 
              alt={user.username}
              style={{ width: 64, height: 64, borderRadius: '50%' }}
            />
          ) : (
            <div style={{ 
              width: 64, 
              height: 64, 
              borderRadius: '50%', 
              background: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: 24
            }}>
              {user.username?.[0]?.toUpperCase()}
            </div>
          )}
          
          {editing ? (
            <div style={{ flex: 1 }}>
              <input
                className="input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Никнейм"
              />
            </div>
          ) : (
            <div>
              <div style={{ fontWeight: 600, fontSize: 18 }}>{user.username}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: 14 }}>
                {user.role === 'admin' ? 'Администратор' : 'Игрок'}
              </div>
            </div>
          )}
        </div>
        
        {editing ? (
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-primary" onClick={handleSave}>Сохранить</button>
            <button className="btn btn-secondary" onClick={() => setEditing(false)}>Отмена</button>
          </div>
        ) : (
          <button className="btn btn-secondary" onClick={() => setEditing(true)}>
            Изменить профиль
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 600 }}>{stats.total}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Турниров</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 600, color: 'var(--success)' }}>{stats.wins}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Побед</div>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 600, color: 'var(--primary)' }}>{stats.top3}</div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Топ-3</div>
        </div>
      </div>

      <h3 style={{ marginBottom: 12 }}>История турниров</h3>
      
      {loading ? (
        <div className="loading">Загрузка...</div>
      ) : history.length > 0 ? (
        history.map((item, index) => (
          <div key={index} className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontWeight: 500 }}>{item.tournament_title}</span>
              <span style={{ color: item.position <= 3 ? 'var(--primary)' : 'var(--text-secondary)' }}>
                #{item.position}
              </span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              {item.tournament_date && new Date(item.tournament_date).toLocaleDateString('ru-RU')}
              {item.bounty_count > 0 && ` • ${item.bounty_count} баунти`}
            </div>
          </div>
        ))
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          Нет сыгранных турниров
        </p>
      )}
    </div>
  );
}
