// src/users/users.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './users.controller';
import { UsersService } from './users.services';
import { UsersRepository } from './users.repository';
import { User } from './entity/users.entity';
import { Credential } from '../credentials/credential.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Credential]), // 👈 Esto es CLAVE
  ],
  controllers: [UsersController],
  providers: [UsersService, UsersRepository],
})
export class UsersModule {}
