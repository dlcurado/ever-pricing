import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common';
import { RegionalLaborBenefitsService } from './regional-labor-benefits.service';

@Controller('regional-labor-benefits')
export class RegionalLaborBenefitsController {
  constructor(private readonly service: RegionalLaborBenefitsService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('by-regiao/:regiao')
  findByRegiao(@Param('regiao') regiao: string) {
    return this.service.findByRegiao(regiao);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.service.update(id, body);
  }

  @Patch(':id/soft-delete')
  softDelete(@Param('id') id: string) {
    return this.service.softDelete(id);
  }
}
