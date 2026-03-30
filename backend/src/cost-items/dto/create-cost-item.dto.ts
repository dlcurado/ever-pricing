import {
  IsString,
  IsNumber,
  IsUUID,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum TipoValorEnum {
  PERCENTUAL = 'PERCENTUAL',
  FIXO = 'FIXO',
}

export class CreateCostItemDto {
  @IsUUID()
  @IsNotEmpty()
  proposalId: string;

  @IsString()
  @IsNotEmpty()
  categoria: string;

  @IsString()
  @IsNotEmpty()
  descricao: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @IsOptional()
  precoVenda?: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @IsOptional()
  custoReal?: number;

  @IsEnum(TipoValorEnum)
  @IsOptional()
  tipoValor?: 'PERCENTUAL' | 'FIXO';

  /*
  @IsNumber()
  @IsOptional()
  quantidade?: number;

  @IsString()
  @IsOptional()
  unidade?: string;
  */
}
