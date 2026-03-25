import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Proposal } from '../../proposals/entities/proposal.entity';

@Entity('proposal_parameters')
export class ProposalParameters {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Proposal, (proposal) => proposal.parameters)
  @JoinColumn({ name: 'proposal_id' })
  proposal: Proposal;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  fee: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  reservaTrabalhista: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  iss: number;

  @Column({ type: 'int' })
  ddlDias: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  taxaFinanceiraMensal: number;

  @Column({ default: 0 }) // Versão dos parâmetros (0, 1, 2...)
  versao: number;

  @Column({ default: true }) // Indica se esta é a versão ativa
  ativo: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
