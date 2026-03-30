import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsEnum,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum TipoValorEnum {
  PERCENTUAL = 'PERCENTUAL',
  FIXO = 'FIXO',
}

export class CreateRegionalLaborBenefitDto {
  @IsString()
  regiao: string;

  @IsString()
  nomeBeneficio: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  valor: number;

  @IsEnum(TipoValorEnum)
  tipoValor: 'PERCENTUAL' | 'FIXO';

  @IsBoolean()
  @IsOptional()
  ativo?: boolean;
}

export class UpdateRegionalLaborBenefitDto {
  @IsString()
  @IsOptional()
  regiao?: string;

  @IsString()
  @IsOptional()
  nomeBeneficio?: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @Min(0)
  @IsOptional()
  valor?: number;

  @IsEnum(TipoValorEnum)
  @IsOptional()
  tipoValor?: 'PERCENTUAL' | 'FIXO';

  @IsBoolean()
  @IsOptional()
  ativo?: boolean;
}
