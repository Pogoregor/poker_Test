import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTVSocket } from '../hooks/useTVSocket';

export default function AdminPanel() {
  const { id } = useParams<{ id: string }>();
  const tournamentId = id ? parseInt(id) : 1;
  const navigate = useNavigate();
  const { state, connected, emit } = useTVSocket(tournamentId);
  
  const [playerId, setPlayerId] = useState('');
  const [manualPlayers, setManualPlayers] = useState('');

  const handlePlay = () => emit('control:play', {});
  const handlePause = () => emit('control:pause', {});
  const handleNextLevel = () => emit('control:next_level', {});
  const handleRestartLevel = () => emit('control:restart_level', {});

  const handleBust = () => {
    if (playerId) {
      emit('control:bust', { player_id: parseInt(playerId) });
      setPlayerId('');
    }
  };

  const handleRebuy = () => {
    if (playerId) {
      emit('control:rebuy', { player_id: parseInt(playerId) });
      setPlayerId('');
    }
  };

  const handleCorrectPlayers = () => {
    if (manualPlayers) {
      emit('control:correct_players', { remaining_players: parseInt(manualPlayers) });
      setManualPlayers('');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Панель управления</h1>
        <div style={{ color: connected ? '#00d4aa' : '#ff4444' }}>
          {connected ? 'Подключено' : 'Отключено'}
        </div>
      </div>

      <div className="admin-grid">
        <div className="admin-section">
          <h3>Таймер</h3>
          <div style={{ 
            fontSize: 48, 
            textAlign: 'center', 
            marginBottom: 16,
            fontWeight: 800,
            fontVariantNumeric: 'tabular-nums'
          }}>
            {formatTime(state.time_remaining)}
          </div>
          <div className="control-row">
            <button className="btn btn-primary" onClick={handlePlay}>▶ Play</button>
            <button className="btn btn-secondary" onClick={handlePause}>⏸ Pause</button>
          </div>
          <div className="control-row">
            <button className="btn btn-secondary" onClick={handleNextLevel}>Следующий уровень</button>
            <button className="btn btn-secondary" onClick={handleRestartLevel}>Перезапуск</button>
          </div>
        </div>

        <div className="admin-section">
          <h3>Уровень: {state.current_level + 1}</h3>
          {state.levels[state.current_level] && (
            <div style={{ marginBottom: 12 }}>
              <div>Блайнды: {state.levels[state.current_level].sb} / {state.levels[state.current_level].bb}</div>
              <div>Анте: {state.levels[state.current_level].ante}</div>
              <div>Длительность: {state.levels[state.current_level].duration} мин</div>
            </div>
          )}
        </div>

        <div className="admin-section">
          <h3>Игроки</h3>
          <div style={{ marginBottom: 12 }}>
            <div>Осталось: <strong>{state.remaining_players}</strong></div>
            <div>Всего стартовало: <strong>{state.total_players}</strong></div>
          </div>
          <div className="control-row">
            <input
              className="input"
              placeholder="Кол-во игроков"
              value={manualPlayers}
              onChange={(e) => setManualPlayers(e.target.value)}
            />
            <button className="btn btn-secondary" onClick={handleCorrectPlayers}>±</button>
          </div>
        </div>

        <div className="admin-section">
          <h3>Ребаи</h3>
          <div style={{ marginBottom: 12 }}>
            Всего ребаев: <strong>{state.rebuy_count}</strong>
          </div>
          <div className="control-row">
            <input
              className="input"
              placeholder="ID игрока"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
            />
            <button className="btn btn-primary" onClick={handleRebuy}>+ Ребай</button>
          </div>
        </div>

        <div className="admin-section" style={{ gridColumn: '1 / -1' }}>
          <h3>Выбывание (Аут)</h3>
          <div className="control-row">
            <input
              className="input"
              placeholder="ID игрока"
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value)}
            />
            <button className="btn btn-danger" onClick={handleBust}>Аут</button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <button className="btn btn-secondary" onClick={() => navigate(`/tournament/${tournamentId}`)}>
          Открыть TV экран
        </button>
      </div>
    </div>
  );
}
