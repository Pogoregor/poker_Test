import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('level_templates')
export class LevelTemplate {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'jsonb' })
  levels: Array<{
    level: number;
    sb: number;
    bb: number;
    ante: number;
    duration: number;
  }>;

  @Column({ nullable: true })
  background_url: string;

  @Column({ type: 'jsonb', nullable: true })
  theme_settings: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;
}
