import { Injectable } from '@nestjs/common';
import { LaborChargeProvisionService } from '../labor-charge-provision/labor-charge-provision.service';
import { RegionalLaborBenefitService } from '../regional-labor-benefit/regional-labor-benefit.service';
import { TipoValorEnum } from '../regional-labor-benefit/dto/create-regional-labor-benefit.dto';

/**
 * Serviço de seed para popular dados iniciais das entidades laborais
 * baseado na planilha "EVER_Pricing_Camil_Rev00__10032026__Cenrio_90DDL__Sem_senha"
 *
 * NOTA: Adapte os dados com base na planilha real.
 */
@Injectable()
export class LaborSeedService {
  constructor(
    private readonly laborChargeProvisionService: LaborChargeProvisionService,
    private readonly regionalLaborBenefitService: RegionalLaborBenefitService,
  ) {}

  /**
   * Seed de encargos/provisões (LaborChargeProvision)
   * Mapeado da aba "Parâmetros", colunas D16 a D46
   */
  async seedLaborChargeProvisions(): Promise<void> {
    const encargos = [
      // EVER PROMO - TP
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS',
        percentual: 0.2,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'FAP/SAT',
        percentual: 0.0394,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'SESC',
        percentual: 0.015,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'SENAC',
        percentual: 0.01,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'INCRA',
        percentual: 0.002,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'SEBRAE',
        percentual: 0.006,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'SALÁRIO EDUCAÇÃO',
        percentual: 0.025,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS',
        percentual: 0.08,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'RESERVA TRABALHISTA',
        percentual: 0.03,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'FÉRIAS + 1/3 FÉRIAS',
        percentual: 0.1111,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS SOBRE FÉRIAS',
        percentual: 0.033,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS SOBRE FÉRIAS',
        percentual: 0.0089,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: '13º SALÁRIO',
        percentual: 0.0833,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS SOBRE 13º SALÁRIO',
        percentual: 0.0248,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS SOBRE 13º SALÁRIO',
        percentual: 0.0067,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'AVISO PRÉVIO',
        percentual: 0.0833,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'AVISO PRÉVIO ADICIONAL POR ANO (3 DIAS)',
        percentual: 0.0083,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'INCIDÊNCIA SOBRE AVISO PRÉVIO (FÉRIAS E 13º SALÁRIO)',
        percentual: 0.0162,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS SOBRE AVISO E INCIDÊNCIAS',
        percentual: 0.0293,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS SOBRE AVISO PRÉVIO E INCIDÊNCIAS',
        percentual: 0.0086,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TP',
        nomeEncargo: 'MULTAS FGTS',
        percentual: 0.0492,
      },

      // EVER PROMO - SMP
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'INSS',
        percentual: 0.2,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'FAP/SAT',
        percentual: 0.0394,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'SESC',
        percentual: 0.015,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'SENAC',
        percentual: 0.01,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'INCRA',
        percentual: 0.002,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'SEBRAE',
        percentual: 0.006,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'SALÁRIO EDUCAÇÃO',
        percentual: 0.025,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'FGTS',
        percentual: 0.08,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'RESERVA TRABALHISTA',
        percentual: 0.03,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'FÉRIAS + 1/3 FÉRIAS',
        percentual: 0.1111,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'INSS SOBRE FÉRIAS',
        percentual: 0.033,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'FGTS SOBRE FÉRIAS',
        percentual: 0.0089,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: '13º SALÁRIO',
        percentual: 0.0833,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'INSS SOBRE 13º SALÁRIO',
        percentual: 0.0248,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'FGTS SOBRE 13º SALÁRIO',
        percentual: 0.0067,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'AVISO PRÉVIO',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'AVISO PRÉVIO ADICIONAL POR ANO (3 DIAS)',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'INCIDÊNCIA SOBRE AVISO PRÉVIO (FÉRIAS E 13º SALÁRIO)',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'INSS SOBRE AVISO E INCIDÊNCIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'FGTS SOBRE AVISO PRÉVIO E INCIDÊNCIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'SMP',
        nomeEncargo: 'MULTAS FGTS',
        percentual: 0.0,
      },

      // EVER PROMO - TEMP+15D
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'INSS',
        percentual: 0.2,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'FAP/SAT',
        percentual: 0.0394,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'SESC',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'SENAC',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'INCRA',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'SEBRAE',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'SALÁRIO EDUCAÇÃO',
        percentual: 0.025,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'FGTS',
        percentual: 0.08,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'RESERVA TRABALHISTA',
        percentual: 0.03,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'FÉRIAS + 1/3 FÉRIAS',
        percentual: 0.1111,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'INSS SOBRE FÉRIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'FGTS SOBRE FÉRIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: '13º SALÁRIO',
        percentual: 0.0833,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'INSS SOBRE 13º SALÁRIO',
        percentual: 0.022,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'FGTS SOBRE 13º SALÁRIO',
        percentual: 0.0067,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'AVISO PRÉVIO',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'AVISO PRÉVIO ADICIONAL POR ANO (3 DIAS)',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'INCIDÊNCIA SOBRE AVISO PRÉVIO (FÉRIAS E 13º SALÁRIO)',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'INSS SOBRE AVISO E INCIDÊNCIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'FGTS SOBRE AVISO PRÉVIO E INCIDÊNCIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP+15D',
        nomeEncargo: 'MULTAS FGTS',
        percentual: 0.0,
      },

      // EVER PROMO - TEMP-15D
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'INSS',
        percentual: 0.2,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'FAP/SAT',
        percentual: 0.0394,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'SESC',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'SENAC',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'INCRA',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'SEBRAE',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'SALÁRIO EDUCAÇÃO',
        percentual: 0.025,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'FGTS',
        percentual: 0.08,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'RESERVA TRABALHISTA',
        percentual: 0.03,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'FÉRIAS + 1/3 FÉRIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'INSS SOBRE FÉRIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'FGTS SOBRE FÉRIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: '13º SALÁRIO',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'INSS SOBRE 13º SALÁRIO',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'FGTS SOBRE 13º SALÁRIO',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'AVISO PRÉVIO',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'AVISO PRÉVIO ADICIONAL POR ANO (3 DIAS)',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'INCIDÊNCIA SOBRE AVISO PRÉVIO (FÉRIAS E 13º SALÁRIO)',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'INSS SOBRE AVISO E INCIDÊNCIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'FGTS SOBRE AVISO PRÉVIO E INCIDÊNCIAS',
        percentual: 0.0,
      },
      {
        empresa: 'EVER PROMO',
        tipoContrato: 'TEMP-15D',
        nomeEncargo: 'MULTAS FGTS',
        percentual: 0.0,
      },

      // PLUS TRADE MATRIZ - TP
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS',
        percentual: 0.2,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'FAP/SAT',
        percentual: 0.03,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'SESC',
        percentual: 0.015,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'SENAC',
        percentual: 0.01,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'INCRA',
        percentual: 0.002,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'SEBRAE',
        percentual: 0.006,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'SALÁRIO EDUCAÇÃO',
        percentual: 0.025,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS',
        percentual: 0.08,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'RESERVA TRABALHISTA',
        percentual: 0.03,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'FÉRIAS + 1/3 FÉRIAS',
        percentual: 0.1111,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS SOBRE FÉRIAS',
        percentual: 0.032,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS SOBRE FÉRIAS',
        percentual: 0.0089,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: '13º SALÁRIO',
        percentual: 0.0833,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS SOBRE 13º SALÁRIO',
        percentual: 0.024,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS SOBRE 13º SALÁRIO',
        percentual: 0.0067,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'AVISO PRÉVIO',
        percentual: 0.0833,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'AVISO PRÉVIO ADICIONAL POR ANO (3 DIAS)',
        percentual: 0.0083,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'INCIDÊNCIA SOBRE AVISO PRÉVIO (FÉRIAS E 13º SALÁRIO)',
        percentual: 0.0162,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'INSS SOBRE AVISO E INCIDÊNCIAS',
        percentual: 0.0284,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'FGTS SOBRE AVISO PRÉVIO E INCIDÊNCIAS',
        percentual: 0.0086,
      },
      {
        empresa: 'PLUS TRADE MATRIZ',
        tipoContrato: 'TP',
        nomeEncargo: 'MULTAS FGTS',
        percentual: 0.0492,
      },
    ];

    for (const encargo of encargos) {
      try {
        await this.laborChargeProvisionService.create(encargo);
        console.log(
          `✓ Encargo criado: ${encargo.empresa} - ${encargo.tipoContrato} - ${encargo.nomeEncargo}`,
        );
      } catch (error) {
        // Ignorar se já existe
        if (error.status !== 409) {
          console.error(`✗ Erro ao criar encargo: ${error.message}`);
        }
      }
    }
  }

  /**
   * Seed de benefícios regionais (RegionalLaborBenefit)
   * Mapeado da aba "Drive", coluna Q (regiões) e colunas R a AE (benefícios)
   */
  async seedRegionalLaborBenefits(): Promise<void> {
    const beneficios = [
      // SP Capital
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Piso Sindicato Fulltime (8h)',
        valor: 1805.43,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Piso Sindicato Partime (6h)',
        valor: 1477.17,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Piso Sindicato Quartime (4h)',
        valor: 984.78,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Vale Refeição Fulltime (8 Horas)',
        valor: 28.31,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Vale Refeição Fulltime (6 Horas)',
        valor: 23.16,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Vale Alimentação',
        valor: 163.57,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Plano Odontológico',
        valor: 28.31,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'Convênio Médico',
        valor: 25.7,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Capital',
        nomeBeneficio: 'PLR',
        valor: 622.82,
        tipoValor: TipoValorEnum.FIXO,
      },
      //{ regiao: 'SP Capital', nomeBeneficio: 'Dissídio', valor: 0.0, tipoValor: TipoValorEnum.PERCENTUAL },

      // SP Interior
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Piso Sindicato Fulltime (8h)',
        valor: 1805.43,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Piso Sindicato Partime (6h)',
        valor: 1477.17,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Piso Sindicato Quartime (4h)',
        valor: 984.78,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Vale Refeição Fulltime (8 Horas)',
        valor: 28.31,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Vale Refeição Fulltime (6 Horas)',
        valor: 23.16,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Vale Alimentação',
        valor: 163.57,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Plano Odontológico',
        valor: 28.31,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'Convênio Médico',
        valor: 25.7,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'SP Interior',
        nomeBeneficio: 'PLR',
        valor: 622.82,
        tipoValor: TipoValorEnum.FIXO,
      },

      // AC
      {
        regiao: 'AC',
        nomeBeneficio: 'Piso Sindicato Fulltime (8h)',
        valor: 1800.0,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Piso Sindicato Partime (6h)',
        valor: 1472.73,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Piso Sindicato Quartime (4h)',
        valor: 981.82,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Vale Refeição Fulltime (8 Horas)',
        valor: 29.0,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Vale Refeição Fulltime (6 Horas)',
        valor: 23.73,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Vale Alimentação',
        valor: 0.0,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Plano Odontológico',
        valor: 0.0,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'Convênio Médico',
        valor: 0.0,
        tipoValor: TipoValorEnum.FIXO,
      },
      {
        regiao: 'AC',
        nomeBeneficio: 'PLR',
        valor: 632.5,
        tipoValor: TipoValorEnum.FIXO,
      },
    ];

    for (const beneficio of beneficios) {
      try {
        await this.regionalLaborBenefitService.create(beneficio);
        console.log(
          `✓ Benefício criado: ${beneficio.regiao} - ${beneficio.nomeBeneficio}`,
        );
      } catch (error) {
        // Ignorar se já existe
        if (error.status !== 409) {
          console.error(`✗ Erro ao criar benefício: ${error.message}`);
        }
      }
    }
  }

  /**
   * Executar todos os seeds
   */
  async seedAll(): Promise<void> {
    console.log('🌱 Iniciando seed de dados laborais...');

    try {
      await this.seedLaborChargeProvisions();
      console.log('✓ Encargos/Provisões populados com sucesso');
    } catch (error) {
      console.error('✗ Erro ao popular encargos:', error.message);
    }

    try {
      await this.seedRegionalLaborBenefits();
      console.log('✓ Benefícios Regionais populados com sucesso');
    } catch (error) {
      console.error('✗ Erro ao popular benefícios:', error.message);
    }

    console.log('✓ Seed finalizado!');
  }
}
