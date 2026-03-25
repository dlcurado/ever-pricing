import {
  IsString,
  IsNumber,
  IsNotEmpty,
  IsOptional,
  Min,
} from 'class-validator';

export class CreateLaborCostParameterDto {
  @IsString()
  @IsNotEmpty()
  regiao: string;

  @IsString()
  @IsNotEmpty()
  empresa: string;

  @IsString()
  @IsNotEmpty()
  tipoContrato: string;

  @IsNumber()
  @Min(0)
  salarioBase: number;

  @IsNumber()
  @Min(0)
  encargosSociaisPercentual: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  beneficioSaudeValor?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  beneficioVRVAValor?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  seguroVidaValor?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  valeTransporteValor?: number;
}
