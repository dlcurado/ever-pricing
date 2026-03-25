import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { LaborParametersService } from './labor-parameters.service';
import { CreateLaborCostParameterDto } from './dto/create-labor-cost-parameter.dto';
import { UpdateLaborCostParameterDto } from './dto/update-labor-cost-parameter.dto';

@Controller('labor-parameters')
export class LaborParametersController {
  constructor(
    private readonly laborParametersService: LaborParametersService,
  ) {}

  @Post()
  create(@Body() createLaborCostParameterDto: CreateLaborCostParameterDto) {
    return this.laborParametersService.create(createLaborCostParameterDto);
  }

  @Get()
  findAll() {
    return this.laborParametersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.laborParametersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateLaborCostParameterDto: UpdateLaborCostParameterDto,
  ) {
    return this.laborParametersService.update(id, updateLaborCostParameterDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.laborParametersService.remove(id);
  }
}

