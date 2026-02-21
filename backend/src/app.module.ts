import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users/users.module';
import { TournamentsModule } from './modules/tournaments/tournaments.module';
import { LeaderboardModule } from './modules/leaderboard/leaderboard.module';
import { ExportModule } from './modules/export/export.module';
import { TournamentGateway } from './gateway/tournament.gateway';
import { User } from './entities/user.entity';
import { Tournament } from './entities/tournament.entity';
import { TournamentPlayer } from './entities/tournament-player.entity';
import { BustEvent } from './entities/bust-event.entity';
import { Leaderboard } from './entities/leaderboard.entity';
import { LevelTemplate } from './entities/level-template.entity';
import { TournamentSettings } from './entities/tournament-settings.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL || 'postgresql://poker_user:poker_password@localhost:5432/poker_db',
      entities: [User, Tournament, TournamentPlayer, BustEvent, Leaderboard, LevelTemplate, TournamentSettings],
      synchronize: true,
      logging: process.env.NODE_ENV === 'development',
    }),
    UsersModule,
    TournamentsModule,
    LeaderboardModule,
    ExportModule,
  ],
  providers: [TournamentGateway],
})
export class AppModule {}
