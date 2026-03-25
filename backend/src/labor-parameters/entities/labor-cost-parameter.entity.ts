import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('labor_cost_parameters')
export class LaborCostParameter {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  regiao: string; // Ex: SUL, SUDESTE, NORTE/NORDESTE

  @Column()
  empresa: string; // Ex: EVER TRADE, EVER PROMO

  @Column()
  tipoContrato: string; // Ex: TP, SMP, TEMP=15D

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  salarioBase: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  encargosSociaisPercentual: number; // Ex: INSS, FGTS, 13o, Ferias, Rescisao

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  beneficioSaudeValor?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  beneficioVRVAValor?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  seguroVidaValor?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  valeTransporteValor?: number;

  // Outros campos da DRIVE que se aplicam à mão de obra podem ser adicionados aqui
  // Ex: PIS, COFINS, IRPJ, CSLL (se aplicarem ao custo da mão de obra antes do faturamento)

  @Column({ default: 0 })
  versao: number;

  @Column({ default: true })
  ativo: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
