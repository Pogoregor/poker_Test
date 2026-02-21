import { Repository } from 'typeorm';
import { Leaderboard } from '../../entities/leaderboard.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { User } from '../../entities/user.entity';
export declare class LeaderboardService {
    private leaderboardRepository;
    private playersRepository;
    private usersRepository;
    constructor(leaderboardRepository: Repository<Leaderboard>, playersRepository: Repository<TournamentPlayer>, usersRepository: Repository<User>);
    getLeaderboard(period?: 'all' | 'year' | 'month'): Promise<any[]>;
    getUserHistory(userId: number): Promise<any[]>;
    getTournamentResults(tournamentId: number): Promise<Leaderboard[]>;
    updateResult(id: number, data: {
        points?: number;
        position?: number;
    }): Promise<Leaderboard>;
    deleteResult(id: number): Promise<void>;
}
