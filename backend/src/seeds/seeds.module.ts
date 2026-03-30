import { Module } from '@nestjs/common';
import { SeedsController } from './seeds.controller';
import { LaborSeedService } from './labor-seed.service';
import { LaborChargeProvisionModule } from '../labor-charge-provision/labor-charge-provision.module';
import { RegionalLaborBenefitModule } from '../regional-labor-benefit/regional-labor-benefit.module';

@Module({
  imports: [LaborChargeProvisionModule, RegionalLaborBenefitModule],
  controllers: [SeedsController],
  providers: [LaborSeedService],
})
export class SeedsModule {}
