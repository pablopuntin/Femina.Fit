// src/users/users.services.ts
import { Injectable } from "@nestjs/common";
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { UsersRepository } from "./users.repository";
import { UsersController } from "./users.controller";

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  getAllTurns() {
    return this.usersRepository.getAllTurns();
  }

  getMyTurns() {
    // Suponiendo que en el futuro tengas userId en el request
    return this.usersRepository.getMyTurns("1"); // luego lo pasás dinámico
  }

  getAvailableTurns() {
    return this.usersRepository.getAvailableTurns();
  }

  login(loginDto: LoginDto) {
    return this.usersRepository.login(loginDto);
  }

  register(registerDto: RegisterDto) {
    return this.usersRepository.register(registerDto);
  }

  buyTurn(id: number) {
    return this.usersRepository.buyTurn(id);
  }
}
