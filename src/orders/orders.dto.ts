import { IsNotEmpty, IsNumber, IsPositive, IsString } from 'class-validator';

import { UserDto } from '../users/users.dto.js';

export class OrderDto {
  orderId!: string;
  user!: UserDto;
  item!: string;
  amount!: number;
  createdAt!: string;
}

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;

  @IsString()
  @IsNotEmpty()
  item!: string;

  @IsNumber()
  @IsPositive()
  amount!: number;
}
