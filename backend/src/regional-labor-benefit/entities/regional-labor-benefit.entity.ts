import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('regional_labor_benefits')
@Index(['regiao', 'nomeBeneficio'], { unique: true })
@Index(['ativo'])
export class RegionalLaborBenefit {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  regiao: string; // ex: "SP Capital", "SP Interior", "RJ Capital", etc.

  @Column({ type: 'varchar', length: 100 })
  nomeBeneficio: string; // ex: "Peso Salarial", "Vale Refeição", "Vale Alimentação", etc.

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  valor: number; // ex: 1650 ou 0.05 para percentual

  @Column({
    type: 'varchar',
    length: 20,
    enum: ['PERCENTUAL', 'FIXO'],
    default: 'FIXO',
  })
  tipoValor: 'PERCENTUAL' | 'FIXO'; // Indica se é percentual ou valor fixo em R$

  @Column({ type: 'boolean', default: true })
  ativo: boolean;

  @Column({ type: 'integer', default: 1 })
  versao: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
