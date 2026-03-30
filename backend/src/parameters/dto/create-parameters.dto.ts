import { IsUUID, IsNotEmpty, Min, Max, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateParametersDto {
  @IsUUID()
  @IsNotEmpty()
  proposalId: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsNotEmpty()
  @Min(0)
  @Max(1)
  fee: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsNotEmpty()
  @Min(0)
  @Max(1)
  reservaTrabalhista: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsNotEmpty()
  @Min(0)
  @Max(1)
  iss: number;

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  @IsNotEmpty()
  @Min(0)
  ddlDias: number;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 4 })
  @IsNotEmpty()
  @Min(0)
  @Max(1)
  taxaFinanceiraMensal: number;
}
