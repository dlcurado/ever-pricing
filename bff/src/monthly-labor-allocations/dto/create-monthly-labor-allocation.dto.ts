// src/monthly-labor-allocations/dto/create-monthly-labor-allocation.dto.ts
import { IsString, IsNumber, IsUUID, IsNotEmpty } from 'class-validator';

export class CreateMonthlyLaborAllocationDto {
  @IsUUID()
  @IsNotEmpty()
  proposalId: string; // ID da proposta à qual esta alocação pertence

  @IsNumber()
  @IsNotEmpty()
  month: number; // Mês da alocação (ex: 1 para o primeiro mês do contrato)

  @IsNumber()
  @IsNotEmpty()
  headCount: number; // Quantidade de pessoas alocadas neste mês

  @IsString()
  @IsNotEmpty()
  region: string; // Região associada à alocação (ex: SUL, SUDESTE)
}

