import { Tournament } from './tournament.entity';
import { User } from './user.entity';
export declare class Leaderboard {
    id: number;
    tournament_id: number;
    tournament: Tournament;
    user_id: number;
    user: User;
    points: number;
    position: number;
}
