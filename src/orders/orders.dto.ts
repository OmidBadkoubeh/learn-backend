import { UserDto } from '../users/users.dto.js';

export class OrderDto {
  orderId!: string;
  user!: UserDto;
  item!: string;
  amount!: number;
  createdAt!: string;
}
