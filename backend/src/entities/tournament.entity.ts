import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { LevelTemplate } from './level-template.entity';

export enum TournamentStatus {
  UPCOMING = 'upcoming',
  ACTIVE = 'active',
  FINISHED = 'finished',
  CANCELLED = 'cancelled',
}

export enum ScoringType {
  STANDARD = 'standard',
  BOUNTY = 'bounty',
  CUSTOM = 'custom',
}

@Entity('tournaments')
export class Tournament {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'timestamp' })
  start_time: Date;

  @Column({ nullable: true })
  max_players: number;

  @Column({ type: 'enum', enum: TournamentStatus, default: TournamentStatus.UPCOMING })
  status: TournamentStatus;

  @Column({ type: 'enum', enum: ScoringType, default: ScoringType.STANDARD })
  scoring_type: ScoringType;

  @Column({ type: 'jsonb', nullable: true })
  scoring_settings: {
    places?: Record<string, number>;
    bounty_points?: number;
    points_for_participation?: number;
  };

  @Column({ nullable: true })
  rebuy_cost: number;

  @Column({ default: 10000 })
  starting_stack: number;

  @Column({ nullable: true })
  template_id: number;

  @ManyToOne(() => LevelTemplate, { nullable: true })
  @JoinColumn({ name: 'template_id' })
  template: LevelTemplate;

  @Column()
  created_by: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'created_by' })
  creator: User;

  @CreateDateColumn()
  created_at: Date;
}
