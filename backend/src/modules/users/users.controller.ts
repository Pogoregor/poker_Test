import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post('auth')
  async auth(@Body() body: { telegram_id: string; username?: string }) {
    const user = await this.usersService.findOrCreate(body.telegram_id, body.username);
    return { 
      id: user.id, 
      telegram_id: user.telegram_id, 
      username: user.username, 
      avatar_url: user.avatar_url,
      role: user.role 
    };
  }

  @Get('profile/:telegramId')
  async getProfile(@Param('telegramId') telegramId: string) {
    const user = await this.usersService.findByTelegramId(telegramId);
    if (!user) {
      return null;
    }
    return {
      id: user.id,
      telegram_id: user.telegram_id,
      username: user.username,
      avatar_url: user.avatar_url,
      role: user.role,
    };
  }

  @Put('profile/:id')
  async updateProfile(
    @Param('id') id: number,
    @Body() body: { username?: string; avatar_url?: string }
  ) {
    return this.usersService.updateProfile(id, body);
  }
}
