import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CostItemsService } from './cost-items.service';
import { CreateCostItemDto } from './dto/create-cost-item.dto';

@Controller('cost-items')
export class CostItemsController {
  constructor(private readonly costItemsService: CostItemsService) {}

  @Post()
  create(@Body() dto: CreateCostItemDto) {
    return this.costItemsService.create(dto);
  }

  @Get('proposal/:proposalId')
  findAllByProposal(@Param('proposalId') proposalId: string) {
    return this.costItemsService.findAllByProposal(proposalId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.costItemsService.findOne(id);
  }

  @Get()
  findAll() {
    return this.costItemsService.findAll();
  }
}

