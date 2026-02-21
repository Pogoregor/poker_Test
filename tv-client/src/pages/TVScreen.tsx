import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTVSocket } from '../hooks/useTVSocket';

export default function TVScreen() {
  const { id } = useParams<{ id: string }>();
  const tournamentId = id ? parseInt(id) : 1;
  const { state, connected } = useTVSocket(tournamentId);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentLevel = state.levels[state.current_level] || {
    sb: 0,
    bb: 0,
    ante: 0,
    duration: 20,
  };

  const nextLevel = state.levels[state.current_level + 1];
  
  const avgStack = state.starting_stack && state.total_players && state.remaining_players
    ? Math.round((state.starting_stack * (state.total_players + state.rebuy_count)) / state.remaining_players)
    : 0;

  return (
    <div className="tv-container">
      <div className="tv-main">
        <div className="tv-header">
          <div className="tv-logo">POKER CLUB</div>
          <div style={{ color: connected ? '#00d4aa' : '#ff4444', fontSize: 12 }}>
            {connected ? '● LIVE' : '○ OFFLINE'}
          </div>
        </div>

        {state.title && (
          <div className="tv-title">{state.title}</div>
        )}

        <div className="blinds-display">
          <span className="blinds-small">{currentLevel.sb}</span>
          <span className="blinds-divider">/</span>
          <span className="blinds-big">{currentLevel.bb}</span>
          {currentLevel.ante > 0 && (
            <span className="ante">A: {currentLevel.ante}</span>
          )}
        </div>

        <div className={`timer-display ${state.is_paused ? 'paused' : ''}`}>
          {formatTime(state.time_remaining)}
        </div>

        <div className="level-info">
          <span>Уровень {state.current_level + 1}</span>
          {nextLevel && (
            <span>Следующий: {nextLevel.sb}/{nextLevel.bb}</span>
          )}
          <span>{currentLevel.duration} мин</span>
        </div>
      </div>

      <div className="tv-sidebar">
        <div className="stat-card">
          <div className="stat-label">Игроков осталось</div>
          <div className="stat-value accent">
            {state.remaining_players} / {state.total_players}
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-label">Средний стек</div>
          <div className="stat-value">{avgStack.toLocaleString()}</div>
        </div>

        {state.rebuy_count > 0 && (
          <div className="stat-card">
            <div className="stat-label">Всего ребаев</div>
            <div className="stat-value secondary">{state.rebuy_count}</div>
          </div>
        )}

        <div className="stat-card">
          <div className="stat-label">Начальный стек</div>
          <div className="stat-value">{state.starting_stack.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}
