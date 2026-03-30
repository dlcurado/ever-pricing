import { Controller, Get, Post, Param, Body, Put, Delete } from '@nestjs/common';
import { ProposalsService } from './proposals.service';
import { CreateProposalDto } from './dto/create-proposal.dto';

@Controller('proposals')
export class ProposalsController {
  constructor(private readonly proposalsService: ProposalsService) {}

  @Post()
  create(@Body() body: CreateProposalDto) {
    return this.proposalsService.create(body);
  }

  @Get()
  findAll() {
    return this.proposalsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.proposalsService.findOne(id);
  }

  @Get('client/:clientId')
  findByClient(@Param('clientId') clientId: string) {
    return this.proposalsService.findByClient(clientId);
  }

  @Get(':id/calculate')
  calculate(@Param('id') id: string) {
    return this.proposalsService.calculate(id);
  }

  @Get(':id/calculate-full')
  calculateFull(@Param('id') id: string) {
    return this.proposalsService.calculateFull(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.proposalsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.proposalsService.remove(id);
  }
}

