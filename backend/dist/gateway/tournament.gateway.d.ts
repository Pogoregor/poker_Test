import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
export declare class TournamentGateway implements OnGatewayConnection, OnGatewayDisconnect {
    server: Server;
    private tournamentRooms;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinTournament(client: Socket, data: {
        tournament_id: number;
    }): void;
    handleLeaveTournament(client: Socket, data: {
        tournament_id: number;
    }): void;
    emitTournamentStarted(tournamentId: number, data: any): void;
    emitPlayerBusted(tournamentId: number, data: {
        player_id: number;
        remaining_players: number;
    }): void;
    emitPlayerCountCorrected(tournamentId: number, data: {
        remaining_players: number;
    }): void;
    emitTimeUpdate(tournamentId: number, data: {
        level_index: number;
        time_remaining: number;
        is_paused: boolean;
    }): void;
    emitLevelChanged(tournamentId: number, data: any): void;
    emitRebuyAdded(tournamentId: number, data: {
        rebuy_count: number;
        player_id?: number;
    }): void;
    handlePlay(client: Socket, data: {
        tournament_id: number;
    }): void;
    handlePause(client: Socket, data: {
        tournament_id: number;
    }): void;
    handleNextLevel(client: Socket, data: {
        tournament_id: number;
    }): void;
    handleRestartLevel(client: Socket, data: {
        tournament_id: number;
    }): void;
    handleBust(client: Socket, data: {
        tournament_id: number;
        player_id: number;
    }): void;
    handleCorrectPlayers(client: Socket, data: {
        tournament_id: number;
        remaining_players: number;
    }): void;
    handleRebuy(client: Socket, data: {
        tournament_id: number;
        player_id: number;
    }): void;
}
