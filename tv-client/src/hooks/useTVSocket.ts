import { useState, useEffect, useCallback } from 'react';
import { io, Socket } from 'socket.io-client';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3001/tournament';

interface TournamentState {
  tournament_id: number | null;
  title: string;
  current_level: number;
  levels: Level[];
  time_remaining: number;
  is_paused: boolean;
  remaining_players: number;
  total_players: number;
  rebuy_count: number;
  starting_stack: number;
}

interface Level {
  level: number;
  sb: number;
  bb: number;
  ante: number;
  duration: number;
}

export function useTVSocket(tournamentId: number | null) {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [state, setState] = useState<TournamentState>({
    tournament_id: null,
    title: '',
    current_level: 0,
    levels: [],
    time_remaining: 0,
    is_paused: true,
    remaining_players: 0,
    total_players: 0,
    rebuy_count: 0,
    starting_stack: 10000,
  });
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const newSocket = io(WS_URL, {
      transports: ['websocket'],
    });

    newSocket.on('connect', () => {
      setConnected(true);
      if (tournamentId) {
        newSocket.emit('join:tournament', { tournament_id: tournamentId });
      }
    });

    newSocket.on('disconnect', () => {
      setConnected(false);
    });

    newSocket.on('tournament_started', (data) => {
      setState(prev => ({
        ...prev,
        ...data,
        is_paused: true,
      }));
    });

    newSocket.on('player_busted', (data) => {
      setState(prev => ({
        ...prev,
        remaining_players: data.remaining_players,
      }));
    });

    newSocket.on('player_count_corrected', (data) => {
      setState(prev => ({
        ...prev,
        remaining_players: data.remaining_players,
      }));
    });

    newSocket.on('time_update', (data) => {
      setState(prev => ({
        ...prev,
        time_remaining: data.time_remaining,
        is_paused: data.is_paused,
      }));
    });

    newSocket.on('level_changed', (data) => {
      setState(prev => ({
        ...prev,
        current_level: data.level_index,
        time_remaining: data.duration * 60,
      }));
    });

    newSocket.on('rebuy_added', (data) => {
      setState(prev => ({
        ...prev,
        rebuy_count: data.rebuy_count,
      }));
    });

    newSocket.on('control:play', () => {
      setState(prev => ({ ...prev, is_paused: false }));
    });

    newSocket.on('control:pause', () => {
      setState(prev => ({ ...prev, is_paused: true }));
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, [tournamentId]);

  const emit = useCallback((event: string, data: any) => {
    if (socket && tournamentId) {
      socket.emit(event, { tournament_id: tournamentId, ...data });
    }
  }, [socket, tournamentId]);

  return { state, connected, emit, socket };
}
