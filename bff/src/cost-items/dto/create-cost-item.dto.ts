import {
  IsString,
  IsNumber,
  IsUUID,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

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

  @IsNumber()
  @IsOptional()
  precoVenda?: number;

  @IsNumber()
  @IsOptional()
  custoReal?: number;

  @IsNumber()
  @IsOptional()
  quantidade?: number;

  @IsString()
  @IsOptional()
  unidade?: string;
}

