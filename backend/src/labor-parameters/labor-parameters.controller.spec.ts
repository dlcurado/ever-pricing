import { Test, TestingModule } from '@nestjs/testing';
import { LaborParametersController } from './labor-parameters.controller';

describe('LaborParametersController', () => {
  let controller: LaborParametersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LaborParametersController],
    }).compile();

    controller = module.get<LaborParametersController>(
      LaborParametersController,
    );
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
