import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { LeaderboardService } from './leaderboard.service';

@Controller('leaderboard')
export class LeaderboardController {
  constructor(private readonly leaderboardService: LeaderboardService) {}

  @Get()
  async getLeaderboard(@Query('period') period?: 'all' | 'year' | 'month') {
    return this.leaderboardService.getLeaderboard(period);
  }

  @Get('user/:userId')
  async getUserHistory(@Param('userId') userId: number) {
    return this.leaderboardService.getUserHistory(userId);
  }

  @Get('tournament/:tournamentId')
  async getTournamentResults(@Param('tournamentId') tournamentId: number) {
    return this.leaderboardService.getTournamentResults(tournamentId);
  }

  @Put(':id')
  async updateResult(
    @Param('id') id: number,
    @Body() body: { points?: number; position?: number }
  ) {
    return this.leaderboardService.updateResult(id, body);
  }

  @Delete(':id')
  async deleteResult(@Param('id') id: number) {
    return this.leaderboardService.deleteResult(id);
  }
}
