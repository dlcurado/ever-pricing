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

@Entity('cost_items')
export class CostItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Proposal)
  @JoinColumn({ name: 'proposal_id' })
  proposal: Proposal;

  @Column()
  categoria: string;

  @Column()
  descricao: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  precoVenda: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  custoReal: number;

  //@Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  //quantidade: number;

  //@Column({ nullable: true })
  //unidade: string;

  //@IsEnum(TipoValorEnum)
  //@IsOptional()
  @Column()
  tipoValor?: 'PERCENTUAL' | 'FIXO';

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
