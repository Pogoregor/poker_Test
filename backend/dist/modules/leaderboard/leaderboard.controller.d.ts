import { LeaderboardService } from './leaderboard.service';
export declare class LeaderboardController {
    private readonly leaderboardService;
    constructor(leaderboardService: LeaderboardService);
    getLeaderboard(period?: 'all' | 'year' | 'month'): Promise<any[]>;
    getUserHistory(userId: number): Promise<any[]>;
    getTournamentResults(tournamentId: number): Promise<import("../../entities/leaderboard.entity").Leaderboard[]>;
    updateResult(id: number, body: {
        points?: number;
        position?: number;
    }): Promise<import("../../entities/leaderboard.entity").Leaderboard>;
    deleteResult(id: number): Promise<void>;
}
