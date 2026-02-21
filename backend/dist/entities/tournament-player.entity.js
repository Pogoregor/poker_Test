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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TournamentPlayer = exports.PlayerStatus = void 0;
const typeorm_1 = require("typeorm");
const tournament_entity_1 = require("./tournament.entity");
const user_entity_1 = require("./user.entity");
var PlayerStatus;
(function (PlayerStatus) {
    PlayerStatus["REGISTERED"] = "registered";
    PlayerStatus["BUSTED"] = "busted";
    PlayerStatus["FINISHED"] = "finished";
})(PlayerStatus || (exports.PlayerStatus = PlayerStatus = {}));
let TournamentPlayer = class TournamentPlayer {
};
exports.TournamentPlayer = TournamentPlayer;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], TournamentPlayer.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], TournamentPlayer.prototype, "tournament_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => tournament_entity_1.Tournament),
    (0, typeorm_1.JoinColumn)({ name: 'tournament_id' }),
    __metadata("design:type", tournament_entity_1.Tournament)
], TournamentPlayer.prototype, "tournament", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", Number)
], TournamentPlayer.prototype, "user_id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User),
    (0, typeorm_1.JoinColumn)({ name: 'user_id' }),
    __metadata("design:type", user_entity_1.User)
], TournamentPlayer.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], TournamentPlayer.prototype, "registered_at", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: PlayerStatus, default: PlayerStatus.REGISTERED }),
    __metadata("design:type", String)
], TournamentPlayer.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], TournamentPlayer.prototype, "final_position", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], TournamentPlayer.prototype, "bounty_count", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 0 }),
    __metadata("design:type", Number)
], TournamentPlayer.prototype, "rebuys", void 0);
exports.TournamentPlayer = TournamentPlayer = __decorate([
    (0, typeorm_1.Entity)('tournament_players')
], TournamentPlayer);
//# sourceMappingURL=tournament-player.entity.js.map