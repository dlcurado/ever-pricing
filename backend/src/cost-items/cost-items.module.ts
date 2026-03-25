import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CostItemsController } from './cost-items.controller';
import { CostItemsService } from './cost-items.service';
import { CostItem } from './entities/cost-item.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CostItem])],
  controllers: [CostItemsController],
  providers: [CostItemsService],
  exports: [TypeOrmModule, CostItemsService],
})
export class CostItemsModule {}
