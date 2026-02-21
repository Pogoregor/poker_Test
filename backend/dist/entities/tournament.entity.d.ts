import { User } from './user.entity';
import { LevelTemplate } from './level-template.entity';
export declare enum TournamentStatus {
    UPCOMING = "upcoming",
    ACTIVE = "active",
    FINISHED = "finished",
    CANCELLED = "cancelled"
}
export declare enum ScoringType {
    STANDARD = "standard",
    BOUNTY = "bounty",
    CUSTOM = "custom"
}
export declare class Tournament {
    id: number;
    title: string;
    description: string;
    start_time: Date;
    max_players: number;
    status: TournamentStatus;
    scoring_type: ScoringType;
    scoring_settings: {
        places?: Record<string, number>;
        bounty_points?: number;
        points_for_participation?: number;
    };
    rebuy_cost: number;
    starting_stack: number;
    template_id: number;
    template: LevelTemplate;
    created_by: number;
    creator: User;
    created_at: Date;
}
