import { Controller, Get, Post, Patch, Param, Body, Query } from '@nestjs/common';
import { LaborChargeProvisionsService } from './labor-charge-provisions.service';

@Controller('labor-charge-provisions')
export class LaborChargeProvisionsController {
  constructor(private readonly service: LaborChargeProvisionsService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('by-empresa-tipo-contrato')
  findByEmpresaTipoContrato(@Query('empresa') empresa: string, @Query('tipoContrato') tipoContrato: string) {
    return this.service.findByEmpresaTipoContrato(empresa, tipoContrato);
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
