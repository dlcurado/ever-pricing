import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { MonthlyLaborAllocationsService } from './monthly-labor-allocations.service';
import { CreateMonthlyLaborAllocationDto } from './dto/create-monthly-labor-allocation.dto';
import { UpdateMonthlyLaborAllocationDto } from './dto/update-monthly-labor-allocation.dto';

@Controller('monthly-labor-allocations')
export class MonthlyLaborAllocationsController {
  constructor(
    private readonly monthlyLaborAllocationsService: MonthlyLaborAllocationsService,
  ) {}

  @Post()
  create(@Body() createMonthlyLaborAllocationDto: CreateMonthlyLaborAllocationDto) {
    return this.monthlyLaborAllocationsService.create(createMonthlyLaborAllocationDto);
  }

  @Get()
  findAll() {
    return this.monthlyLaborAllocationsService.findAll();
  }

  @Get('proposal/:proposalId')
  findAllByProposal(@Param('proposalId') proposalId: string) {
    return this.monthlyLaborAllocationsService.findAllByProposal(proposalId);
  }

  @Get('proposal/:proposalId/month/:month')
  findByProposalAndMonth(
    @Param('proposalId') proposalId: string,
    @Param('month') month: number,
  ) {
    return this.monthlyLaborAllocationsService.findByProposalAndMonth(proposalId, month);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMonthlyLaborAllocationDto: UpdateMonthlyLaborAllocationDto,
  ) {
    return this.monthlyLaborAllocationsService.update(id, updateMonthlyLaborAllocationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.monthlyLaborAllocationsService.remove(id);
  }
}

