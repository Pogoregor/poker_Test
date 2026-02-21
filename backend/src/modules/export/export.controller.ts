import { Controller, Get, Query, Res } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Response } from 'express';
import { Tournament } from '../../entities/tournament.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { Leaderboard } from '../../entities/leaderboard.entity';

@Controller('export')
export class ExportController {
  constructor(
    @InjectRepository(Tournament)
    private tournamentsRepository: Repository<Tournament>,
    @InjectRepository(TournamentPlayer)
    private playersRepository: Repository<TournamentPlayer>,
    @InjectRepository(Leaderboard)
    private leaderboardRepository: Repository<Leaderboard>,
  ) {}

  @Get('tournaments')
  async exportTournaments(
    @Query('format') format: 'csv' | 'json' = 'csv',
    @Res() res: Response,
  ) {
    const tournaments = await this.tournamentsRepository.find({
      order: { start_time: 'DESC' },
    });

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename=tournaments.json');
      return res.json(tournaments);
    }

    const headers = ['ID', 'Название', 'Дата', 'Статус', 'Тип', 'Макс.игроков'];
    const rows = tournaments.map(t => [
      t.id,
      t.title,
      t.start_time,
      t.status,
      t.scoring_type,
      t.max_players || '',
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=tournaments.csv');
    return res.send(csv);
  }

  @Get('leaderboard')
  async exportLeaderboard(
    @Query('period') period: 'all' | 'year' | 'month' = 'all',
    @Query('format') format: 'csv' | 'json' = 'csv',
    @Res() res: Response,
  ) {
    const query = this.leaderboardRepository.createQueryBuilder('lb')
      .innerJoin('lb.user', 'user')
      .select('user.id', 'user_id')
      .addSelect('user.username', 'username')
      .addSelect('SUM(lb.points)', 'total_points')
      .addSelect('COUNT(lb.id)', 'tournaments_count')
      .addSelect('SUM(CASE WHEN lb.position = 1 THEN 1 ELSE 0 END)', 'wins')
      .groupBy('user.id')
      .addGroupBy('user.username')
      .orderBy('total_points', 'DESC');

    const data = await query.getRawMany();

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename=leaderboard.json');
      return res.json(data);
    }

    const headers = ['Место', 'Игрок', 'Очки', 'Турниров', 'Побед'];
    const rows = data.map((d, i) => [
      i + 1,
      d.username,
      d.total_points,
      d.tournaments_count,
      d.wins,
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=leaderboard.csv');
    return res.send(csv);
  }

  @Get('tournament/:id')
  async exportTournamentResults(
    @Query('format') format: 'csv' | 'json' = 'csv',
    @Res() res: Response,
  ) {
    const leaderboard = await this.leaderboardRepository.find({
      relations: ['user'],
      where: { tournament_id: 1 },
      order: { position: 'ASC' },
    });

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', 'attachment; filename=results.json');
      return res.json(leaderboard);
    }

    const headers = ['Место', 'Игрок', 'Очки'];
    const rows = leaderboard.map(l => [
      l.position,
      l.user?.username || 'Unknown',
      l.points,
    ]);

    const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${v}"`).join(','))].join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=results.csv');
    return res.send(csv);
  }
}
