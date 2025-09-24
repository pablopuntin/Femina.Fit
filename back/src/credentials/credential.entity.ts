// src/credentials/credential.entity.ts

import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/entity/users.entity';

@Entity()
export class Credential {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column({ length: 255 })
  password: string;

  //relacion N:1 con User
  @ManyToOne(() => User, { eager: true }) // eager para traer el user directamente si querés
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;
}
