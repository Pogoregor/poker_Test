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
exports.LeaderboardService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const leaderboard_entity_1 = require("../../entities/leaderboard.entity");
const tournament_player_entity_1 = require("../../entities/tournament-player.entity");
const user_entity_1 = require("../../entities/user.entity");
let LeaderboardService = class LeaderboardService {
    constructor(leaderboardRepository, playersRepository, usersRepository) {
        this.leaderboardRepository = leaderboardRepository;
        this.playersRepository = playersRepository;
        this.usersRepository = usersRepository;
    }
    async getLeaderboard(period) {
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
            query.andWhere('lb.id IN (SELECT id FROM leaderboard lb2 WHERE lb2.tournament_id IN (SELECT id FROM tournaments WHERE start_time >= :start))', { start: startOfYear });
        }
        else if (period === 'month') {
            const startOfMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
            query.andWhere('lb.id IN (SELECT id FROM leaderboard lb2 WHERE lb2.tournament_id IN (SELECT id FROM tournaments WHERE start_time >= :start))', { start: startOfMonth });
        }
        return query.getRawMany();
    }
    async getUserHistory(userId) {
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
    async getTournamentResults(tournamentId) {
        return this.leaderboardRepository.find({
            where: { tournament_id: tournamentId },
            relations: ['user'],
            order: { position: 'ASC' },
        });
    }
    async updateResult(id, data) {
        await this.leaderboardRepository.update(id, data);
        return this.leaderboardRepository.findOne({ where: { id } });
    }
    async deleteResult(id) {
        await this.leaderboardRepository.delete(id);
    }
};
exports.LeaderboardService = LeaderboardService;
exports.LeaderboardService = LeaderboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(leaderboard_entity_1.Leaderboard)),
    __param(1, (0, typeorm_1.InjectRepository)(tournament_player_entity_1.TournamentPlayer)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], LeaderboardService);
//# sourceMappingURL=leaderboard.service.js.map