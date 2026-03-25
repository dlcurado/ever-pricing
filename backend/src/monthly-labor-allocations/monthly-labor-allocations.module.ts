import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MonthlyLaborAllocationsService } from './monthly-labor-allocations.service';
import { MonthlyLaborAllocationsController } from './monthly-labor-allocations.controller';
import { MonthlyLaborAllocation } from './entities/monthly-labor-allocation.entity';

@Module({
  imports: [TypeOrmModule.forFeature([MonthlyLaborAllocation])],
  controllers: [MonthlyLaborAllocationsController],
  providers: [MonthlyLaborAllocationsService],
  exports: [MonthlyLaborAllocationsService], // Exporta o serviço para ser usado em outros módulos
})
export class MonthlyLaborAllocationsModule {}
