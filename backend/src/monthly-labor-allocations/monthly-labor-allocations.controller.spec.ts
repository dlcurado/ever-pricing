import { Test, TestingModule } from '@nestjs/testing';
import { MonthlyLaborAllocationsController } from './monthly-labor-allocations.controller';

describe('MonthlyLaborAllocationsController', () => {
  let controller: MonthlyLaborAllocationsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MonthlyLaborAllocationsController],
    }).compile();

    controller = module.get<MonthlyLaborAllocationsController>(
      MonthlyLaborAllocationsController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
