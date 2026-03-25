import { Test, TestingModule } from '@nestjs/testing';
import { CostItemsController } from './cost-items.controller';

describe('CostItemsController', () => {
  let controller: CostItemsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CostItemsController],
    }).compile();

    controller = module.get<CostItemsController>(CostItemsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
