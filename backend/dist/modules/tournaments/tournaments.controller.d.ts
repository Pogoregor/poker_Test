import { TournamentsService } from './tournaments.service';
import { TournamentStatus, ScoringType } from '../../entities/tournament.entity';
export declare class TournamentsController {
    private readonly tournamentsService;
    constructor(tournamentsService: TournamentsService);
    findAll(status?: TournamentStatus): Promise<import("../../entities/tournament.entity").Tournament[]>;
    findOne(id: number): Promise<import("../../entities/tournament.entity").Tournament>;
    create(body: {
        title: string;
        description?: string;
        start_time: string;
        max_players?: number;
        scoring_type: ScoringType;
        scoring_settings?: any;
        rebuy_cost?: number;
        starting_stack?: number;
        template_id?: number;
        created_by: number;
    }): Promise<import("../../entities/tournament.entity").Tournament>;
    update(id: number, body: any): Promise<import("../../entities/tournament.entity").Tournament>;
    register(id: number, body: {
        user_id: number;
    }): Promise<import("../../entities/tournament-player.entity").TournamentPlayer>;
    unregister(id: number, body: {
        user_id: number;
    }): Promise<void>;
    getPlayers(id: number): Promise<import("../../entities/tournament-player.entity").TournamentPlayer[]>;
    start(id: number): Promise<import("../../entities/tournament-settings.entity").TournamentSettings>;
    bust(id: number, body: {
        player_id: number;
        position?: number;
    }): Promise<void>;
    rebuy(id: number, body: {
        player_id: number;
    }): Promise<void>;
    addPlayer(id: number, body: {
        user_id: number;
    }): Promise<import("../../entities/tournament-player.entity").TournamentPlayer>;
    finish(id: number, body: {
        results: Array<{
            player_id: number;
            position: number;
            bounty_count?: number;
        }>;
    }): Promise<void>;
    getSettings(id: number): Promise<import("../../entities/tournament-settings.entity").TournamentSettings>;
    updateSettings(id: number, body: any): Promise<import("../../entities/tournament-settings.entity").TournamentSettings>;
    getTemplates(): Promise<import("../../entities/level-template.entity").LevelTemplate[]>;
    createTemplate(body: {
        name: string;
        levels: any[];
        background_url?: string;
        theme_settings?: any;
    }): Promise<import("../../entities/level-template.entity").LevelTemplate>;
}
