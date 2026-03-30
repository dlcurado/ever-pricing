
export interface CostItem {
  id: string;
  categoria: string;
  descricao: string;
  precoVenda?: number;
  custoReal?: number;
  tipoValor?: 'PERCENTUAL' | 'FIXO';
  createdAt?: string;
  updatedAt?: string;
}
