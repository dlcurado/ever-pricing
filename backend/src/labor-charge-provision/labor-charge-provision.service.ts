import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LaborChargeProvision } from './entities/labor-charge-provision.entity';
import {
  CreateLaborChargeProvisionDto,
  UpdateLaborChargeProvisionDto,
} from './dto/create-labor-charge-provision.dto';

@Injectable()
export class LaborChargeProvisionService {
  constructor(
    @InjectRepository(LaborChargeProvision)
    private readonly laborChargeProvisionRepository: Repository<LaborChargeProvision>,
  ) {}

  async create(
    createDto: CreateLaborChargeProvisionDto,
  ): Promise<LaborChargeProvision> {
    // Verificar se já existe um registro com a mesma combinação
    const existing = await this.laborChargeProvisionRepository.findOne({
      where: {
        empresa: createDto.empresa,
        tipoContrato: createDto.tipoContrato,
        nomeEncargo: createDto.nomeEncargo,
      },
    });

    if (existing) {
      throw new ConflictException(
        `Encargo ${createDto.nomeEncargo} já existe para ${createDto.empresa} / ${createDto.tipoContrato}`,
      );
    }

    const entity = this.laborChargeProvisionRepository.create(createDto);
    return this.laborChargeProvisionRepository.save(entity);
  }

  async findAll(): Promise<LaborChargeProvision[]> {
    return this.laborChargeProvisionRepository.find({
      order: { empresa: 'ASC', tipoContrato: 'ASC', nomeEncargo: 'ASC' },
    });
  }

  async findAllAtivos(): Promise<LaborChargeProvision[]> {
    return this.laborChargeProvisionRepository.find({
      where: { ativo: true },
      order: { empresa: 'ASC', tipoContrato: 'ASC', nomeEncargo: 'ASC' },
    });
  }

  async findOne(id: string): Promise<LaborChargeProvision> {
    const entity = await this.laborChargeProvisionRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new NotFoundException(`Encargo com ID ${id} não encontrado`);
    }

    return entity;
  }

  async findByEmpresaAndTipoContrato(
    empresa: string,
    tipoContrato: string,
  ): Promise<LaborChargeProvision[]> {
    return this.laborChargeProvisionRepository.find({
      where: { empresa, tipoContrato, ativo: true },
      order: { nomeEncargo: 'ASC' },
    });
  }

  async findByNomeEncargo(
    nomeEncargo: string,
  ): Promise<LaborChargeProvision[]> {
    return this.laborChargeProvisionRepository.find({
      where: { nomeEncargo, ativo: true },
    });
  }

  async update(
    id: string,
    updateDto: UpdateLaborChargeProvisionDto,
  ): Promise<LaborChargeProvision> {
    const entity = await this.findOne(id);

    // Verificar conflito se empresa, tipoContrato ou nomeEncargo forem atualizados
    if (updateDto.empresa || updateDto.tipoContrato || updateDto.nomeEncargo) {
      const empresa = updateDto.empresa || entity.empresa;
      const tipoContrato = updateDto.tipoContrato || entity.tipoContrato;
      const nomeEncargo = updateDto.nomeEncargo || entity.nomeEncargo;

      const existing = await this.laborChargeProvisionRepository.findOne({
        where: {
          empresa,
          tipoContrato,
          nomeEncargo,
        },
      });

      if (existing && existing.id !== id) {
        throw new ConflictException(
          `Encargo ${nomeEncargo} já existe para ${empresa} / ${tipoContrato}`,
        );
      }
    }

    Object.assign(entity, updateDto);
    entity.versao += 1;
    return this.laborChargeProvisionRepository.save(entity);
  }

  async remove(id: string): Promise<void> {
    const entity = await this.findOne(id);
    await this.laborChargeProvisionRepository.remove(entity);
  }

  async softDelete(id: string): Promise<LaborChargeProvision> {
    const entity = await this.findOne(id);
    entity.ativo = false;
    return this.laborChargeProvisionRepository.save(entity);
  }

  async getTotalPercentualByEmpresaTipoContrato(
    empresa: string,
    tipoContrato: string,
  ): Promise<number> {
    const encargos = await this.findByEmpresaAndTipoContrato(
      empresa,
      tipoContrato,
    );
    return encargos.reduce(
      (sum, encargo) => sum + Number(encargo.percentual),
      0,
    );
  }
}
