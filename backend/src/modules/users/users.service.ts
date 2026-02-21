import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserRole } from '../../entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findOrCreate(telegramId: string, username?: string): Promise<User> {
    let user = await this.usersRepository.findOne({ 
      where: { telegram_id: telegramId } 
    });
    
    if (!user) {
      user = this.usersRepository.create({
        telegram_id: telegramId,
        username: username || `User_${telegramId}`,
        role: UserRole.USER,
      });
      await this.usersRepository.save(user);
    }
    
    return user;
  }

  async findById(id: number): Promise<User> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async findByTelegramId(telegramId: string): Promise<User> {
    return this.usersRepository.findOne({ where: { telegram_id: telegramId } });
  }

  async updateProfile(id: number, data: { username?: string; avatar_url?: string }): Promise<User> {
    await this.usersRepository.update(id, data);
    return this.findById(id);
  }

  async getAdmins(): Promise<User[]> {
    return this.usersRepository.find({ where: { role: UserRole.ADMIN } });
  }

  async setAdmin(telegramId: string): Promise<void> {
    await this.usersRepository.update(
      { telegram_id: telegramId },
      { role: UserRole.ADMIN }
    );
  }
}
