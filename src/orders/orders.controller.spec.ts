import { Test, TestingModule } from '@nestjs/testing';

import { UsersService } from '../users/users.service.js';
import { OrdersController } from './orders.controller.js';
import { OrdersService } from './orders.service.js';

const mockUsersService = {
  findById: vi.fn().mockReturnValue({ id: '123', email: 'test@example.com' }),
};

describe('OrdersController', () => {
  let controller: OrdersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: UsersService, useValue: mockUsersService },
      ],
      controllers: [OrdersController],
    }).compile();

    controller = module.get<OrdersController>(OrdersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
