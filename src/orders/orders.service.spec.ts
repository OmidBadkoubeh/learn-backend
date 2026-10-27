import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';

import { UsersService } from '../users/users.service.js';
import { OrdersService } from './orders.service.js';

const mockUsersService = {
  findById: vi.fn().mockReturnValue({ id: '123', email: 'test@example.com' }),
};

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        OrdersService,
        { provide: UsersService, useValue: mockUsersService }, // Override DI token!
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return an order when user exists', () => {
    const result = service.createOrder('123', 'Mechanical Keyboard', 150);

    expect(mockUsersService.findById).toHaveBeenCalledWith('123');
    expect(result).toMatchObject({
      orderId: 'ord-101',
      item: 'Mechanical Keyboard',
      amount: 150,
      user: { id: '123', email: 'test@example.com' },
    });
  });

  it('should throw NotFoundException when user does not exist', () => {
    mockUsersService.findById.mockReturnValueOnce(null);

    expect(() => service.createOrder('missing-id', 'Mouse', 50)).toThrow(
      NotFoundException,
    );
  });
});
