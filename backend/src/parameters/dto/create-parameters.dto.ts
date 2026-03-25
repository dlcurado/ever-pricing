import {
  IsString,
  IsNumber,
  IsUUID,
  IsNotEmpty,
  IsOptional,
  Min,
} from 'class-validator';

export class CreateParametersDto {
  @IsUUID()
  @IsNotEmpty()
  proposalId: string;
  
  @IsNumber()
  @IsNotEmpty()
  fee: number;

  @IsNumber()
  @IsNotEmpty()
  reservaTrabalhista: number;

  @IsNumber()
  @IsNotEmpty()
  iss: number;

  @IsNumber()
  @IsNotEmpty()
  ddlDias: number;

  @IsNumber()
  @IsNotEmpty()
  taxaFinanceiraMensal: number;
}
