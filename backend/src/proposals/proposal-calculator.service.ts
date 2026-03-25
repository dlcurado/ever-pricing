import { Injectable, NotFoundException } from '@nestjs/common';
import { ProposalsService } from './proposals.service';
import { ParametersService } from '../parameters/parameters.service';
import { CostItemsService } from '../cost-items/cost-items.service';
import { LaborParametersService } from '../labor-parameters/labor-parameters.service';
import { MonthlyLaborAllocationsService } from '../monthly-labor-allocations/monthly-labor-allocations.service';

@Injectable()
export class ProposalCalculatorService {
  constructor(
    private readonly proposalsService: ProposalsService,
    private readonly parametersService: ParametersService,
    private readonly costItemsService: CostItemsService,
    private readonly laborParametersService: LaborParametersService,
    private readonly monthlyLaborAllocationsService: MonthlyLaborAllocationsService,
  ) {}

  async calculateProposalValue(proposalId: string): Promise<any> {
    // 1. Buscar a proposta
    const proposal = await this.proposalsService.findOne(proposalId);
    if (!proposal) {
      throw new NotFoundException(
        `Proposta com ID ${proposalId} não encontrada.`,
      );
    }

    // 2. Buscar os parâmetros ativos da proposta
    const parameters =
      await this.parametersService.findActiveByProposal(proposalId);
    const fee = Number(parameters.fee ?? 0);
    const reservaTrabalhista = Number(parameters.reservaTrabalhista ?? 0);
    const iss = Number(parameters.iss ?? 0);
    const ddlDias = parameters.ddlDias ?? 0;
    const taxaFinanceiraMensal = Number(parameters.taxaFinanceiraMensal ?? 0);
    const tempoContratoMeses = proposal.tempoContratoMeses;

    // 3. Buscar todos os itens de custo da proposta
    const costItems = await this.costItemsService.findAllByProposal(proposalId);

    // 4. Calcular custo mão de obra
    let totalCustoMaoObra = 0;
    const monthlyAllocs =
      await this.monthlyLaborAllocationsService.findAllByProposal(proposalId);
    for (const alloc of monthlyAllocs) {
      try {
        const laborParam = await this.laborParametersService.findActiveByKeys(
          alloc.region,
          proposal.empresa,
          proposal.tipoContrato,
        );
        const encargos = Number(laborParam.encargosSociaisPercentual ?? 0);
        const saude = Number(laborParam.beneficioSaudeValor ?? 0);
        const vrva = Number(laborParam.beneficioVRVAValor ?? 0);
        const seguro = Number(laborParam.seguroVidaValor ?? 0);
        const vt = Number(laborParam.valeTransporteValor ?? 0);
        const salarioBase = Number(laborParam.salarioBase ?? 0);

        const custoHoraMensal =
          salarioBase * (1 + encargos / 100) + saude + vrva + seguro + vt;
        // Assume 160 horas/mês standard; adjust if needed from Excel
        const horasMensais = 160;
        totalCustoMaoObra += custoHoraMensal * horasMensais * alloc.headCount;
      } catch (error) {
        console.warn(
          `Labor param not found for alloc ${alloc.id}: ${error.message}`,
        );
      }
    }

    // Lógica de cálculo atualizada
    let totalCustoRealItens = totalCustoMaoObra;
    for (const item of costItems) {
      totalCustoRealItens +=
        Number(item.custoReal ?? 0) * Number(item.quantidade ?? 0);
    }

    // Aplicar reserva trabalhista
    const custoComReserva =
      totalCustoRealItens * (1 + reservaTrabalhista / 100);

    // Calcular valor base
    const valorBaseProposta = custoComReserva * (1 + fee / 100);

    // Aplicar ISS
    const valorComISS = valorBaseProposta * (1 + iss / 100);

    // Ajuste financeiro
    const ajusteFinanceiro =
      valorComISS * (taxaFinanceiraMensal / 100) * (ddlDias / 30);
    const valorFinalProposta = valorComISS + ajusteFinanceiro;

    return {
      proposalId: proposal.id,
      tempoContratoMeses,
      empresa: proposal.empresa,
      tipoContrato: proposal.tipoContrato,
      parameters: {
        fee,
        reservaTrabalhista,
        iss,
        ddlDias,
        taxaFinanceiraMensal,
        versao: parameters.versao,
      },
      laborSummary: {
        totalCustoMaoObra,
        monthlyAllocsCount: monthlyAllocs.length,
      },
      costItemsSummary: costItems.map((item) => ({
        descricao: item.descricao,
        quantidade: Number(item.quantidade ?? 0),
        custoReal: Number(item.custoReal ?? 0),
        subtotalCusto:
          Number(item.custoReal ?? 0) * Number(item.quantidade ?? 0),
      })),
      calculoDetalhes: {
        totalCustoMaoObra,
        totalCustoRealItens,
        custoComReserva,
        valorBaseProposta,
        valorComISS,
        ajusteFinanceiro,
        valorFinalProposta,
      },
    };
  }
}
