import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegionalLaborBenefit } from './entities/regional-labor-benefit.entity';
import {
  CreateRegionalLaborBenefitDto,
  UpdateRegionalLaborBenefitDto,
} from './dto/create-regional-labor-benefit.dto';

@Injectable()
export class RegionalLaborBenefitService {
  constructor(
    @InjectRepository(RegionalLaborBenefit)
    private readonly regionalLaborBenefitRepository: Repository<RegionalLaborBenefit>,
  ) {}

  async create(
    createDto: CreateRegionalLaborBenefitDto,
  ): Promise<RegionalLaborBenefit> {
    // Verificar se já existe um registro com a mesma combinação
    const existing = await this.regionalLaborBenefitRepository.findOne({
      where: {
        regiao: createDto.regiao,
        nomeBeneficio: createDto.nomeBeneficio,
      },
    });

    if (existing) {
      throw new ConflictException(
        `Benefício ${createDto.nomeBeneficio} já existe para a região ${createDto.regiao}`,
      );
    }

    const entity = this.regionalLaborBenefitRepository.create(createDto);
    return this.regionalLaborBenefitRepository.save(entity);
  }

  async findAll(): Promise<RegionalLaborBenefit[]> {
    return this.regionalLaborBenefitRepository.find({
      order: { regiao: 'ASC', nomeBeneficio: 'ASC' },
    });
  }

  async findAllAtivos(): Promise<RegionalLaborBenefit[]> {
    return this.regionalLaborBenefitRepository.find({
      where: { ativo: true },
      order: { regiao: 'ASC', nomeBeneficio: 'ASC' },
    });
  }

  async findOne(id: string): Promise<RegionalLaborBenefit> {
    const entity = await this.regionalLaborBenefitRepository.findOne({
      where: { id },
    });

    if (!entity) {
      throw new NotFoundException(`Benefício com ID ${id} não encontrado`);
    }

    return entity;
  }

  async findByRegiao(regiao: string): Promise<RegionalLaborBenefit[]> {
    return this.regionalLaborBenefitRepository.find({
      where: { regiao, ativo: true },
      order: { nomeBeneficio: 'ASC' },
    });
  }

  async findByNomeBeneficio(
    nomeBeneficio: string,
  ): Promise<RegionalLaborBenefit[]> {
    return this.regionalLaborBenefitRepository.find({
      where: { nomeBeneficio, ativo: true },
      order: { regiao: 'ASC' },
    });
  }

  async findByRegiaoAndNomeBeneficio(
    regiao: string,
    nomeBeneficio: string,
  ): Promise<RegionalLaborBenefit | null> {
    return this.regionalLaborBenefitRepository.findOne({
      where: { regiao, nomeBeneficio, ativo: true },
    });
  }

  async update(
    id: string,
    updateDto: UpdateRegionalLaborBenefitDto,
  ): Promise<RegionalLaborBenefit> {
    const entity = await this.findOne(id);

    // Verificar conflito se regiao ou nomeBeneficio forem atualizados
    if (updateDto.regiao || updateDto.nomeBeneficio) {
      const regiao = updateDto.regiao || entity.regiao;
      const nomeBeneficio = updateDto.nomeBeneficio || entity.nomeBeneficio;

      const existing = await this.regionalLaborBenefitRepository.findOne({
        where: { regiao, nomeBeneficio },
      });

      if (existing && existing.id !== id) {
        throw new ConflictException(
          `Benefício ${nomeBeneficio} já existe para a região ${regiao}`,
        );
      }
    }

    Object.assign(entity, updateDto);
    entity.versao += 1;
    return this.regionalLaborBenefitRepository.save(entity);
  }

  async remove(id: string): Promise<void> {
    const entity = await this.findOne(id);
    await this.regionalLaborBenefitRepository.remove(entity);
  }

  async softDelete(id: string): Promise<RegionalLaborBenefit> {
    const entity = await this.findOne(id);
    entity.ativo = false;
    return this.regionalLaborBenefitRepository.save(entity);
  }

  async getRegioes(): Promise<string[]> {
    const results = await this.regionalLaborBenefitRepository
      .createQueryBuilder('benefit')
      .select('DISTINCT benefit.regiao', 'regiao')
      .where('benefit.ativo = :ativo', { ativo: true })
      .orderBy('benefit.regiao', 'ASC')
      .getRawMany();

    return results.map((r) => r.regiao);
  }

  async getBeneficiosByRegiao(regiao: string): Promise<
    Array<{
      nomeBeneficio: string;
      valor: number;
      tipoValor: string;
    }>
  > {
    const benefits = await this.findByRegiao(regiao);
    return benefits.map((b) => ({
      nomeBeneficio: b.nomeBeneficio,
      valor: Number(b.valor),
      tipoValor: b.tipoValor,
    }));
  }
}
