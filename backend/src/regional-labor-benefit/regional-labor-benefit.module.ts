import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RegionalLaborBenefit } from './entities/regional-labor-benefit.entity';
import { RegionalLaborBenefitService } from './regional-labor-benefit.service';
import { RegionalLaborBenefitController } from './regional-labor-benefit.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RegionalLaborBenefit])],
  controllers: [RegionalLaborBenefitController],
  providers: [RegionalLaborBenefitService],
  exports: [RegionalLaborBenefitService],
})
export class RegionalLaborBenefitModule {}
