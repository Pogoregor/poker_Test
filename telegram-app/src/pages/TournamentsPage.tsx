import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Tournament } from '../types';
import { getTournaments, registerForTournament, unregisterFromTournament } from '../api';
import { useUser } from '../context/UserContext';

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();

  useEffect(() => {
    loadTournaments();
  }, []);

  const loadTournaments = async () => {
    try {
      const data = await getTournaments();
      setTournaments(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (tournamentId: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      await registerForTournament(tournamentId, user.id);
      loadTournaments();
    } catch (error) {
      alert('Ошибка регистрации');
    }
  };

  const handleUnregister = async (tournamentId: number, e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      await unregisterFromTournament(tournamentId, user.id);
      loadTournaments();
    } catch (error) {
      console.error(error);
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { 
      day: 'numeric', 
      month: 'long', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) return <div className="loading">Загрузка...</div>;

  return (
    <div>
      <h2 style={{ marginBottom: 16 }}>Турниры</h2>
      
      {tournaments.map((tournament) => (
        <Link 
          to={`/tournaments/${tournament.id}`} 
          key={tournament.id}
          style={{ textDecoration: 'none', color: 'inherit' }}
        >
          <div className="card">
            <h3 style={{ marginBottom: 8 }}>{tournament.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>
              {formatDate(tournament.start_time)}
            </p>
            {tournament.description && (
              <p style={{ marginBottom: 12, fontSize: 14 }}>{tournament.description}</p>
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                {tournament.max_players ? `Макс. ${tournament.max_players} игроков` : 'Без лимита'}
              </span>
              {tournament.status === 'upcoming' && user && (
                <button 
                  className="btn btn-primary"
                  onClick={(e) => handleRegister(tournament.id, e)}
                >
                  Записаться
                </button>
              )}
            </div>
          </div>
        </Link>
      ))}
      
      {tournaments.length === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
          Нет запланированных турниров
        </p>
      )}
    </div>
  );
}
