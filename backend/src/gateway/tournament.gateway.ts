import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: ['http://localhost:3002', 'http://localhost:3003'],
    credentials: true,
  },
  namespace: '/tournament',
})
export class TournamentGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  private tournamentRooms: Map<number, Set<string>> = new Map();

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join:tournament')
  handleJoinTournament(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number },
  ) {
    const { tournament_id } = data;
    client.join(`tournament:${tournament_id}`);
    
    if (!this.tournamentRooms.has(tournament_id)) {
      this.tournamentRooms.set(tournament_id, new Set());
    }
    this.tournamentRooms.get(tournament_id).add(client.id);
    
    console.log(`Client ${client.id} joined tournament ${tournament_id}`);
  }

  @SubscribeMessage('leave:tournament')
  handleLeaveTournament(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number },
  ) {
    const { tournament_id } = data;
    client.leave(`tournament:${tournament_id}`);
    
    if (this.tournamentRooms.has(tournament_id)) {
      this.tournamentRooms.get(tournament_id).delete(client.id);
    }
  }

  emitTournamentStarted(tournamentId: number, data: any) {
    this.server.to(`tournament:${tournamentId}`).emit('tournament_started', data);
  }

  emitPlayerBusted(tournamentId: number, data: { player_id: number; remaining_players: number }) {
    this.server.to(`tournament:${tournamentId}`).emit('player_busted', data);
  }

  emitPlayerCountCorrected(tournamentId: number, data: { remaining_players: number }) {
    this.server.to(`tournament:${tournamentId}`).emit('player_count_corrected', data);
  }

  emitTimeUpdate(tournamentId: number, data: { 
    level_index: number; 
    time_remaining: number; 
    is_paused: boolean 
  }) {
    this.server.to(`tournament:${tournamentId}`).emit('time_update', data);
  }

  emitLevelChanged(tournamentId: number, data: any) {
    this.server.to(`tournament:${tournamentId}`).emit('level_changed', data);
  }

  emitRebuyAdded(tournamentId: number, data: { rebuy_count: number; player_id?: number }) {
    this.server.to(`tournament:${tournamentId}`).emit('rebuy_added', data);
  }

  @SubscribeMessage('control:play')
  handlePlay(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('control:play');
  }

  @SubscribeMessage('control:pause')
  handlePause(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('control:pause');
  }

  @SubscribeMessage('control:next_level')
  handleNextLevel(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('control:next_level');
  }

  @SubscribeMessage('control:restart_level')
  handleRestartLevel(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('control:restart_level');
  }

  @SubscribeMessage('control:bust')
  handleBust(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number; player_id: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('control:bust', {
      player_id: data.player_id,
    });
  }

  @SubscribeMessage('control:correct_players')
  handleCorrectPlayers(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number; remaining_players: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('player_count_corrected', {
      remaining_players: data.remaining_players,
    });
  }

  @SubscribeMessage('control:rebuy')
  handleRebuy(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { tournament_id: number; player_id: number },
  ) {
    this.server.to(`tournament:${data.tournament_id}`).emit('control:rebuy', {
      player_id: data.player_id,
    });
  }
}
