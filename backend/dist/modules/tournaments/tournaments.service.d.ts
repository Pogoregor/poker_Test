import { Repository } from 'typeorm';
import { Tournament, TournamentStatus, ScoringType } from '../../entities/tournament.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { BustEvent } from '../../entities/bust-event.entity';
import { Leaderboard } from '../../entities/leaderboard.entity';
import { TournamentSettings } from '../../entities/tournament-settings.entity';
import { LevelTemplate } from '../../entities/level-template.entity';
export declare class TournamentsService {
    private tournamentsRepository;
    private playersRepository;
    private bustEventsRepository;
    private leaderboardRepository;
    private settingsRepository;
    private templatesRepository;
    constructor(tournamentsRepository: Repository<Tournament>, playersRepository: Repository<TournamentPlayer>, bustEventsRepository: Repository<BustEvent>, leaderboardRepository: Repository<Leaderboard>, settingsRepository: Repository<TournamentSettings>, templatesRepository: Repository<LevelTemplate>);
    findAll(status?: TournamentStatus): Promise<Tournament[]>;
    findOne(id: number): Promise<Tournament>;
    create(data: {
        title: string;
        description?: string;
        start_time: Date;
        max_players?: number;
        scoring_type: ScoringType;
        scoring_settings?: any;
        rebuy_cost?: number;
        starting_stack?: number;
        template_id?: number;
        created_by: number;
    }): Promise<Tournament>;
    update(id: number, data: Partial<Tournament>): Promise<Tournament>;
    register(tournamentId: number, userId: number): Promise<TournamentPlayer>;
    unregister(tournamentId: number, userId: number): Promise<void>;
    getPlayers(tournamentId: number): Promise<TournamentPlayer[]>;
    startTournament(tournamentId: number): Promise<TournamentSettings>;
    bustPlayer(tournamentId: number, playerId: number, position?: number): Promise<void>;
    addRebuy(tournamentId: number, playerId: number): Promise<void>;
    addPlayer(tournamentId: number, userId: number): Promise<TournamentPlayer>;
    finishTournament(tournamentId: number, results: Array<{
        player_id: number;
        position: number;
        bounty_count?: number;
    }>): Promise<void>;
    getSettings(tournamentId: number): Promise<TournamentSettings>;
    updateSettings(tournamentId: number, data: Partial<TournamentSettings>): Promise<TournamentSettings>;
    getTemplates(): Promise<LevelTemplate[]>;
    createTemplate(data: {
        name: string;
        levels: any[];
        background_url?: string;
        theme_settings?: any;
    }): Promise<LevelTemplate>;
}
