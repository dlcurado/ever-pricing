import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { MonthlyLaborAllocationsController } from './monthly-labor-allocations.controller';
import { MonthlyLaborAllocationsService } from './monthly-labor-allocations.service';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [MonthlyLaborAllocationsController],
  providers: [MonthlyLaborAllocationsService],
  exports: [MonthlyLaborAllocationsService],
})
export class MonthlyLaborAllocationsModule {}

