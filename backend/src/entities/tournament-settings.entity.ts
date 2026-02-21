import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Tournament } from './tournament.entity';

@Entity('tournament_settings')
export class TournamentSettings {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  tournament_id: number;

  @ManyToOne(() => Tournament)
  @JoinColumn({ name: 'tournament_id' })
  tournament: Tournament;

  @Column({ default: 0 })
  current_level_index: number;

  @Column({ type: 'timestamp', nullable: true })
  level_start_time: Date;

  @Column({ default: false })
  is_paused: boolean;

  @Column({ default: 0 })
  total_players: number;

  @Column({ default: 0 })
  remaining_players: number;

  @Column({ default: 0 })
  rebuy_count: number;
}
