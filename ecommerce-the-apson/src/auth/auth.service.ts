import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto, LoginDto } from 'src/users/dtos/user.dto';
import { Users } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import * as bycrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
    private readonly jwtService: JwtService,
  ) {}
  async createUser(userData: CreateUserDto) {
    const userExist = await this.usersRepository.findOneBy({
      email: userData.email,
    });

    if (userExist) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bycrypt.hash(userData.password, 10);

    const newUser = await this.usersRepository.save({
      ...userData,
      password: hashedPassword,
    });

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWhithoutPassword } = newUser;
    return userWhithoutPassword;
  }

  async signIn(credentialsData: LoginDto) {
    const findUser: Users | null = await this.usersRepository.findOneBy({
      email: credentialsData.email,
    });

    if (!findUser) throw new BadRequestException('Bad credentials');

    const passwordMatch = await bycrypt.compare(
      credentialsData.password,
      findUser.password,
    );

    if (!passwordMatch) throw new BadRequestException('Bad credentials');

    const payload = {
      id: findUser.id,
      email: findUser.email,
      isAdmin: findUser.isAdmin,
    };

    const token = this.jwtService.sign(payload);

    return token;
  }
}
