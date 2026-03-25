import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LaborCostParameter } from './entities/labor-cost-parameter.entity';
import { CreateLaborCostParameterDto } from './dto/create-labor-cost-parameter.dto';
import { UpdateLaborCostParameterDto } from './dto/update-labor-cost-parameter.dto';

@Injectable()
export class LaborParametersService {
  constructor(
    @InjectRepository(LaborCostParameter)
    private laborCostParameterRepository: Repository<LaborCostParameter>,
  ) {}

  async create(
    createLaborCostParameterDto: CreateLaborCostParameterDto,
  ): Promise<LaborCostParameter> {
    // Deactivate previous versions for same keys
    await this.laborCostParameterRepository.update(
      {
        regiao: createLaborCostParameterDto.regiao,
        empresa: createLaborCostParameterDto.empresa,
        tipoContrato: createLaborCostParameterDto.tipoContrato,
        ativo: true,
      },
      { ativo: false },
    );

    // Find max version for keys
    const maxVersionResult = await this.laborCostParameterRepository
      .createQueryBuilder('param')
      .select('MAX(param.versao)', 'maxVersion')
      .where('param.regiao = :regiao', {
        regiao: createLaborCostParameterDto.regiao,
      })
      .andWhere('param.empresa = :empresa', {
        empresa: createLaborCostParameterDto.empresa,
      })
      .andWhere('param.tipoContrato = :tipoContrato', {
        tipoContrato: createLaborCostParameterDto.tipoContrato,
      })
      .getRawOne();

    const nextVersion = (maxVersionResult?.maxVersion || 0) + 1;

    const newParameter = this.laborCostParameterRepository.create({
      ...createLaborCostParameterDto,
      versao: nextVersion,
      ativo: true,
    });
    return this.laborCostParameterRepository.save(newParameter);
  }

  async findAll(): Promise<LaborCostParameter[]> {
    return this.laborCostParameterRepository.find({ where: { ativo: true } });
  }

  async findOne(id: string): Promise<LaborCostParameter> {
    const param = await this.laborCostParameterRepository.findOne({
      where: { id },
    });
    if (!param) {
      throw new NotFoundException(`Labor parameter with ID ${id} not found`);
    }
    return param;
  }

  async findActiveByKeys(
    regiao: string,
    empresa: string,
    tipoContrato: string,
  ): Promise<LaborCostParameter> {
    const param = await this.laborCostParameterRepository.findOne({
      where: { regiao, empresa, tipoContrato, ativo: true },
    });
    if (!param) {
      throw new NotFoundException(
        `Active labor parameter for regiao=${regiao}, empresa=${empresa}, tipoContrato=${tipoContrato} not found`,
      );
    }
    return param;
  }

  async update(
    id: string,
    updateLaborCostParameterDto: UpdateLaborCostParameterDto,
  ): Promise<LaborCostParameter> {
    await this.laborCostParameterRepository.update(id, {
      ...updateLaborCostParameterDto,
      ativo: true,
    });
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.laborCostParameterRepository.update(id, { ativo: false });
  }
}
