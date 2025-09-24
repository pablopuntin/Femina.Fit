import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { User } from './users/entity/users.entity';
import { Credential } from './credentials/credential.entity';
import { Turn } from './turns/turns.entity'; // 👈 Asegurate que el path esté bien

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Capachero',
      database: 'servicio_turnos', // 👈 se creará automáticamente
      entities: [User, Credential, Turn], // 👈 sumamos Turn
      synchronize: false, // solo para desarrollo
    }),
    UsersModule,
  ],
})
export class AppModule {}
