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
exports.TournamentGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
let TournamentGateway = class TournamentGateway {
    constructor() {
        this.tournamentRooms = new Map();
    }
    handleConnection(client) {
        console.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        console.log(`Client disconnected: ${client.id}`);
    }
    handleJoinTournament(client, data) {
        const { tournament_id } = data;
        client.join(`tournament:${tournament_id}`);
        if (!this.tournamentRooms.has(tournament_id)) {
            this.tournamentRooms.set(tournament_id, new Set());
        }
        this.tournamentRooms.get(tournament_id).add(client.id);
        console.log(`Client ${client.id} joined tournament ${tournament_id}`);
    }
    handleLeaveTournament(client, data) {
        const { tournament_id } = data;
        client.leave(`tournament:${tournament_id}`);
        if (this.tournamentRooms.has(tournament_id)) {
            this.tournamentRooms.get(tournament_id).delete(client.id);
        }
    }
    emitTournamentStarted(tournamentId, data) {
        this.server.to(`tournament:${tournamentId}`).emit('tournament_started', data);
    }
    emitPlayerBusted(tournamentId, data) {
        this.server.to(`tournament:${tournamentId}`).emit('player_busted', data);
    }
    emitPlayerCountCorrected(tournamentId, data) {
        this.server.to(`tournament:${tournamentId}`).emit('player_count_corrected', data);
    }
    emitTimeUpdate(tournamentId, data) {
        this.server.to(`tournament:${tournamentId}`).emit('time_update', data);
    }
    emitLevelChanged(tournamentId, data) {
        this.server.to(`tournament:${tournamentId}`).emit('level_changed', data);
    }
    emitRebuyAdded(tournamentId, data) {
        this.server.to(`tournament:${tournamentId}`).emit('rebuy_added', data);
    }
    handlePlay(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('control:play');
    }
    handlePause(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('control:pause');
    }
    handleNextLevel(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('control:next_level');
    }
    handleRestartLevel(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('control:restart_level');
    }
    handleBust(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('control:bust', {
            player_id: data.player_id,
        });
    }
    handleCorrectPlayers(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('player_count_corrected', {
            remaining_players: data.remaining_players,
        });
    }
    handleRebuy(client, data) {
        this.server.to(`tournament:${data.tournament_id}`).emit('control:rebuy', {
            player_id: data.player_id,
        });
    }
};
exports.TournamentGateway = TournamentGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], TournamentGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join:tournament'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleJoinTournament", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leave:tournament'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleLeaveTournament", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:play'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handlePlay", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:pause'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handlePause", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:next_level'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleNextLevel", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:restart_level'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleRestartLevel", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:bust'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleBust", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:correct_players'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleCorrectPlayers", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('control:rebuy'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", void 0)
], TournamentGateway.prototype, "handleRebuy", null);
exports.TournamentGateway = TournamentGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: {
            origin: ['http://localhost:3002', 'http://localhost:3003'],
            credentials: true,
        },
        namespace: '/tournament',
    })
], TournamentGateway);
//# sourceMappingURL=tournament.gateway.js.map