"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TournamentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tournament_entity_1 = require("../../entities/tournament.entity");
const tournament_player_entity_1 = require("../../entities/tournament-player.entity");
const bust_event_entity_1 = require("../../entities/bust-event.entity");
const leaderboard_entity_1 = require("../../entities/leaderboard.entity");
const tournament_settings_entity_1 = require("../../entities/tournament-settings.entity");
const level_template_entity_1 = require("../../entities/level-template.entity");
let TournamentsService = class TournamentsService {
    constructor(tournamentsRepository, playersRepository, bustEventsRepository, leaderboardRepository, settingsRepository, templatesRepository) {
        this.tournamentsRepository = tournamentsRepository;
        this.playersRepository = playersRepository;
        this.bustEventsRepository = bustEventsRepository;
        this.leaderboardRepository = leaderboardRepository;
        this.settingsRepository = settingsRepository;
        this.templatesRepository = templatesRepository;
    }
    async findAll(status) {
        const query = this.tournamentsRepository.createQueryBuilder('t')
            .leftJoinAndSelect('t.creator', 'creator');
        if (status) {
            query.where('t.status = :status', { status });
        }
        return query.orderBy('t.start_time', 'ASC').getMany();
    }
    async findOne(id) {
        const tournament = await this.tournamentsRepository.findOne({
            where: { id },
            relations: ['creator', 'template'],
        });
        if (!tournament)
            throw new common_1.NotFoundException('Tournament not found');
        return tournament;
    }
    async create(data) {
        const tournament = this.tournamentsRepository.create({
            ...data,
            status: tournament_entity_1.TournamentStatus.UPCOMING,
        });
        return this.tournamentsRepository.save(tournament);
    }
    async update(id, data) {
        await this.tournamentsRepository.update(id, data);
        return this.findOne(id);
    }
    async register(tournamentId, userId) {
        const tournament = await this.findOne(tournamentId);
        if (tournament.status !== tournament_entity_1.TournamentStatus.UPCOMING) {
            throw new common_1.BadRequestException('Registration is closed');
        }
        if (tournament.max_players) {
            const count = await this.playersRepository.count({
                where: { tournament_id: tournamentId, status: tournament_player_entity_1.PlayerStatus.REGISTERED }
            });
            if (count >= tournament.max_players) {
                throw new common_1.BadRequestException('Tournament is full');
            }
        }
        const existing = await this.playersRepository.findOne({
            where: { tournament_id: tournamentId, user_id: userId }
        });
        if (existing && existing.status === tournament_player_entity_1.PlayerStatus.REGISTERED) {
            throw new common_1.BadRequestException('Already registered');
        }
        const player = this.playersRepository.create({
            tournament_id: tournamentId,
            user_id: userId,
            status: tournament_player_entity_1.PlayerStatus.REGISTERED,
        });
        return this.playersRepository.save(player);
    }
    async unregister(tournamentId, userId) {
        const tournament = await this.findOne(tournamentId);
        if (tournament.status !== tournament_entity_1.TournamentStatus.UPCOMING) {
            throw new common_1.BadRequestException('Cannot unregister');
        }
        await this.playersRepository.delete({
            tournament_id: tournamentId,
            user_id: userId,
        });
    }
    async getPlayers(tournamentId) {
        return this.playersRepository.find({
            where: { tournament_id: tournamentId },
            relations: ['user'],
            order: { registered_at: 'ASC' },
        });
    }
    async startTournament(tournamentId) {
        const tournament = await this.findOne(tournamentId);
        if (tournament.status !== tournament_entity_1.TournamentStatus.UPCOMING) {
            throw new common_1.BadRequestException('Tournament cannot be started');
        }
        await this.tournamentsRepository.update(tournamentId, {
            status: tournament_entity_1.TournamentStatus.ACTIVE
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
    async bustPlayer(tournamentId, playerId, position) {
        const player = await this.playersRepository.findOne({
            where: { id: playerId, tournament_id: tournamentId }
        });
        if (!player)
            throw new common_1.NotFoundException('Player not found');
        player.status = tournament_player_entity_1.PlayerStatus.BUSTED;
        if (position)
            player.final_position = position;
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
                where: { tournament_id: tournamentId, status: tournament_player_entity_1.PlayerStatus.REGISTERED }
            });
            await this.settingsRepository.save(settings);
        }
    }
    async addRebuy(tournamentId, playerId) {
        const player = await this.playersRepository.findOne({
            where: { id: playerId, tournament_id: tournamentId }
        });
        if (!player)
            throw new common_1.NotFoundException('Player not found');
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
    async addPlayer(tournamentId, userId) {
        const player = this.playersRepository.create({
            tournament_id: tournamentId,
            user_id: userId,
            status: tournament_player_entity_1.PlayerStatus.REGISTERED,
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
    async finishTournament(tournamentId, results) {
        for (const result of results) {
            await this.playersRepository.update(result.player_id, {
                final_position: result.position,
                status: tournament_player_entity_1.PlayerStatus.FINISHED,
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
            if (tournament.scoring_type === tournament_entity_1.ScoringType.BOUNTY && result.bounty_count) {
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
            status: tournament_entity_1.TournamentStatus.FINISHED
        });
    }
    async getSettings(tournamentId) {
        return this.settingsRepository.findOne({
            where: { tournament_id: tournamentId }
        });
    }
    async updateSettings(tournamentId, data) {
        let settings = await this.getSettings(tournamentId);
        if (!settings) {
            settings = this.settingsRepository.create({
                tournament_id: tournamentId,
                ...data,
            });
        }
        else {
            Object.assign(settings, data);
        }
        return this.settingsRepository.save(settings);
    }
    async getTemplates() {
        return this.templatesRepository.find();
    }
    async createTemplate(data) {
        const template = this.templatesRepository.create(data);
        return this.templatesRepository.save(template);
    }
};
exports.TournamentsService = TournamentsService;
exports.TournamentsService = TournamentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(tournament_entity_1.Tournament)),
    __param(1, (0, typeorm_1.InjectRepository)(tournament_player_entity_1.TournamentPlayer)),
    __param(2, (0, typeorm_1.InjectRepository)(bust_event_entity_1.BustEvent)),
    __param(3, (0, typeorm_1.InjectRepository)(leaderboard_entity_1.Leaderboard)),
    __param(4, (0, typeorm_1.InjectRepository)(tournament_settings_entity_1.TournamentSettings)),
    __param(5, (0, typeorm_1.InjectRepository)(level_template_entity_1.LevelTemplate)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TournamentsService);
//# sourceMappingURL=tournaments.service.js.map