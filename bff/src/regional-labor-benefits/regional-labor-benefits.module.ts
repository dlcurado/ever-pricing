import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { RegionalLaborBenefitsController } from './regional-labor-benefits.controller';
import { RegionalLaborBenefitsService } from './regional-labor-benefits.service';

@Module({
  imports: [HttpModule],
  controllers: [RegionalLaborBenefitsController],
  providers: [RegionalLaborBenefitsService],
  exports: [RegionalLaborBenefitsService],
})
export class RegionalLaborBenefitsModule {}
