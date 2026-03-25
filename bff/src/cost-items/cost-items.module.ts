import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { CostItemsController } from './cost-items.controller';
import { CostItemsService } from './cost-items.service';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [CostItemsController],
  providers: [CostItemsService],
  exports: [CostItemsService],
})
export class CostItemsModule {}

