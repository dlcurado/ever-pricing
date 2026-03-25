import type { ProposalStatus } from './proposal';

export interface Client {
  id: string;
  razaoSocial: string;
  cnpj: string;
  executivoComercial: string;
  email: string;
  telefone: string;
  createdAt: string;
  updatedAt?: string;
}

