export interface User {
  id: number;
  telegram_id: string;
  username: string;
  avatar_url: string | null;
  role: 'user' | 'admin';
}

export interface Tournament {
  id: number;
  title: string;
  description: string | null;
  start_time: string;
  max_players: number | null;
  status: 'upcoming' | 'active' | 'finished' | 'cancelled';
  scoring_type: 'standard' | 'bounty' | 'custom';
  scoring_settings: {
    places?: Record<string, number>;
    bounty_points?: number;
    points_for_participation?: number;
  } | null;
  rebuy_cost: number | null;
  starting_stack: number;
  template_id: number | null;
  created_by: number;
  created_at: string;
}

export interface TournamentPlayer {
  id: number;
  tournament_id: number;
  user_id: number;
  user?: User;
  registered_at: string;
  status: 'registered' | 'busted' | 'finished';
  final_position: number | null;
  bounty_count: number;
  rebuys: number;
}

export interface TournamentSettings {
  id: number;
  tournament_id: number;
  current_level_index: number;
  level_start_time: string | null;
  is_paused: boolean;
  total_players: number;
  remaining_players: number;
  rebuy_count: number;
}

export interface LevelTemplate {
  id: number;
  name: string;
  levels: Array<{
    level: number;
    sb: number;
    bb: number;
    ante: number;
    duration: number;
  }>;
  background_url: string | null;
  theme_settings: Record<string, any> | null;
}

export interface LeaderboardEntry {
  user_id: number;
  username: string;
  avatar_url: string | null;
  total_points: string;
  tournaments_count: string;
  wins: string;
  top3: string;
}
