import { Test, TestingModule } from '@nestjs/testing';
import { LaborParametersService } from './labor-parameters.service';

describe('LaborParametersService', () => {
  let service: LaborParametersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LaborParametersService],
    }).compile();

    service = module.get<LaborParametersService>(LaborParametersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
