// src/monthly-labor-allocations/dto/create-monthly-labor-allocation.dto.ts
import { IsString, IsNumber, IsUUID, IsNotEmpty, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMonthlyLaborAllocationDto {
  @IsUUID()
  @IsNotEmpty()
  proposalId: string; // ID da proposta à qual esta alocação pertence

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  @Min(1)
  @IsNotEmpty()
  month: number; // Mês da alocação (ex: 1 para o primeiro mês do contrato)

  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  @Min(0)
  @IsNotEmpty()
  headCount: number; // Quantidade de pessoas alocadas neste mês

  @IsString()
  @IsNotEmpty()
  region: string; // Região associada à alocação (ex: SUL, SUDESTE)
}
