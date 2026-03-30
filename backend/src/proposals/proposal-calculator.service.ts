import { Injectable, NotFoundException } from '@nestjs/common';
import { ProposalsService } from './proposals.service';
import { ParametersService } from '../parameters/parameters.service';
import { CostItemsService } from '../cost-items/cost-items.service';
import { LaborChargeProvisionService } from '../labor-charge-provision/labor-charge-provision.service';
import { RegionalLaborBenefitService } from '../regional-labor-benefit/regional-labor-benefit.service';
import { MonthlyLaborAllocationsService } from '../monthly-labor-allocations/monthly-labor-allocations.service';

@Injectable()
export class ProposalCalculatorService {
  constructor(
    private readonly proposalsService: ProposalsService,
    private readonly parametersService: ParametersService,
    private readonly costItemsService: CostItemsService,
    private readonly laborChargeProvisionService: LaborChargeProvisionService,
    private readonly regionalLaborBenefitService: RegionalLaborBenefitService,
    private readonly monthlyLaborAllocationsService: MonthlyLaborAllocationsService,
  ) {}

  async calculateProposalValue(proposalId: string): Promise<any> {
    console.log(`🔢 Iniciando cálculo para proposta: ${proposalId}`);

    // 1. Buscar a proposta
    const proposal = await this.proposalsService.findOne(proposalId);
    if (!proposal) {
      throw new NotFoundException(
        `Proposta com ID ${proposalId} não encontrada.`,
      );
    }
    console.log(
      `✅ Proposta encontrada: ${proposal.empresa} | ${proposal.tipoContrato}`,
    );

    // 2. Buscar os parâmetros ativos da proposta
    const parameters =
      await this.parametersService.findActiveByProposal(proposalId);
    if (!parameters) {
      throw new NotFoundException(
        `Parâmetros não encontrados para proposta ${proposalId}`,
      );
    }

    // Conversão segura de decimal/string para number
    const fee = Number(parameters.fee) || 0;
    const reservaTrabalhista = Number(parameters.reservaTrabalhista) || 0;
    const iss = Number(parameters.iss) || 0;
    const ddlDias = Number(parameters.ddlDias) || 0;
    const taxaFinanceiraMensal = Number(parameters.taxaFinanceiraMensal) || 0;
    const tempoContratoMeses = proposal.tempoContratoMeses;

    console.log(
      `📋 Parâmetros: fee=${fee}, reservaTrabalhista=${reservaTrabalhista}, iss=${iss}, ddlDias=${ddlDias}, taxa=${taxaFinanceiraMensal}`,
    );

    // 3. Buscar todos os itens de custo da proposta
    const costItems = await this.costItemsService.findAllByProposal(proposalId);
    console.log(`💰 Itens de custo encontrados: ${costItems.length}`);

    // 4. Buscar alocações mensais
    const monthlyAllocs =
      await this.monthlyLaborAllocationsService.findAllByProposal(proposalId);
    console.log(`👥 Alocações mensais encontradas: ${monthlyAllocs.length}`);

    // 5. Buscar encargos (com fallback para "EVER TRADE" se não houver)
    let encargos =
      await this.laborChargeProvisionService.findByEmpresaAndTipoContrato(
        proposal.empresa,
        proposal.tipoContrato,
      );

    if (!encargos || encargos.length === 0) {
      console.warn(
        `⚠️ Nenhum encargo encontrado para empresa="${proposal.empresa}" e tipoContrato="${proposal.tipoContrato}". Tentando fallback...`,
      );
      // Fallback: tentar com "EVER TRADE"
      if (proposal.empresa !== 'EVER TRADE') {
        encargos =
          await this.laborChargeProvisionService.findByEmpresaAndTipoContrato(
            'EVER TRADE',
            proposal.tipoContrato,
          );
        if (encargos && encargos.length > 0) {
          console.log(
            `✅ Fallback bem-sucedido: usando encargos de "EVER TRADE"`,
          );
        }
      }
    }

    const totalEncargoPercentual = encargos.reduce(
      (sum, encargo) => sum + (Number(encargo.percentual) || 0),
      0,
    );
    console.log(
      `💼 Total de encargos percentuais: ${(totalEncargoPercentual * 100).toFixed(2)}%`,
    );

    // 6. Calcular custo mão de obra com base nas alocações regionais
    let totalCustoMaoObra = 0;
    const regionDetails: any[] = [];

    for (const alloc of monthlyAllocs) {
      try {
        // Buscar todos os benefícios regionais para essa região
        const beneficios = await this.regionalLaborBenefitService.findByRegiao(
          alloc.region,
        );

        if (!beneficios || beneficios.length === 0) {
          console.warn(
            `⚠️ Nenhum benefício encontrado para região: ${alloc.region}`,
          );
          continue;
        }

        // Extrair Piso Sindicato Fulltime (8h) como base
        const pesoSalarial = beneficios.find(
          (b) =>
            b.tipoValor === 'FIXO' &&
            b.nomeBeneficio === 'Piso Sindicato Fulltime (8h)',
        );

        if (!pesoSalarial) {
          console.warn(
            `⚠️ "Piso Sindicato Fulltime (8h)" não encontrado em ${alloc.region}`,
          );
          continue;
        }

        const salarioBase = Number(pesoSalarial.valor) || 0;

        // Separar benefícios FIXO e PERCENTUAL
        const beneficiosFixos = beneficios.filter(
          (b) =>
            b.tipoValor === 'FIXO' &&
            b.nomeBeneficio !== 'Piso Sindicato Fulltime (8h)',
        );
        const beneficiosPercentual = beneficios.filter(
          (b) => b.tipoValor === 'PERCENTUAL',
        );

        // Calcular somas
        const totalBeneficiosFixos = beneficiosFixos.reduce(
          (sum, ben) => sum + (Number(ben.valor) || 0),
          0,
        );

        const totalBeneficioPercentual = beneficiosPercentual.reduce(
          (sum, ben) => sum + (Number(ben.valor) || 0),
          0,
        );

        // Fórmula: (salarioBase + beneficioFixo) * (1 + encargoTotal% + beneficioPercentual%)
        const custoMensalPorPessoa =
          (salarioBase + totalBeneficiosFixos) *
          (1 + totalEncargoPercentual + totalBeneficioPercentual);

        const custoMensalAlocacao = custoMensalPorPessoa * alloc.headCount;
        totalCustoMaoObra += custoMensalAlocacao;

        regionDetails.push({
          month: alloc.month,
          region: alloc.region,
          headCount: alloc.headCount,
          salarioBase,
          totalBeneficiosFixos,
          totalBeneficioPercentual:
            (totalBeneficioPercentual * 100).toFixed(2) + '%',
          custoMensalPorPessoa: custoMensalPorPessoa.toFixed(2),
          custoMensalAlocacao: custoMensalAlocacao.toFixed(2),
        });
      } catch (error) {
        console.error(
          `❌ Erro ao calcular mês ${alloc.month}, região ${alloc.region}: ${error.message}`,
        );
      }
    }

    console.log(
      `💶 Total custo mão de obra: R$ ${totalCustoMaoObra.toFixed(2)}`,
    );

    // 7. Calcular total de itens de custo (soma simples)
    let totalCustoRealItens = 0;
    for (const item of costItems) {
      const custoItem = Number(item.custoReal) || 0;
      totalCustoRealItens += custoItem;
    }

    console.log(
      `📦 Total itens de custo: R$ ${totalCustoRealItens.toFixed(2)}`,
    );

    // 8. Aplicar reserva trabalhista
    const custoComReserva =
      (totalCustoMaoObra + totalCustoRealItens) *
      (1 + reservaTrabalhista / 100);

    console.log(
      `✅ Custo com reserva trabalhista: R$ ${custoComReserva.toFixed(2)}`,
    );

    // 9. Calcular valor base (com fee)
    // Fórmula corrigida: base / (1 - fee%) = investimento necessário para obter margem de fee%
    const valorBaseProposta = custoComReserva / (1 - fee / 100);

    console.log(
      `💰 Valor base proposta (com fee ${(fee * 100).toFixed(2)}%): R$ ${valorBaseProposta.toFixed(2)}`,
    );

    // 10. Aplicar ISS
    const valorComISS = valorBaseProposta * (1 + iss / 100);

    console.log(
      `💸 Valor com ISS (${(iss * 100).toFixed(2)}%): R$ ${valorComISS.toFixed(2)}`,
    );

    // 11. Ajuste financeiro (DDL)
    const ajusteFinanceiro =
      valorComISS * (taxaFinanceiraMensal / 100) * (ddlDias / 30);

    console.log(`📊 Ajuste financeiro: R$ ${ajusteFinanceiro.toFixed(2)}`);

    // 12. Valor final
    const valorFinalProposta = valorComISS + ajusteFinanceiro;

    console.log(`🎯 VALOR FINAL PROPOSTA: R$ ${valorFinalProposta.toFixed(2)}`);

    return {
      proposalId: proposal.id,
      tempoContratoMeses,
      empresa: proposal.empresa,
      tipoContrato: proposal.tipoContrato,
      parameters: {
        fee: fee * 100, // Converter para percentual
        reservaTrabalhista: reservaTrabalhista * 100,
        iss: iss * 100,
        ddlDias,
        taxaFinanceiraMensal: taxaFinanceiraMensal * 100,
        versao: parameters.versao,
      },
      laborSummary: {
        totalCustoMaoObra: Number(totalCustoMaoObra.toFixed(2)),
        monthlyAllocsCount: monthlyAllocs.length,
        regionDetails, // Novo: detalhamento por região/mês
      },
      costItemsSummary: costItems.map((item) => ({
        descricao: item.descricao,
        custoReal: Number(Number(item.custoReal).toFixed(2)),
        subtotalCusto: Number(Number(item.custoReal).toFixed(2)),
      })),
      calculoDetalhes: {
        totalCustoMaoObra: Number(totalCustoMaoObra.toFixed(2)),
        totalCustoRealItens: Number(totalCustoRealItens.toFixed(2)),
        subtotalCustos: Number(
          (totalCustoMaoObra + totalCustoRealItens).toFixed(2),
        ),
        custoComReserva: Number(custoComReserva.toFixed(2)),
        valorBaseProposta: Number(valorBaseProposta.toFixed(2)),
        valorComISS: Number(valorComISS.toFixed(2)),
        ajusteFinanceiro: Number(ajusteFinanceiro.toFixed(2)),
        valorFinalProposta: Number(valorFinalProposta.toFixed(2)),
      },
    };
  }
}
