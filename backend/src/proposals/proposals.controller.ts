import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ProposalsService } from './proposals.service';
import { CreateProposalDto } from './dto/create-proposal.dto';
import { ProposalCalculatorService } from './proposal-calculator.service'; // Importe o serviço de cálculo

@Controller('proposals')
export class ProposalsController {
  constructor(
    private readonly proposalsService: ProposalsService,
    private readonly proposalCalculatorService: ProposalCalculatorService, // Injete o serviço
  ) {}

  @Post()
  create(@Body() dto: CreateProposalDto) {
    return this.proposalsService.create(dto);
  }

  @Get()
  findAll() {
    return this.proposalsService.findAll();
  }

  @Get('client/:clientId')
  findByClient(@Param('clientId') clientId: string) {
    return this.proposalsService.findByClient(clientId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.proposalsService.findOne(id);
  }

  @Get(':id/calculate') // Novo endpoint para cálculo
  calculate(@Param('id') id: string) {
    return this.proposalCalculatorService.calculateProposalValue(id);
  }
}
