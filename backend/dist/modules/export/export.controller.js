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
var _a, _b, _c;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExportController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const express_1 = require("express");
const tournament_entity_1 = require("../../entities/tournament.entity");
const tournament_player_entity_1 = require("../../entities/tournament-player.entity");
const leaderboard_entity_1 = require("../../entities/leaderboard.entity");
let ExportController = class ExportController {
    constructor(tournamentsRepository, playersRepository, leaderboardRepository) {
        this.tournamentsRepository = tournamentsRepository;
        this.playersRepository = playersRepository;
        this.leaderboardRepository = leaderboardRepository;
    }
    async exportTournaments(format = 'csv', res) {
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
    async exportLeaderboard(period = 'all', format = 'csv', res) {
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
    async exportTournamentResults(format = 'csv', res) {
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
};
exports.ExportController = ExportController;
__decorate([
    (0, common_1.Get)('tournaments'),
    __param(0, (0, common_1.Query)('format')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_a = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _a : Object]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "exportTournaments", null);
__decorate([
    (0, common_1.Get)('leaderboard'),
    __param(0, (0, common_1.Query)('period')),
    __param(1, (0, common_1.Query)('format')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, typeof (_b = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _b : Object]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "exportLeaderboard", null);
__decorate([
    (0, common_1.Get)('tournament/:id'),
    __param(0, (0, common_1.Query)('format')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, typeof (_c = typeof express_1.Response !== "undefined" && express_1.Response) === "function" ? _c : Object]),
    __metadata("design:returntype", Promise)
], ExportController.prototype, "exportTournamentResults", null);
exports.ExportController = ExportController = __decorate([
    (0, common_1.Controller)('export'),
    __param(0, (0, typeorm_1.InjectRepository)(tournament_entity_1.Tournament)),
    __param(1, (0, typeorm_1.InjectRepository)(tournament_player_entity_1.TournamentPlayer)),
    __param(2, (0, typeorm_1.InjectRepository)(leaderboard_entity_1.Leaderboard)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ExportController);
//# sourceMappingURL=export.controller.js.map