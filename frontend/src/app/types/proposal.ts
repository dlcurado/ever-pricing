export type ProposalStatus =
  | 'draft'
  | 'in_approval'
  | 'approved'
  | 'sent_to_client'
  | 'rejected'
  | 'canceled'
  | 'lost';

export type ProposalType = 'BID' | 'direct';

export type ContractType = 'SMP' | 'TEMP' | 'OUTROS';

// Definindo a interface para o objeto Client
export interface Client {
  id: string;
  razaoSocial: string;
  cnpj: string;
  executivoComercial: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProposalSlim {
  empresa: string;
  revisao: string;
  cenario: string;
  tipoContrato: string;
  tempoContratoMeses: number;
  client: {
    id: string;
  };
  id: string;
  status: ProposalStatus;
  createdAt: string;
  updatedAt: string;
}

export interface ProposalCalculationParameters {
  fee: number;
  reservaTrabalhista: number;
  iss: number;
  ddlDias: number;
  taxaFinanceiraMensal: number;
  versao?: string | number | null;
}

export interface ProposalCalculationLaborSummary {
  totalCustoMaoObra: number;
  monthlyAllocsCount: number;
}

export interface ProposalCalculationCostItem {
  descricao: string;
  quantidade: number;
  custoReal: number;
  subtotalCusto: number;
}

export interface ProposalCalculationDetails {
  totalCustoMaoObra: number;
  totalCustoRealItens: number;
  custoComReserva: number;
  valorBaseProposta: number;
  valorComISS: number;
  ajusteFinanceiro: number;
  valorFinalProposta: number;
}

export interface ProposalCalculationResult {
  proposalId: string;
  tempoContratoMeses: number;
  empresa?: string;
  tipoContrato?: string;
  parameters: ProposalCalculationParameters;
  laborSummary: ProposalCalculationLaborSummary;
  costItemsSummary: ProposalCalculationCostItem[];
  calculoDetalhes: ProposalCalculationDetails;
}


export interface ProposalCalculationParameters {
  fee: number;
  reservaTrabalhista: number;
  iss: number;
  ddlDias: number;
  taxaFinanceiraMensal: number;
  versao?: string | number | null;
}

export interface ProposalCalculationLaborSummary {
  totalCustoMaoObra: number;
  monthlyAllocsCount: number;
}

export interface ProposalCalculationCostItem {
  descricao: string;
  quantidade: number;
  custoReal: number;
  subtotalCusto: number;
}

export interface ProposalCalculationDetails {
  totalCustoMaoObra: number;
  totalCustoRealItens: number;
  custoComReserva: number;
  valorBaseProposta: number;
  valorComISS: number;
  ajusteFinanceiro: number;
  valorFinalProposta: number;
}

export interface ProposalCalculationResult {
  proposalId: string;
  tempoContratoMeses: number;
  empresa?: string;
  tipoContrato?: string;
  parameters: ProposalCalculationParameters;
  laborSummary: ProposalCalculationLaborSummary;
  costItemsSummary: ProposalCalculationCostItem[];
  calculoDetalhes: ProposalCalculationDetails;
}