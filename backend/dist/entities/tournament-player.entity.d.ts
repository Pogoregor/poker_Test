import { Tournament } from './tournament.entity';
import { User } from './user.entity';
export declare enum PlayerStatus {
    REGISTERED = "registered",
    BUSTED = "busted",
    FINISHED = "finished"
}
export declare class TournamentPlayer {
    id: number;
    tournament_id: number;
    tournament: Tournament;
    user_id: number;
    user: User;
    registered_at: Date;
    status: PlayerStatus;
    final_position: number;
    bounty_count: number;
    rebuys: number;
}
