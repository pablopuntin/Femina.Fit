// src/turns/turns.entity.ts
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/entity/users.entity';

@Entity()
export class Turn {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  date: Date;

  @Column({ type: 'varchar', nullable: true }) // timeSlot no puede ser timestamp si es string
  timeSlot: string;

  @Column({ type: 'enum', enum: ['available', 'paid', 'fixed'], default: 'available' })
  status: 'available' | 'paid' | 'fixed';

  @Column({ type: 'numeric', default: 0 })
  price: number;

  @ManyToOne(() => User, user => user.turns, { nullable: true })
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column({ nullable: true })
  userId: string;
}
