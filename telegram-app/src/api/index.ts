const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || 'Request failed');
  }
  
  return response.json();
}

export const authUser = (data: { telegram_id: string; username?: string }) =>
  fetchApi<any>('/users/auth', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const getProfile = (telegramId: string) =>
  fetchApi<any>(`/users/profile/${telegramId}`);

export const updateProfile = (id: number, data: { username?: string; avatar_url?: string }) =>
  fetchApi<any>(`/users/profile/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const getTournaments = (status?: string) =>
  fetchApi<any[]>(`/tournaments${status ? `?status=${status}` : ''}`);

export const getTournament = (id: number) =>
  fetchApi<any>(`/tournaments/${id}`);

export const createTournament = (data: any) =>
  fetchApi<any>('/tournaments', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const updateTournament = (id: number, data: any) =>
  fetchApi<any>(`/tournaments/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const registerForTournament = (id: number, userId: number) =>
  fetchApi<any>(`/tournaments/${id}/register`, {
    method: 'POST',
    body: JSON.stringify({ user_id: userId }),
  });

export const unregisterFromTournament = (id: number, userId: number) =>
  fetchApi<void>(`/tournaments/${id}/register`, {
    method: 'DELETE',
    body: JSON.stringify({ user_id: userId }),
  });

export const getTournamentPlayers = (id: number) =>
  fetchApi<any[]>(`/tournaments/${id}/players`);

export const startTournament = (id: number) =>
  fetchApi<any>(`/tournaments/${id}/start`, { method: 'POST' });

export const bustPlayer = (id: number, playerId: number, position?: number) =>
  fetchApi<any>(`/tournaments/${id}/bust`, {
    method: 'POST',
    body: JSON.stringify({ player_id: playerId, position }),
  });

export const addRebuy = (id: number, playerId: number) =>
  fetchApi<any>(`/tournaments/${id}/rebuy`, {
    method: 'POST',
    body: JSON.stringify({ player_id: playerId }),
  });

export const addPlayer = (id: number, userId: number) =>
  fetchApi<any>(`/tournaments/${id}/add_player`, {
    method: 'POST',
    body: JSON.stringify({ user_id: userId }),
  });

export const finishTournament = (id: number, results: any[]) =>
  fetchApi<any>(`/tournaments/${id}/finish`, {
    method: 'POST',
    body: JSON.stringify({ results }),
  });

export const getTournamentSettings = (id: number) =>
  fetchApi<any>(`/tournaments/${id}/settings`);

export const updateTournamentSettings = (id: number, data: any) =>
  fetchApi<any>(`/tournaments/${id}/settings`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

export const getLeaderboard = (period?: 'all' | 'year' | 'month') =>
  fetchApi<any[]>(`/leaderboard${period ? `?period=${period}` : ''}`);

export const getUserHistory = (userId: number) =>
  fetchApi<any[]>(`/leaderboard/user/${userId}`);

export const getTournamentResults = (tournamentId: number) =>
  fetchApi<any[]>(`/leaderboard/tournament/${tournamentId}`);

export const getTemplates = () =>
  fetchApi<any[]>('/tournaments/templates/all');

export const createTemplate = (data: any) =>
  fetchApi<any>('/tournaments/templates', {
    method: 'POST',
    body: JSON.stringify(data),
  });
