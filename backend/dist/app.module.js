"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const users_module_1 = require("./modules/users/users.module");
const tournaments_module_1 = require("./modules/tournaments/tournaments.module");
const leaderboard_module_1 = require("./modules/leaderboard/leaderboard.module");
const export_module_1 = require("./modules/export/export.module");
const tournament_gateway_1 = require("./gateway/tournament.gateway");
const user_entity_1 = require("./entities/user.entity");
const tournament_entity_1 = require("./entities/tournament.entity");
const tournament_player_entity_1 = require("./entities/tournament-player.entity");
const bust_event_entity_1 = require("./entities/bust-event.entity");
const leaderboard_entity_1 = require("./entities/leaderboard.entity");
const level_template_entity_1 = require("./entities/level-template.entity");
const tournament_settings_entity_1 = require("./entities/tournament-settings.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                url: process.env.DATABASE_URL || 'postgresql://poker_user:poker_password@localhost:5432/poker_db',
                entities: [user_entity_1.User, tournament_entity_1.Tournament, tournament_player_entity_1.TournamentPlayer, bust_event_entity_1.BustEvent, leaderboard_entity_1.Leaderboard, level_template_entity_1.LevelTemplate, tournament_settings_entity_1.TournamentSettings],
                synchronize: true,
                logging: process.env.NODE_ENV === 'development',
            }),
            users_module_1.UsersModule,
            tournaments_module_1.TournamentsModule,
            leaderboard_module_1.LeaderboardModule,
            export_module_1.ExportModule,
        ],
        providers: [tournament_gateway_1.TournamentGateway],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map