import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  Min,
  Max,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateLaborChargeProvisionDto {
  @IsString()
  empresa: string;

  @IsString()
  tipoContrato: string;

  @IsString()
  nomeEncargo: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(1)
  percentual: number;

  @IsBoolean()
  @IsOptional()
  ativo?: boolean;
}

export class UpdateLaborChargeProvisionDto {
  @IsString()
  @IsOptional()
  empresa?: string;

  @IsString()
  @IsOptional()
  tipoContrato?: string;

  @IsString()
  @IsOptional()
  nomeEncargo?: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @Max(1)
  @IsOptional()
  percentual?: number;

  @IsBoolean()
  @IsOptional()
  ativo?: boolean;
}
