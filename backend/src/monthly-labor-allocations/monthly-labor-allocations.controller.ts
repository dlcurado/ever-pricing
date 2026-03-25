// src/monthly-labor-allocations/monthly-labor-allocations.controller.ts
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
  NotFoundException,
} from '@nestjs/common';
import { MonthlyLaborAllocationsService } from './monthly-labor-allocations.service';
import { CreateMonthlyLaborAllocationDto } from './dto/create-monthly-labor-allocation.dto';
import { UpdateMonthlyLaborAllocationDto } from './dto/update-monthly-labor-allocation.dto';
import { MonthlyLaborAllocation } from './entities/monthly-labor-allocation.entity';

@Controller('monthly-labor-allocations')
export class MonthlyLaborAllocationsController {
  constructor(
    private readonly monthlyLaborAllocationsService: MonthlyLaborAllocationsService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(
    @Body() createMonthlyLaborAllocationDto: CreateMonthlyLaborAllocationDto,
  ): Promise<MonthlyLaborAllocation> {
    return this.monthlyLaborAllocationsService.create(
      createMonthlyLaborAllocationDto,
    );
  }

  @Get()
  findAll(): Promise<MonthlyLaborAllocation[]> {
    return this.monthlyLaborAllocationsService.findAll();
  }

  @Get('proposal/:proposalId')
  findAllByProposal(
    @Param('proposalId') proposalId: string,
  ): Promise<MonthlyLaborAllocation[]> {
    return this.monthlyLaborAllocationsService.findAllByProposal(proposalId);
  }

  @Get('proposal/:proposalId/month/:month')
  async findByProposalAndMonth(
    @Param('proposalId') proposalId: string,
    @Param('month') month: number,
  ): Promise<MonthlyLaborAllocation | null> {
    const allocation =
      await this.monthlyLaborAllocationsService.findByProposalAndMonth(
        proposalId,
        month,
      );
    if (!allocation) {
      throw new NotFoundException(
        `Alocação mensal para proposta ${proposalId} e mês ${month} não encontrada.`,
      );
    }
    return allocation;
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMonthlyLaborAllocationDto: UpdateMonthlyLaborAllocationDto,
  ): Promise<MonthlyLaborAllocation> {
    return this.monthlyLaborAllocationsService.update(
      id,
      updateMonthlyLaborAllocationDto,
    );
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id') id: string): Promise<void> {
    return this.monthlyLaborAllocationsService.remove(id);
  }
}
