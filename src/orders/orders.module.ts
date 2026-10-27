import { Module } from '@nestjs/common';

import { UsersModule } from '../users/users.module.js';
import { OrdersService } from './orders.service.js';

@Module({
  providers: [OrdersService],
  imports: [UsersModule],
})
export class OrdersModule {}
