
export interface RegionalLaborBenefit {
  region: string;
  nomeBeneficio: string;
  tipoValor: 'PERCENTUAL' | 'FIXO';
  valor: number;
}
