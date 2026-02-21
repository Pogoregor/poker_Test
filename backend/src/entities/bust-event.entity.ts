import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Tournament } from './tournament.entity';
import { TournamentPlayer } from './tournament-player.entity';

@Entity('bust_events')
export class BustEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tournament_id: number;

  @ManyToOne(() => Tournament)
  @JoinColumn({ name: 'tournament_id' })
  tournament: Tournament;

  @Column()
  player_id: number;

  @ManyToOne(() => TournamentPlayer)
  @JoinColumn({ name: 'player_id' })
  player: TournamentPlayer;

  @Column({ nullable: true })
  position: number;

  @CreateDateColumn()
  timestamp: Date;
}
