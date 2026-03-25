import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CostItem } from './entities/cost-item.entity';
import { CreateCostItemDto } from './dto/create-cost-item.dto';

@Injectable()
export class CostItemsService {
  constructor(
    @InjectRepository(CostItem)
    private readonly costItemRepository: Repository<CostItem>,
  ) {}

  async create(dto: CreateCostItemDto): Promise<CostItem> {
    const costItem = this.costItemRepository.create({
      ...dto,
      proposal: { id: dto.proposalId },
    });
    return this.costItemRepository.save(costItem);
  }

  async findAllByProposal(proposalId: string): Promise<CostItem[]> {
    return this.costItemRepository.find({
      where: { proposal: { id: proposalId } },
      relations: ['proposal'],
    });
  }

  async findOne(id: string): Promise<CostItem> {
    const costItem = await this.costItemRepository.findOne({
      where: { id },
      relations: ['proposal'],
    });
    if (!costItem) {
      throw new NotFoundException(`Item de custo com ID ${id} não encontrado.`);
    }
    return costItem;
  }

  async findAll(): Promise<CostItem[]> {
    return this.costItemRepository.find({
      relations: ['proposal'],
    });
  }
}
