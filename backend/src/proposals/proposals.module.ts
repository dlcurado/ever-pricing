import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProposalsService } from './proposals.service';
import { ProposalsController } from './proposals.controller';
import { Proposal } from './entities/proposal.entity';
import { ParametersModule } from '../parameters/parameters.module';
import { CostItemsModule } from '../cost-items/cost-items.module';
import { ProposalCalculatorService } from './proposal-calculator.service';
import { LaborParametersModule } from '../labor-parameters/labor-parameters.module';
import { MonthlyLaborAllocationsModule } from '../monthly-labor-allocations/monthly-labor-allocations.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Proposal]),
    ParametersModule,
    CostItemsModule,
    LaborParametersModule,
    MonthlyLaborAllocationsModule,
  ],
  controllers: [ProposalsController],
  providers: [ProposalsService, ProposalCalculatorService],
  exports: [ProposalsService, ProposalCalculatorService],
})
export class ProposalsModule {}
