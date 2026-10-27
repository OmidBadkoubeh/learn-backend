import { Injectable, NotFoundException } from '@nestjs/common';

import { UsersService } from '../users/users.service.js';
import { OrderDto } from './orders.dto.js';

@Injectable()
export class OrdersService {
  constructor(private readonly usersService: UsersService) {}

  createOrder(userId: string, item: string, amount: number): OrderDto {
    const user = this.usersService.findById(userId);
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} does not exist`);
    }

    return {
      orderId: 'ord-101',
      user,
      item,
      amount,
      createdAt: new Date().toISOString(),
    };
  }
}
