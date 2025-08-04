import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateUserDto, LoginDto } from 'src/users/dtos/user.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  login() {
    return { message: 'Auth endpoint' };
  }

  @Post('signin')
  signIn(@Body() CredentialsData: LoginDto) {
    return this.authService.signIn(CredentialsData);
  }

  @Post('signup')
  createUser(@Body() userData: CreateUserDto) {
    return this.authService.createUser(userData);
  }
}
