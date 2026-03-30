import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LaborChargeProvision } from './entities/labor-charge-provision.entity';
import { LaborChargeProvisionService } from './labor-charge-provision.service';
import { LaborChargeProvisionController } from './labor-charge-provision.controller';

@Module({
  imports: [TypeOrmModule.forFeature([LaborChargeProvision])],
  controllers: [LaborChargeProvisionController],
  providers: [LaborChargeProvisionService],
  exports: [LaborChargeProvisionService],
})
export class LaborChargeProvisionModule {}
