import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

export interface User {   // <-- EXPORT IT
  id: number;
  name: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  createUser(createUserDto: CreateUserDto): User {
    const user: User = {
      id: Date.now(),
      ...createUserDto,
    };
    this.users.push(user);
    return user;
  }

  getAllUsers(): User[] {
    return this.users;
  }
}