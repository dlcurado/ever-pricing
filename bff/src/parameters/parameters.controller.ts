import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ParametersService } from './parameters.service';
import { CreateParametersDto } from './dto/create-parameters.dto';

@Controller('parameters')
export class ParametersController {
  constructor(private readonly parametersService: ParametersService) {}

  @Post()
  create(@Body() dto: CreateParametersDto) {
    return this.parametersService.create(dto);
  }

  @Get('proposal/:proposalId/active')
  findActiveByProposal(@Param('proposalId') proposalId: string) {
    return this.parametersService.findActiveByProposal(proposalId);
  }

  @Get('proposal/:proposalId/all')
  findAllByProposal(@Param('proposalId') proposalId: string) {
    return this.parametersService.findAllByProposal(proposalId);
  }
}

