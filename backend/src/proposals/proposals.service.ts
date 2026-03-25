import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proposal } from './entities/proposal.entity';
import { CreateProposalDto } from './dto/create-proposal.dto';

@Injectable()
export class ProposalsService {
  constructor(
    @InjectRepository(Proposal)
    private readonly proposalRepository: Repository<Proposal>,
  ) {}

  async create(dto: CreateProposalDto): Promise<Proposal> {
    const proposal = this.proposalRepository.create({
      ...dto,
      client: { id: dto.clientId },
    });
    return this.proposalRepository.save(proposal);
  }

  async findAll(): Promise<Proposal[]> {
    return this.proposalRepository.find({ relations: ['client'] });
  }

  async findByClient(clientId: string): Promise<Proposal[]> {
    return this.proposalRepository.find({
      where: { client: { id: clientId } },
      relations: ['client'],
    });
  }

  async findOne(id: string): Promise<Proposal> {
    return this.proposalRepository.findOneOrFail({
      where: { id },
      relations: ['client'],
    });
  }
}
