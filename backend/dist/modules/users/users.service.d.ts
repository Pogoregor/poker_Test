import { Repository } from 'typeorm';
import { User } from '../../entities/user.entity';
export declare class UsersService {
    private usersRepository;
    constructor(usersRepository: Repository<User>);
    findOrCreate(telegramId: string, username?: string): Promise<User>;
    findById(id: number): Promise<User>;
    findByTelegramId(telegramId: string): Promise<User>;
    updateProfile(id: number, data: {
        username?: string;
        avatar_url?: string;
    }): Promise<User>;
    getAdmins(): Promise<User[]>;
    setAdmin(telegramId: string): Promise<void>;
}
