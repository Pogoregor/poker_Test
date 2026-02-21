import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leaderboard } from '../../entities/leaderboard.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { User } from '../../entities/user.entity';

@Injectable()
export class LeaderboardService {
  constructor(
    @InjectRepository(Leaderboard)
    private leaderboardRepository: Repository<Leaderboard>,
    @InjectRepository(TournamentPlayer)
    private playersRepository: Repository<TournamentPlayer>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async getLeaderboard(period?: 'all' | 'year' | 'month'): Promise<any[]> {
    const query = this.leaderboardRepository.createQueryBuilder('lb')
      .innerJoinAndSelect('lb.user', 'user')
      .select('user.id', 'user_id')
      .addSelect('user.username', 'username')
      .addSelect('user.avatar_url', 'avatar_url')
      .addSelect('SUM(lb.points)', 'total_points')
      .addSelect('COUNT(lb.id)', 'tournaments_count')
      .addSelect('SUM(CASE WHEN lb.position = 1 THEN 1 ELSE 0 END)', 'wins')
      .addSelect('SUM(CASE WHEN lb.position <= 3 THEN 1 ELSE 0 END)', 'top3')
      .groupBy('user.id')
      .addGroupBy('user.username')
      .addGroupBy('user.avatar_url')
      .orderBy('total_points', 'DESC');
    
    if (period === 'year') {
      const startOfYear = new Date(new Date().getFullYear(), 0, 1);
      query.andWhere('lb.id IN (SELECT id FROM leaderboard lb2 WHERE lb2.tournament_id IN (SELECT id FROM tournaments WHERE start_time >= :start))', 
        { start: startOfYear });
    } else if (period === 'month') {
      const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      query.andWhere('lb.id IN (SELECT id FROM leaderboard lb2 WHERE lb2.tournament_id IN (SELECT id FROM tournaments WHERE start_time >= :start))', 
        { start: startOfMonth });
    }
    
    return query.getRawMany();
  }

  async getUserHistory(userId: number): Promise<any[]> {
    const players = await this.playersRepository.find({
      where: { user_id: userId },
      relations: ['tournament'],
      order: { registered_at: 'DESC' },
    });
    
    return players.map(p => ({
      tournament_id: p.tournament_id,
      tournament_title: p.tournament?.title,
      tournament_date: p.tournament?.start_time,
      position: p.final_position,
      points: 0,
      bounty_count: p.bounty_count,
    }));
  }

  async getTournamentResults(tournamentId: number): Promise<Leaderboard[]> {
    return this.leaderboardRepository.find({
      where: { tournament_id: tournamentId },
      relations: ['user'],
      order: { position: 'ASC' },
    });
  }

  async updateResult(id: number, data: { points?: number; position?: number }): Promise<Leaderboard> {
    await this.leaderboardRepository.update(id, data);
    return this.leaderboardRepository.findOne({ where: { id } });
  }

  async deleteResult(id: number): Promise<void> {
    await this.leaderboardRepository.delete(id);
  }
}
