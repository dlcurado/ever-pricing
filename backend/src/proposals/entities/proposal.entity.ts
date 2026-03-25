import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Client } from '../../clients/entities/client.entity';
import { ProposalParameters } from '../../parameters/entities/proposal-parameters.entity';
import { CostItem } from '../../cost-items/entities/cost-item.entity';
import { MonthlyLaborAllocation } from '../../monthly-labor-allocations/entities/monthly-labor-allocation.entity';

@Entity('proposals')
export class Proposal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Client)
  @JoinColumn({ name: 'client_id' })
  client: Client;

  @Column({ nullable: true })
  empresa: string;

  @Column()
  revisao: string;

  @Column({ nullable: true })
  cenario: string;

  @Column({ default: 'draft' })
  status: string;

  @Column()
  tipoContrato: string;

  @Column({ type: 'int' })
  tempoContratoMeses: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => ProposalParameters, (parameters) => parameters.proposal)
  parameters: ProposalParameters[];

  @OneToMany(() => CostItem, (costItem) => costItem.proposal)
  costItems: CostItem[];

  @OneToMany(() => MonthlyLaborAllocation, (allocation) => allocation.proposal)
  monthlyLaborAllocations: MonthlyLaborAllocation[];
}
