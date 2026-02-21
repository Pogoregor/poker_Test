export declare class LevelTemplate {
    id: number;
    name: string;
    levels: Array<{
        level: number;
        sb: number;
        bb: number;
        ante: number;
        duration: number;
    }>;
    background_url: string;
    theme_settings: Record<string, any>;
    created_at: Date;
}
