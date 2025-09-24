// src/users/users.controller.ts

import { 
  Controller, Get, 
  Post, 
  Body, 
  Param 
} from '@nestjs/common';
import { UsersService } from './users.services';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('turns')
  getAllTurns() {
    return this.usersService.getAllTurns();
  }

  @Get('turns/my')
  getMyTurns() {
    return this.usersService.getMyTurns();
  }

  @Get('turns/available')
  getAvailableTurns() {
    return this.usersService.getAvailableTurns();
  }

  @Post('auth/login')
  login(@Body() loginDto: LoginDto) {
    return this.usersService.login(loginDto);
  }

  @Post('auth/register')
  register(@Body() registerDto: RegisterDto) {
    return this.usersService.register(registerDto);
  }

  @Post('turns/buy/:id')
  buyTurn(@Param('id') id: number) {
    return this.usersService.buyTurn(id);
  }
}
