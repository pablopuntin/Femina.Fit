// src/users/users.repository.ts
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./entity/users.entity";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import {Credential} from '../credentials/credential.entity';


@Injectable()
export class UsersRepository {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        @InjectRepository(Credential)
  private readonly credentialRepository: Repository<Credential>,
    ) {}

    //Logica de acceso a datos de usuarios
    //Por ejemplo, métodos para interactuar con la base de datos(todos los metodos son Async)

    //get all turns, trae todos los turnos de un usuario logueado (rol:admin)
   async getAllTurns() {
        return await this.userRepository.find({
            
        });

    }

    //rol user, trae los turnos de un usuario especifico
async getMyTurns(userId: string) {
        return this.userRepository.findOne({
            where: { id: userId },
        });
}

//rol guest, trae los turnos disponibles
async getAvailableTurns() {
        return this.userRepository.find({
            
        });
    }

async login(loginDto: LoginDto) {
    //usamos email y password desde loginDto
     const { email, password } = loginDto;
    //logica para chequear si el usuario existe en la base de datos
    //y si la contraseña es correcta 
    const cred = await this.credentialRepository.findOne({
    where: { email },
    relations: ['user'], // para traer el usuario asociado
  });

  if (!cred || cred.password !== password) {
    throw new Error('Credenciales inválidas');
  }

  return cred.user;
}


async register(registerDto: RegisterDto) {
  const { name, email, password } = registerDto;

  // 1. Crear el usuario
  const newUser = this.userRepository.create({ name, email });
  const savedUser = await this.userRepository.save(newUser);

  // 2. Crear las credenciales asociadas
  const newCredential = this.credentialRepository.create({
    email,
    password,
    userId: savedUser.id,
  });
  await this.credentialRepository.save(newCredential);

  return savedUser;
}


async buyTurn(id: number) {
        //Logica para comprar un turno por ID
    }

    
}