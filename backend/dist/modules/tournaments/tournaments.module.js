"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TournamentsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const tournaments_service_1 = require("./tournaments.service");
const tournaments_controller_1 = require("./tournaments.controller");
const tournament_entity_1 = require("../../entities/tournament.entity");
const tournament_player_entity_1 = require("../../entities/tournament-player.entity");
const bust_event_entity_1 = require("../../entities/bust-event.entity");
const leaderboard_entity_1 = require("../../entities/leaderboard.entity");
const tournament_settings_entity_1 = require("../../entities/tournament-settings.entity");
const level_template_entity_1 = require("../../entities/level-template.entity");
const users_module_1 = require("../users/users.module");
const tournament_gateway_1 = require("../../gateway/tournament.gateway");
let TournamentsModule = class TournamentsModule {
};
exports.TournamentsModule = TournamentsModule;
exports.TournamentsModule = TournamentsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([
                tournament_entity_1.Tournament,
                tournament_player_entity_1.TournamentPlayer,
                bust_event_entity_1.BustEvent,
                leaderboard_entity_1.Leaderboard,
                tournament_settings_entity_1.TournamentSettings,
                level_template_entity_1.LevelTemplate
            ]),
            users_module_1.UsersModule,
        ],
        providers: [tournaments_service_1.TournamentsService, tournament_gateway_1.TournamentGateway],
        controllers: [tournaments_controller_1.TournamentsController],
        exports: [tournaments_service_1.TournamentsService],
    })
], TournamentsModule);
//# sourceMappingURL=tournaments.module.js.map