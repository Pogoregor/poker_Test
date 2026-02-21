import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TournamentsService } from './tournaments.service';
import { TournamentsController } from './tournaments.controller';
import { Tournament } from '../../entities/tournament.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { BustEvent } from '../../entities/bust-event.entity';
import { Leaderboard } from '../../entities/leaderboard.entity';
import { TournamentSettings } from '../../entities/tournament-settings.entity';
import { LevelTemplate } from '../../entities/level-template.entity';
import { UsersModule } from '../users/users.module';
import { TournamentGateway } from '../../gateway/tournament.gateway';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Tournament, 
      TournamentPlayer, 
      BustEvent, 
      Leaderboard, 
      TournamentSettings,
      LevelTemplate
    ]),
    UsersModule,
  ],
  providers: [TournamentsService, TournamentGateway],
  controllers: [TournamentsController],
  exports: [TournamentsService],
})
export class TournamentsModule {}
