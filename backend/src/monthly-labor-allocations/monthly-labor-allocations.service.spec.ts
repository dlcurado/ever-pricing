import { Test, TestingModule } from '@nestjs/testing';
import { MonthlyLaborAllocationsService } from './monthly-labor-allocations.service';

describe('MonthlyLaborAllocationsService', () => {
  let service: MonthlyLaborAllocationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MonthlyLaborAllocationsService],
    }).compile();

    service = module.get<MonthlyLaborAllocationsService>(
      MonthlyLaborAllocationsService,
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
