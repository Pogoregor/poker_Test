import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExportController } from './export.controller';
import { Tournament } from '../../entities/tournament.entity';
import { TournamentPlayer } from '../../entities/tournament-player.entity';
import { Leaderboard } from '../../entities/leaderboard.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tournament, TournamentPlayer, Leaderboard])],
  controllers: [ExportController],
})
export class ExportModule {}
