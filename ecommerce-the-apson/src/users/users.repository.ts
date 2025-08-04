/* import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dtos/user.dto';

export interface Users {
  id: number;
  email: string;
  name: string;
  password: string;
  address: string;
  phone: string;
  country?: string | undefined;
  city?: string | undefined;
}

@Injectable()
export class UserRepository {
  users: Users[] = [
    {
      id: 1,
      email: 'ana.torres@example.com',
      name: 'Ana Torres',
      password: '$2a$10$EjemploHashSeguro123',
      address: 'Calle Principal 123',
      phone: '+1234567890',
      country: 'México',
      city: 'Ciudad de México',
    },
    {
      id: 2,
      email: 'carlos.li@example.com',
      name: 'Carlos Li',
      password: '$2a$10$OtroHashSeguro456',
      address: 'Avenida Central 456',
      phone: '+9876543210',
      country: 'España',
      city: 'Ciudad de México',
    },
    {
      id: 3,
      email: 'lucia.martin@example.com',
      name: 'Lucía Martín',
      password: '$2a$10$HashMasSeguro789',
      address: 'Plaza Mayor 789',
      phone: '+1122334455',
      country: 'Colombia',
      city: 'Medellin',
    },
    {
      id: 4,
      email: 'pruebaaaaaaa@example.com',
      name: 'pruebaaaaaaa Martín',
      password: '$2a$10$HashMasSeguro789',
      address: 'pruebaaaaaaa Mayor 789',
      phone: '+1122334455',
      country: 'Colombia',
      city: 'Medellin',
    },
    {
      id: 5,
      email: 'prueba.prueba@example.com',
      name: 'prueba prueba',
      password: '$2a$10$HashMasSeguro789',
      address: 'prueba prueba 789',
      phone: '+1122334455',
      country: 'Polombia',
      city: 'Bogolandia',
    },
  ];
  getUsers(): Users[] {
    return this.users;
  }
  findOneBy(id: number) {
    return this.users.find((user) => user.id === id);
  }

  createUser(userData: CreateUserDto) {
    if (!userData.id) {
      const id = this.users.length + 1; // Generate a new ID based on the current length of the array
      userData.id = id; // Assign the new ID to the userData object
      this.users.push(userData as Users); // Add the new user to the users array
      return userData; // Return the newly created user
    }
  }

  deleteUser(id: number) {
    const deleteUser = this.users.filter((user) => user.id !== id);

    this.users = deleteUser;
    return { message: `User with id ${id} deleted successfully` };
  }
}
 */
