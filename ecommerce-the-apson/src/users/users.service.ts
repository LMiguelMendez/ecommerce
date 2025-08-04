import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { Users } from './entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  async getUsers(page: number, limit: number): Promise<Users[]> {
    try {
      const users = await this.usersRepository.find();

      if (!users || users.length === 0) {
        throw new NotFoundException('No users found');
      }

      const start = (page - 1) * limit;
      const end = start + limit;
      return users.slice(start, end);
    } catch {
      throw new InternalServerErrorException('Error fetching users');
    }
  }

  async getUserById(id: string): Promise<Users> {
    try {
      const user = await this.usersRepository.findOneBy([{ id }]);

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      return user;
    } catch {
      throw new InternalServerErrorException('Error fetching user');
    }
  }

  async deleteUser(id: string): Promise<Users> {
    try {
      const user = await this.usersRepository.findOneBy([{ id }]);

      if (!user) {
        throw new NotFoundException(`User with ID ${id} not found`);
      }

      await this.usersRepository.delete(id);
      return user;
    } catch {
      throw new InternalServerErrorException('Error deleting user');
    }
  }
}
