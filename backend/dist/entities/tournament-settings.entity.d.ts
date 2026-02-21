import { Tournament } from './tournament.entity';
export declare class TournamentSettings {
    id: number;
    tournament_id: number;
    tournament: Tournament;
    current_level_index: number;
    level_start_time: Date;
    is_paused: boolean;
    total_players: number;
    remaining_players: number;
    rebuy_count: number;
}
