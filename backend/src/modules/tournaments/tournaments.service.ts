import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tournament, TournamentStatus, ScoringType } from '../../entities/tournament.entity';
import { TournamentPlayer, PlayerStatus } from '../../entities/tournament-player.entity';
import { BustEvent } from '../../entities/bust-event.entity';
import { Leaderboard } from '../../entities/leaderboard.entity';
import { TournamentSettings } from '../../entities/tournament-settings.entity';
import { LevelTemplate } from '../../entities/level-template.entity';

@Injectable()
export class TournamentsService {
  constructor(
    @InjectRepository(Tournament)
    private tournamentsRepository: Repository<Tournament>,
    @InjectRepository(TournamentPlayer)
    private playersRepository: Repository<TournamentPlayer>,
    @InjectRepository(BustEvent)
    private bustEventsRepository: Repository<BustEvent>,
    @InjectRepository(Leaderboard)
    private leaderboardRepository: Repository<Leaderboard>,
    @InjectRepository(TournamentSettings)
    private settingsRepository: Repository<TournamentSettings>,
    @InjectRepository(LevelTemplate)
    private templatesRepository: Repository<LevelTemplate>,
  ) {}

  async findAll(status?: TournamentStatus): Promise<Tournament[]> {
    const query = this.tournamentsRepository.createQueryBuilder('t')
      .leftJoinAndSelect('t.creator', 'creator');
    
    if (status) {
      query.where('t.status = :status', { status });
    }
    
    return query.orderBy('t.start_time', 'ASC').getMany();
  }

  async findOne(id: number): Promise<Tournament> {
    const tournament = await this.tournamentsRepository.findOne({ 
      where: { id },
      relations: ['creator', 'template'],
    });
    if (!tournament) throw new NotFoundException('Tournament not found');
    return tournament;
  }

  async create(data: {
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
  }): Promise<Tournament> {
    const tournament = this.tournamentsRepository.create({
      ...data,
      status: TournamentStatus.UPCOMING,
    });
    return this.tournamentsRepository.save(tournament);
  }

  async update(id: number, data: Partial<Tournament>): Promise<Tournament> {
    await this.tournamentsRepository.update(id, data);
    return this.findOne(id);
  }

  async register(tournamentId: number, userId: number): Promise<TournamentPlayer> {
    const tournament = await this.findOne(tournamentId);
    
    if (tournament.status !== TournamentStatus.UPCOMING) {
      throw new BadRequestException('Registration is closed');
    }
    
    if (tournament.max_players) {
      const count = await this.playersRepository.count({ 
        where: { tournament_id: tournamentId, status: PlayerStatus.REGISTERED } 
      });
      if (count >= tournament.max_players) {
        throw new BadRequestException('Tournament is full');
      }
    }
    
    const existing = await this.playersRepository.findOne({
      where: { tournament_id: tournamentId, user_id: userId }
    });
    
    if (existing && existing.status === PlayerStatus.REGISTERED) {
      throw new BadRequestException('Already registered');
    }
    
    const player = this.playersRepository.create({
      tournament_id: tournamentId,
      user_id: userId,
      status: PlayerStatus.REGISTERED,
    });
    
    return this.playersRepository.save(player);
  }

  async unregister(tournamentId: number, userId: number): Promise<void> {
    const tournament = await this.findOne(tournamentId);
    
    if (tournament.status !== TournamentStatus.UPCOMING) {
      throw new BadRequestException('Cannot unregister');
    }
    
    await this.playersRepository.delete({
      tournament_id: tournamentId,
      user_id: userId,
    });
  }

  async getPlayers(tournamentId: number): Promise<TournamentPlayer[]> {
    return this.playersRepository.find({
      where: { tournament_id: tournamentId },
      relations: ['user'],
      order: { registered_at: 'ASC' },
    });
  }

  async startTournament(tournamentId: number): Promise<TournamentSettings> {
    const tournament = await this.findOne(tournamentId);
    
    if (tournament.status !== TournamentStatus.UPCOMING) {
      throw new BadRequestException('Tournament cannot be started');
    }
    
    await this.tournamentsRepository.update(tournamentId, { 
      status: TournamentStatus.ACTIVE 
    });
    
    const players = await this.getPlayers(tournamentId);
    const totalPlayers = players.length;
    
    const settings = this.settingsRepository.create({
      tournament_id: tournamentId,
      current_level_index: 0,
      level_start_time: new Date(),
      is_paused: false,
      total_players: totalPlayers,
      remaining_players: totalPlayers,
      rebuy_count: 0,
    });
    
    return this.settingsRepository.save(settings);
  }

  async bustPlayer(tournamentId: number, playerId: number, position?: number): Promise<void> {
    const player = await this.playersRepository.findOne({
      where: { id: playerId, tournament_id: tournamentId }
    });
    
    if (!player) throw new NotFoundException('Player not found');
    
    player.status = PlayerStatus.BUSTED;
    if (position) player.final_position = position;
    
    await this.playersRepository.save(player);
    
    const bustEvent = this.bustEventsRepository.create({
      tournament_id: tournamentId,
      player_id: playerId,
      position,
    });
    await this.bustEventsRepository.save(bustEvent);
    
    const settings = await this.settingsRepository.findOne({
      where: { tournament_id: tournamentId }
    });
    
    if (settings) {
      settings.remaining_players = await this.playersRepository.count({
        where: { tournament_id: tournamentId, status: PlayerStatus.REGISTERED }
      });
      await this.settingsRepository.save(settings);
    }
  }

  async addRebuy(tournamentId: number, playerId: number): Promise<void> {
    const player = await this.playersRepository.findOne({
      where: { id: playerId, tournament_id: tournamentId }
    });
    
    if (!player) throw new NotFoundException('Player not found');
    
    player.rebuys += 1;
    await this.playersRepository.save(player);
    
    const settings = await this.settingsRepository.findOne({
      where: { tournament_id: tournamentId }
    });
    
    if (settings) {
      settings.rebuy_count += 1;
      await this.settingsRepository.save(settings);
    }
  }

  async addPlayer(tournamentId: number, userId: number): Promise<TournamentPlayer> {
    const player = this.playersRepository.create({
      tournament_id: tournamentId,
      user_id: userId,
      status: PlayerStatus.REGISTERED,
    });
    
    const saved = await this.playersRepository.save(player);
    
    const settings = await this.settingsRepository.findOne({
      where: { tournament_id: tournamentId }
    });
    
    if (settings) {
      settings.total_players += 1;
      settings.remaining_players += 1;
      await this.settingsRepository.save(settings);
    }
    
    return saved;
  }

  async finishTournament(
    tournamentId: number, 
    results: Array<{ player_id: number; position: number; bounty_count?: number }>
  ): Promise<void> {
    for (const result of results) {
      await this.playersRepository.update(result.player_id, {
        final_position: result.position,
        status: PlayerStatus.FINISHED,
        bounty_count: result.bounty_count || 0,
      });
      
      const player = await this.playersRepository.findOne({
        where: { id: result.player_id }
      });
      
      const tournament = await this.findOne(tournamentId);
      let points = 0;
      
      if (tournament.scoring_settings?.places) {
        points += tournament.scoring_settings.places[result.position.toString()] || 0;
      }
      
      if (tournament.scoring_type === ScoringType.BOUNTY && result.bounty_count) {
        points += (tournament.scoring_settings?.bounty_points || 0) * result.bounty_count;
      }
      
      if (tournament.scoring_settings?.points_for_participation) {
        points += tournament.scoring_settings.points_for_participation;
      }
      
      const leaderboardEntry = this.leaderboardRepository.create({
        tournament_id: tournamentId,
        user_id: player.user_id,
        points,
        position: result.position,
      });
      await this.leaderboardRepository.save(leaderboardEntry);
    }
    
    await this.tournamentsRepository.update(tournamentId, {
      status: TournamentStatus.FINISHED
    });
  }

  async getSettings(tournamentId: number): Promise<TournamentSettings> {
    return this.settingsRepository.findOne({
      where: { tournament_id: tournamentId }
    });
  }

  async updateSettings(tournamentId: number, data: Partial<TournamentSettings>): Promise<TournamentSettings> {
    let settings = await this.getSettings(tournamentId);
    
    if (!settings) {
      settings = this.settingsRepository.create({
        tournament_id: tournamentId,
        ...data,
      });
    } else {
      Object.assign(settings, data);
    }
    
    return this.settingsRepository.save(settings);
  }

  async getTemplates(): Promise<LevelTemplate[]> {
    return this.templatesRepository.find();
  }

  async createTemplate(data: {
    name: string;
    levels: any[];
    background_url?: string;
    theme_settings?: any;
  }): Promise<LevelTemplate> {
    const template = this.templatesRepository.create(data);
    return this.templatesRepository.save(template);
  }
}
