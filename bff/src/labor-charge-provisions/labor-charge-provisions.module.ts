import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { LaborChargeProvisionsController } from './labor-charge-provisions.controller';
import { LaborChargeProvisionsService } from './labor-charge-provisions.service';

@Module({
  imports: [HttpModule],
  controllers: [LaborChargeProvisionsController],
  providers: [LaborChargeProvisionsService],
  exports: [LaborChargeProvisionsService],
})
export class LaborChargeProvisionsModule {}
