import { Repository } from 'typeorm';
import { Response } from 'express';
import { Tournament } from '../../entities/tournament.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { Leaderboard } from '../../entities/leaderboard.entity';
export declare class ExportController {
    private tournamentsRepository;
    private playersRepository;
    private leaderboardRepository;
    constructor(tournamentsRepository: Repository<Tournament>, playersRepository: Repository<TournamentPlayer>, leaderboardRepository: Repository<Leaderboard>);
    exportTournaments(format: 'csv' | 'json', res: Response): Promise<any>;
    exportLeaderboard(period: 'all' | 'year' | 'month', format: 'csv' | 'json', res: Response): Promise<any>;
    exportTournamentResults(format: 'csv' | 'json', res: Response): Promise<any>;
}
