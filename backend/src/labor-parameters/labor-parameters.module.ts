import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LaborParametersService } from './labor-parameters.service';
import { LaborParametersController } from './labor-parameters.controller';
import { LaborCostParameter } from './entities/labor-cost-parameter.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LaborCostParameter])],
  controllers: [LaborParametersController],
  providers: [LaborParametersService],
  exports: [LaborParametersService], // Exporta o serviço para ser usado em outros módulos, como o ProposalCalculatorService
})
export class LaborParametersModule {}
