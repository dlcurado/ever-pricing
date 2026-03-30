import type { CostItem } from "./CostItem";
import type { MonthlyLaborAllocation } from "./MonthlyLaborAllocation";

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

export interface Proposal extends ProposalSlim {
  nome?: string;
  codigo?: string;
  client: Client;
  /* outros campos adicionais podem ser adicionados conforme necessário */
}

export interface ProposalCalculationFullResult {
  proposal: Proposal;
  parameters: ProposalCalculationParameters | ProposalCalculationParameters[];
  monthlyLaborAllocations: MonthlyLaborAllocation[];
  costItems: CostItem[];
  calculation: ProposalCalculationResult;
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