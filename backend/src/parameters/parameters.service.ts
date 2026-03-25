import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProposalParameters } from './entities/proposal-parameters.entity';
import { CreateParametersDto } from './dto/create-parameters.dto';

@Injectable()
export class ParametersService {
  constructor(
    @InjectRepository(ProposalParameters)
    private readonly parametersRepository: Repository<ProposalParameters>,
  ) {}

  async create(dto: CreateParametersDto): Promise<ProposalParameters> {
    // Busca a versão ativa atual para esta proposta
    const currentActiveParameters = await this.parametersRepository.findOne({
      where: { proposal: { id: dto.proposalId }, ativo: true },
      order: { versao: 'DESC' }, // Garante que pegamos a mais recente se houver mais de uma ativa (caso de erro)
    });

    let newVersion = 0;
    if (currentActiveParameters) {
      // Desativa a versão atual
      currentActiveParameters.ativo = false;
      await this.parametersRepository.save(currentActiveParameters);
      newVersion = currentActiveParameters.versao + 1;
    }

    // Cria a nova versão, que será a ativa
    const parameters = this.parametersRepository.create({
      ...dto,
      proposal: { id: dto.proposalId },
      versao: newVersion,
      ativo: true,
    });
    return this.parametersRepository.save(parameters);
  }

  async findActiveByProposal(proposalId: string): Promise<ProposalParameters> {
    const activeParameters = await this.parametersRepository.findOne({
      where: { proposal: { id: proposalId }, ativo: true },
      relations: ['proposal'],
    });
    if (!activeParameters) {
      throw new NotFoundException(
        `Nenhum parâmetro ativo encontrado para a proposta ID ${proposalId}.`,
      );
    }
    return activeParameters;
  }

  async findAllByProposal(proposalId: string): Promise<ProposalParameters[]> {
    return this.parametersRepository.find({
      where: { proposal: { id: proposalId } },
      relations: ['proposal'],
      order: { versao: 'ASC' }, // Ordena por versão para ver o histórico
    });
  }
}
