import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Tournament, TournamentPlayer } from '../types';
import { getTournament, getTournamentPlayers, registerForTournament, unregisterFromTournament } from '../api';
import { useUser } from '../context/UserContext';

export default function TournamentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useUser();
  const [tournament, setTournament] = useState<Tournament | null>(null);
  const [players, setPlayers] = useState<TournamentPlayer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const [tData, pData] = await Promise.all([
        getTournament(parseInt(id!)),
        getTournamentPlayers(parseInt(id!)),
      ]);
      setTournament(tData);
      setPlayers(pData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!user || !tournament) return;
    try {
      await registerForTournament(tournament.id, user.id);
      loadData();
    } catch (error) {
      alert('Ошибка регистрации');
    }
  };

  const handleUnregister = async () => {
    if (!user || !tournament) return;
    try {
      await unregisterFromTournament(tournament.id, user.id);
      loadData();
    } catch (error) {
      console.error(error);
    }
  };

  const isRegistered = players.some(p => p.user_id === user?.id && p.status === 'registered');

  if (loading) return <div className="loading">Загрузка...</div>;
  if (!tournament) return <div>Турнир не найден</div>;

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>{tournament.title}</h2>
      
      <div className="card" style={{ marginBottom: 16 }}>
        <p style={{ marginBottom: 8 }}>
          <strong>Дата:</strong> {new Date(tournament.start_time).toLocaleString('ru-RU')}
        </p>
        {tournament.description && (
          <p style={{ marginBottom: 8 }}>{tournament.description}</p>
        )}
        <p style={{ marginBottom: 8 }}>
          <strong>Статус:</strong> {tournament.status === 'upcoming' ? 'Ожидается' : 
            tournament.status === 'active' ? 'Идёт' : 'Завершён'}
        </p>
        {tournament.max_players && (
          <p style={{ marginBottom: 8 }}>
            <strong>Лимит:</strong> {tournament.max_players} игроков
          </p>
        )}
        {tournament.scoring_type === 'bounty' && (
          <p style={{ color: 'var(--primary)' }}>
            Турнир с баунти: {tournament.scoring_settings?.bounty_points} очков за баунти
          </p>
        )}
      </div>

      {tournament.status === 'upcoming' && user && (
        <div style={{ marginBottom: 16 }}>
          {isRegistered ? (
            <button className="btn btn-danger" onClick={handleUnregister}>
              Отменить запись
            </button>
          ) : (
            <button className="btn btn-primary" onClick={handleRegister}>
              Записаться
            </button>
          )}
        </div>
      )}

      <h3 style={{ marginBottom: 12 }}>
        Записавшиеся ({players.filter(p => p.status === 'registered').length})
      </h3>
      
      {players.filter(p => p.status === 'registered').length > 0 ? (
        <div style={{ display: 'grid', gap: 8 }}>
          {players.filter(p => p.status === 'registered').map(p => (
            <div key={p.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ 
                width: 36, 
                height: 36, 
                borderRadius: '50%', 
                background: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 600
              }}>
                {p.user?.username?.[0]?.toUpperCase()}
              </div>
              <span>{p.user?.username}</span>
            </div>
          ))}
        </div>
      ) : (
        <p style={{ color: 'var(--text-secondary)' }}>Пока никто не записался</p>
      )}
    </div>
  );
}
