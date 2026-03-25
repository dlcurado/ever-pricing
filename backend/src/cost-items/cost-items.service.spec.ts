import { Test, TestingModule } from '@nestjs/testing';
import { CostItemsService } from './cost-items.service';

describe('CostItemsService', () => {
  let service: CostItemsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CostItemsService],
    }).compile();

    service = module.get<CostItemsService>(CostItemsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
