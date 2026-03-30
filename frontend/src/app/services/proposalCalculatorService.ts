import type { ProposalCalculationFullResult } from '../types/proposal';
import type { CostItem } from "../types/CostItem";
import type { MonthlyLaborAllocation } from "../types/MonthlyLaborAllocation";
import type { RegionalLaborBenefit } from '../types/RegionalLaborBenefit';
import type { LaborChargeProvision } from '../types/LaborChargeProvision';

export interface CalculatedRow {
  category: string;
  description: string;
  regions: Record<string, number>;
  total: number;
}

/**
 * Serviço de cálculo para propostas
 * Responsável por processar dados do BFF e gerar matriz de custos
 */
export class ProposalCalculatorService {
  /**
   * Calcula o headcount por região para um mês específico
   * Se mês não tiver alocação, usa dados do último mês disponível (carry-forward)
   */
  static getHeadcountByMonth(
    allocations: MonthlyLaborAllocation[],
    targetMonth: number,
  ): Record<string, number> {
    // Busca alocações para o mês alvo
    const monthAllocations = allocations.filter(a => a.month === targetMonth);

    if (monthAllocations.length > 0) {
      const result: Record<string, number> = {};
      monthAllocations.forEach(alloc => {
        result[alloc.region] = alloc.headCount;
      });
      return result;
    }

    // Carry-forward: usa mês anterior mais recente disponível
    const previousMonth = allocations
      .filter(a => a.month < targetMonth)
      .sort((a, b) => b.month - a.month)[0];

    if (previousMonth) {
      return { [previousMonth.region]: previousMonth.headCount };
    }

    // TODO: behavior quando nenhuma alocação encontrada
    return {};
  }

  /**
   * Agrupa todas as regiões únicas de uma lista de alocações
   */
  static getAllRegions(allocations: MonthlyLaborAllocation[]): string[] {
    const regions = new Set(allocations.map(a => a.region));
    return Array.from(regions).sort();
  }

  /**
   * Calcula custo total de encargos para uma região + mês
   * Fórmula: (totalEncargos * baseSalario) * headcount
   */
  static calculateLaborChargeCost(
    baseSalary: number,
    chargePercentage: number,
    headcount: number,
  ): number {
    return Math.round((baseSalary * chargePercentage) / 100) * headcount;
  }

  /**
   * Calcula custo de benefício regional
   * FIXO: valor * headcount
   * PERCENTUAL: (baseSalario * percentual / 100) * headcount
   */
  static calculateRegionalBenefitCost(
    benefit: RegionalLaborBenefit,
    baseSalary: number,
    headcount: number,
  ): number {
    if (benefit.tipoValor === 'FIXO') {
      return benefit.valor * headcount;
    }
    // PERCENTUAL
    return Math.round((baseSalary * benefit.valor) / 100) * headcount;
  }

  /**
   * Calcula custo de item de custo
   * Em geral: custoReal * unidades (simplificado aqui como custoReal * headcount se aplicável)
   */
  static calculateCostItemTotal(costItem: CostItem, headcount: number = 1): number {
    // TODO: revisar se custoReal deve ser multiplicado por headcount ou é valor fixo
    return (costItem.custoReal || 0) * headcount;
  }

  /**
   * Renderiza matriz completa de custos para um mês
   * Agrupa por categoria (Encargos, Benefícios, Suporte)
   */
  static buildCalculationMatrix(
    allocations: MonthlyLaborAllocation[],
    laborCharges: LaborChargeProvision[],
    regionalBenefits: RegionalLaborBenefit[],
    costItems: CostItem[],
    targetMonth: number,
    baseSalary: number = 3000, // TODO: parametrizar
  ): CalculatedRow[] {
    const headcounts = this.getHeadcountByMonth(allocations, targetMonth);
    const regions = this.getAllRegions(allocations);

    const rows: CalculatedRow[] = [];

    // Seção: Encargos
    laborCharges.forEach(charge => {
      const regionCosts: Record<string, number> = {};
      let total = 0;

      regions.forEach(region => {
        const hc = headcounts[region] || 0;
        const cost = this.calculateLaborChargeCost(baseSalary, charge.percentual, hc);
        regionCosts[region] = cost;
        total += cost;
      });

      rows.push({
        category: 'Encargos',
        description: charge.nomeEncargo,
        regions: regionCosts,
        total,
      });
    });

    // Seção: Benefícios
    regionalBenefits.forEach(benefit => {
      const regionCosts: Record<string, number> = {};
      let total = 0;

      regions.forEach(region => {
        if (region === benefit.region) {
          const hc = headcounts[region] || 0;
          const cost = this.calculateRegionalBenefitCost(benefit, baseSalary, hc);
          regionCosts[region] = cost;
          total += cost;
        }
      });

      if (total > 0) {
        rows.push({
          category: 'Benefícios',
          description: benefit.nomeBeneficio,
          regions: regionCosts,
          total,
        });
      }
    });

    // Seção: Itens de Custo
    costItems.forEach(item => {
      const regionCosts: Record<string, number> = {};
      const cost = this.calculateCostItemTotal(item, 1); // TODO: revisar se deve usar headcount

      regions.forEach(region => {
        regionCosts[region] = cost / (regions.length || 1); // Distribute across regions
      });

      rows.push({
        category: 'Suporte ao Projeto',
        description: item.descricao,
        regions: regionCosts,
        total: cost,
      });
    });

    return rows;
  }
}
