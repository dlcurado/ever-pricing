import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('labor_charge_provisions')
@Index(['empresa', 'tipoContrato', 'nomeEncargo'], { unique: true })
@Index(['ativo'])
export class LaborChargeProvision {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  empresa: string; // ex: "EVER TRADE"

  @Column({ type: 'varchar', length: 50 })
  tipoContrato: string; // ex: "TP", "PJ", "CLT"

  @Column({ type: 'varchar', length: 100 })
  nomeEncargo: string; // ex: "INSS", "FAP/SAT", "SESC", "SENAC", "FGTS", "PIS", etc.

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  percentual: number; // ex: 0.08 para 8%

  @Column({ type: 'boolean', default: true })
  ativo: boolean;

  @Column({ type: 'integer', default: 1 })
  versao: number;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
