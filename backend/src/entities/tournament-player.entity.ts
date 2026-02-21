import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { Tournament } from './tournament.entity';
import { User } from './user.entity';

export enum PlayerStatus {
  REGISTERED = 'registered',
  BUSTED = 'busted',
  FINISHED = 'finished',
}

@Entity('tournament_players')
export class TournamentPlayer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  tournament_id: number;

  @ManyToOne(() => Tournament)
  @JoinColumn({ name: 'tournament_id' })
  tournament: Tournament;

  @Column()
  user_id: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @CreateDateColumn()
  registered_at: Date;

  @Column({ type: 'enum', enum: PlayerStatus, default: PlayerStatus.REGISTERED })
  status: PlayerStatus;

  @Column({ nullable: true })
  final_position: number;

  @Column({ default: 0 })
  bounty_count: number;

  @Column({ default: 0 })
  rebuys: number;
}
