import { 
  Controller, Get, Post, Put, Delete, 
  Body, Param, Query, UseGuards 
} from '@nestjs/common';
import { TournamentsService } from './tournaments.service';
import { TournamentStatus, ScoringType } from '../../entities/tournament.entity';

@Controller('tournaments')
export class TournamentsController {
  constructor(private readonly tournamentsService: TournamentsService) {}

  @Get()
  async findAll(@Query('status') status?: TournamentStatus) {
    return this.tournamentsService.findAll(status);
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return this.tournamentsService.findOne(id);
  }

  @Post()
  async create(@Body() body: {
    title: string;
    description?: string;
    start_time: string;
    max_players?: number;
    scoring_type: ScoringType;
    scoring_settings?: any;
    rebuy_cost?: number;
    starting_stack?: number;
    template_id?: number;
    created_by: number;
  }) {
    return this.tournamentsService.create({
      ...body,
      start_time: new Date(body.start_time),
    });
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() body: any) {
    return this.tournamentsService.update(id, body);
  }

  @Post(':id/register')
  async register(@Param('id') id: number, @Body() body: { user_id: number }) {
    return this.tournamentsService.register(id, body.user_id);
  }

  @Delete(':id/register')
  async unregister(@Param('id') id: number, @Body() body: { user_id: number }) {
    return this.tournamentsService.unregister(id, body.user_id);
  }

  @Get(':id/players')
  async getPlayers(@Param('id') id: number) {
    return this.tournamentsService.getPlayers(id);
  }

  @Post(':id/start')
  async start(@Param('id') id: number) {
    return this.tournamentsService.startTournament(id);
  }

  @Post(':id/bust')
  async bust(@Param('id') id: number, @Body() body: { player_id: number; position?: number }) {
    return this.tournamentsService.bustPlayer(id, body.player_id, body.position);
  }

  @Post(':id/rebuy')
  async rebuy(@Param('id') id: number, @Body() body: { player_id: number }) {
    return this.tournamentsService.addRebuy(id, body.player_id);
  }

  @Post(':id/add_player')
  async addPlayer(@Param('id') id: number, @Body() body: { user_id: number }) {
    return this.tournamentsService.addPlayer(id, body.user_id);
  }

  @Post(':id/finish')
  async finish(
    @Param('id') id: number, 
    @Body() body: { results: Array<{ player_id: number; position: number; bounty_count?: number }> }
  ) {
    return this.tournamentsService.finishTournament(id, body.results);
  }

  @Get(':id/settings')
  async getSettings(@Param('id') id: number) {
    return this.tournamentsService.getSettings(id);
  }

  @Put(':id/settings')
  async updateSettings(@Param('id') id: number, @Body() body: any) {
    return this.tournamentsService.updateSettings(id, body);
  }

  @Get('templates/all')
  async getTemplates() {
    return this.tournamentsService.getTemplates();
  }

  @Post('templates')
  async createTemplate(@Body() body: {
    name: string;
    levels: any[];
    background_url?: string;
    theme_settings?: any;
  }) {
    return this.tournamentsService.createTemplate(body);
  }
}
