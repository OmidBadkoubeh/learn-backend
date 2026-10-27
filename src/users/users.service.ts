import { Injectable } from '@nestjs/common';

import { UserDto } from './users.dto.js';

@Injectable()
export class UsersService {
  private readonly users: UserDto[] = [
    { id: 'u-1', name: 'Alex', email: 'alex@example.com' },
    { id: 'u-2', name: 'Sarah', email: 'sarah@example.com' },
  ];

  findById(id: string): UserDto | null {
    return this.users.find((user) => user.id === id) ?? null;
  }
}
