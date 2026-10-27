import { Module } from '@nestjs/common';

import { UsersModule } from '../users/users.module.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

@Module({
  providers: [OrdersService],
  imports: [UsersModule],
  controllers: [OrdersController],
})
export class OrdersModule {}
