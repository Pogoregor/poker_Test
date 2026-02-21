import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    auth(body: {
        telegram_id: string;
        username?: string;
    }): Promise<{
        id: number;
        telegram_id: string;
        username: string;
        avatar_url: string;
        role: import("../../entities/user.entity").UserRole;
    }>;
    getProfile(telegramId: string): Promise<{
        id: number;
        telegram_id: string;
        username: string;
        avatar_url: string;
        role: import("../../entities/user.entity").UserRole;
    }>;
    updateProfile(id: number, body: {
        username?: string;
        avatar_url?: string;
    }): Promise<import("../../entities/user.entity").User>;
}
