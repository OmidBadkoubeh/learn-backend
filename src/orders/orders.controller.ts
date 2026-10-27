import { Body, Controller, Post } from '@nestjs/common';

import { CreateOrderDto, OrderDto } from './orders.dto.js';
import { OrdersService } from './orders.service.js';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  createOrder(@Body() body: CreateOrderDto): OrderDto {
    return this.ordersService.createOrder(body.userId, body.item, body.amount);
  }
}
