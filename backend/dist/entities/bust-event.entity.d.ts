import { Tournament } from './tournament.entity';
import { TournamentPlayer } from './tournament-player.entity';
export declare class BustEvent {
    id: number;
    tournament_id: number;
    tournament: Tournament;
    player_id: number;
    player: TournamentPlayer;
    position: number;
    timestamp: Date;
}
