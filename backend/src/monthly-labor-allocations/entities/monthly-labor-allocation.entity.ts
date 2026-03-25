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

@Entity('monthly_labor_allocations')
export class MonthlyLaborAllocation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Proposal)
  @JoinColumn({ name: 'proposal_id' })
  proposal: Proposal;

  @Column({ type: 'int' })
  month: number; // Mês do contrato (1, 2, 3...)

  @Column()
  region: string; // Ex: SUL, SUDESTE

  @Column({ type: 'int' })
  headCount: number; // Quantidade de pessoas

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
