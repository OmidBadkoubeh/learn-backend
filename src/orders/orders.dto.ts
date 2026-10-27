import { UserDto } from '../users/users.dto.js';

export class OrderDto {
  orderId!: string;
  user!: UserDto;
  item!: string;
  amount!: number;
  createdAt!: string;
}

export class CreateOrderDto {
  userId!: string;
  item!: string;
  amount!: number;
}
