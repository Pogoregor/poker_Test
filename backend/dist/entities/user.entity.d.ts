import { TournamentPlayer } from './tournament-player.entity';
export declare enum UserRole {
    USER = "user",
    ADMIN = "admin"
}
export declare class User {
    id: number;
    telegram_id: string;
    username: string;
    avatar_url: string;
    role: UserRole;
    created_at: Date;
    tournamentPlayers: TournamentPlayer[];
}
