// src/monthly-labor-allocations/monthly-labor-allocations.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MonthlyLaborAllocation } from './entities/monthly-labor-allocation.entity';
import { CreateMonthlyLaborAllocationDto } from './dto/create-monthly-labor-allocation.dto';
import { UpdateMonthlyLaborAllocationDto } from './dto/update-monthly-labor-allocation.dto';

@Injectable()
export class MonthlyLaborAllocationsService {
  constructor(
    @InjectRepository(MonthlyLaborAllocation)
    private readonly monthlyLaborAllocationRepository: Repository<MonthlyLaborAllocation>,
  ) {}

  async create(
    createDto: CreateMonthlyLaborAllocationDto,
  ): Promise<MonthlyLaborAllocation> {
    const newAllocation = this.monthlyLaborAllocationRepository.create({
      ...createDto,
      proposal: { id: createDto.proposalId }, // Associa a proposta usando apenas o ID
    });
    return this.monthlyLaborAllocationRepository.save(newAllocation);
  }

  async findByProposalAndMonth(
    proposalId: string,
    month: number,
  ): Promise<MonthlyLaborAllocation | null> {
    return this.monthlyLaborAllocationRepository.findOne({
      where: { proposal: { id: proposalId }, month },
      relations: ['proposal'],
    });
  }

  async findAll(): Promise<MonthlyLaborAllocation[]> {
    return this.monthlyLaborAllocationRepository.find({
      relations: ['proposal'],
    });
  }

  async findAllByProposal(
    proposalId: string,
  ): Promise<MonthlyLaborAllocation[]> {
    return this.monthlyLaborAllocationRepository.find({
      where: { proposal: { id: proposalId } },
      relations: ['proposal'],
      order: { month: 'ASC' },
    });
  }

  async update(
    id: string,
    updateDto: UpdateMonthlyLaborAllocationDto,
  ): Promise<MonthlyLaborAllocation> {
    const allocation = await this.monthlyLaborAllocationRepository.preload({
      id,
      ...updateDto,
    });
    if (!allocation) {
      throw new NotFoundException(
        `Alocação mensal de mão de obra com ID ${id} não encontrada.`,
      );
    }
    return this.monthlyLaborAllocationRepository.save(allocation);
  }

  async remove(id: string): Promise<void> {
    const result = await this.monthlyLaborAllocationRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(
        `Alocação mensal de mão de obra com ID ${id} não encontrada.`,
      );
    }
  }
}
