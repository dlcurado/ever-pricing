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
import { RegionalLaborBenefitService } from './regional-labor-benefit.service';
import {
  CreateRegionalLaborBenefitDto,
  UpdateRegionalLaborBenefitDto,
} from './dto/create-regional-labor-benefit.dto';

@Controller('regional-labor-benefits')
export class RegionalLaborBenefitController {
  constructor(
    private readonly regionalLaborBenefitService: RegionalLaborBenefitService,
  ) {}

  @Post()
  async create(@Body() createDto: CreateRegionalLaborBenefitDto) {
    return this.regionalLaborBenefitService.create(createDto);
  }

  @Get()
  async findAll(@Query('onlyActive') onlyActive?: string) {
    if (onlyActive === 'true') {
      return this.regionalLaborBenefitService.findAllAtivos();
    }
    return this.regionalLaborBenefitService.findAll();
  }

  @Get('regioes')
  async getRegioes() {
    const regioes = await this.regionalLaborBenefitService.getRegioes();
    return { regioes };
  }

  @Get('by-regiao/:regiao')
  async findByRegiao(@Param('regiao') regiao: string) {
    return this.regionalLaborBenefitService.findByRegiao(regiao);
  }

  @Get('beneficios-by-regiao/:regiao')
  async getBeneficiosByRegiao(@Param('regiao') regiao: string) {
    const beneficios =
      await this.regionalLaborBenefitService.getBeneficiosByRegiao(regiao);
    return { regiao, beneficios };
  }

  @Get('by-nome-beneficio/:nomeBeneficio')
  async findByNomeBeneficio(@Param('nomeBeneficio') nomeBeneficio: string) {
    return this.regionalLaborBenefitService.findByNomeBeneficio(nomeBeneficio);
  }

  @Get('by-regiao-beneficio')
  async findByRegiaoAndNomeBeneficio(
    @Query('regiao') regiao: string,
    @Query('nomeBeneficio') nomeBeneficio: string,
  ) {
    return this.regionalLaborBenefitService.findByRegiaoAndNomeBeneficio(
      regiao,
      nomeBeneficio,
    );
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.regionalLaborBenefitService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateRegionalLaborBenefitDto,
  ) {
    return this.regionalLaborBenefitService.update(id, updateDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.regionalLaborBenefitService.remove(id);
    return { message: 'Benefício removido com sucesso' };
  }

  @Patch(':id/soft-delete')
  async softDelete(@Param('id') id: string) {
    return this.regionalLaborBenefitService.softDelete(id);
  }
}
