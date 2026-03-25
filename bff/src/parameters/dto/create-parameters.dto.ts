import { IsString, IsNumber, IsNotEmpty, Min } from 'class-validator';

export class CreateParametersDto {
  @IsString()
  @IsNotEmpty()
  proposalId: string;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  fee: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  reservaTrabalhista: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  iss: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  ddlDias: number;

  @IsNumber()
  @Min(0)
  @IsNotEmpty()
  taxaFinanceiraMensal: number;
}

