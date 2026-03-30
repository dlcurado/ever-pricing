import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { LaborChargeProvisionService } from './labor-charge-provision.service';
import {
  CreateLaborChargeProvisionDto,
  UpdateLaborChargeProvisionDto,
} from './dto/create-labor-charge-provision.dto';

@Controller('labor-charge-provisions')
export class LaborChargeProvisionController {
  constructor(
    private readonly laborChargeProvisionService: LaborChargeProvisionService,
  ) {}

  @Post()
  async create(@Body() createDto: CreateLaborChargeProvisionDto) {
    return this.laborChargeProvisionService.create(createDto);
  }

  @Get()
  async findAll(
    @Query('onlyActive') onlyActive?: string,
    @Query('empresa') empresa?: string,
    @Query('tipoContrato') tipoContrato?: string,
  ) {
    if (onlyActive === 'true') {
      return this.laborChargeProvisionService.findAllAtivos();
    }

    if (empresa && tipoContrato) {
      return this.laborChargeProvisionService.findByEmpresaAndTipoContrato(
        empresa,
        tipoContrato,
      );
    }

    return this.laborChargeProvisionService.findAll();
  }

  @Get('by-empresa-tipo-contrato')
  async findByEmpresaTipoContrato(
    @Query('empresa') empresa: string,
    @Query('tipoContrato') tipoContrato: string,
  ) {
    return this.laborChargeProvisionService.findByEmpresaAndTipoContrato(
      empresa,
      tipoContrato,
    );
  }

  @Get('by-nome-encargo/:nomeEncargo')
  async findByNomeEncargo(@Param('nomeEncargo') nomeEncargo: string) {
    return this.laborChargeProvisionService.findByNomeEncargo(nomeEncargo);
  }

  // TODO: Não sei se precisaremos realmente deste endpoint, pois não faz sentido para o projeto.
  @Get('total-percentual')
  async getTotalPercentual(
    @Query('empresa') empresa: string,
    @Query('tipoContrato') tipoContrato: string,
  ) {
    const total =
      await this.laborChargeProvisionService.getTotalPercentualByEmpresaTipoContrato(
        empresa,
        tipoContrato,
      );
    return { empresa, tipoContrato, totalPercentual: total };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.laborChargeProvisionService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateLaborChargeProvisionDto,
  ) {
    return this.laborChargeProvisionService.update(id, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.laborChargeProvisionService.remove(id);
    return { message: 'Encargo removido com sucesso' };
  }

  @Patch(':id/soft-delete')
  async softDelete(@Param('id') id: string) {
    return this.laborChargeProvisionService.softDelete(id);
  }
}
