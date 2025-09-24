// src/users/users.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Turn } from '../../turns/turns.entity';
import { Credential } from '../../credentials/credential.entity';
import { UserRole } from './user-role.enum'; // suponiendo que creaste este enum

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;
h
  @Column({ length: 100 })
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'enum', enum: UserRole, default: UserRole.GUEST })
  role: UserRole;

  @OneToMany(() => Turn, turn => turn.user)
  turns: Turn[];

  @OneToMany(() => Credential, cred => cred.user)
  credentials: Credential[];
}
