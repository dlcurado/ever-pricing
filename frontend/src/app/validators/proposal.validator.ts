/**
 * Validadores usando class-validator (se você usar validação no frontend)
 * Instale: pnpm add class-validator class-transformer
 */

import { 
  IsString, 
  IsNumber, 
  IsEnum, 
  IsOptional, 
  IsDate,
  Min,
  Max,
  Length,
  ValidateNested,
  IsPositive,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ProposalStatus, ProposalType, ContractType } from '../types/proposal';

export class DiscountBreakdownDto {
  @IsNumber()
  @Min(0)
  projectSupport: number;

  @IsNumber()
  @Min(0)
  terminationSubsidy: number;

  @IsNumber()
  @Min(0)
  taxes: number;
}

export class CreateProposalDto {
  @IsString()
  @Length(3, 100)
  code: string;

  @IsString()
  @Length(2, 200)
  client: string;

  @IsString()
  clientOrigin: string;

  @IsString()
  currentProvider: string;

  @IsEnum(ProposalType)
  type: ProposalType;

  @IsOptional()
  @IsString()
  bidDate?: string;

  @IsOptional()
  @IsString()
  sendDate?: string;

  @IsString()
  @Length(3, 100)
  executive: string;

  @IsNumber()
  @Min(0)
  @Max(365)
  paymentTerm: number;

  @IsNumber()
  @Min(0)
  commercialDiscount: number;

  @ValidateNested()
  @Type(() => DiscountBreakdownDto)
  discountBreakdown: DiscountBreakdownDto;

  @IsNumber()
  @IsPositive()
  investment12m: number;

  @IsNumber()
  @IsPositive()
  investment24m: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  grossMargin12m: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  ebitda12m: number;

  @IsEnum(ProposalStatus)
  status: ProposalStatus;

  @IsOptional()
  @IsString()
  observations?: string;
}

export class UpdateProposalDto {
  @IsOptional()
  @IsString()
  @Length(3, 100)
  code?: string;

  @IsOptional()
  @IsString()
  @Length(2, 200)
  client?: string;

  @IsOptional()
  @IsEnum(ProposalStatus)
  status?: ProposalStatus;

  @IsOptional()
  @IsNumber()
  @Min(0)
  commercialDiscount?: number;

  @IsOptional()
  @IsString()
  observations?: string;
}

export class UpdateProposalStatusDto {
  @IsEnum(ProposalStatus)
  status: ProposalStatus;
}

/**
 * Função helper para validar objetos
 */
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

export async function validateProposal(data: any, DtoClass: any): Promise<{
  isValid: boolean;
  errors: string[];
}> {
  const dto = plainToClass(DtoClass, data);
  const errors = await validate(dto);

  if (errors.length > 0) {
    return {
      isValid: false,
      errors: errors.flatMap(error => 
        Object.values(error.constraints || {})
      ),
    };
  }

  return {
    isValid: true,
    errors: [],
  };
}

/**
 * Exemplo de uso em um componente:
 * 
 * import { validateProposal, CreateProposalDto } from './validators/proposal.validator';
 * 
 * const handleSubmit = async (formData: any) => {
 *   const validation = await validateProposal(formData, CreateProposalDto);
 *   
 *   if (!validation.isValid) {
 *     alert(validation.errors.join('\n'));
 *     return;
 *   }
 *   
 *   // Enviar para API
 *   createProposal(formData);
 * };
 */
