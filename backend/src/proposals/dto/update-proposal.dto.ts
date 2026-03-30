import {
  IsString,
  IsNumber,
  IsOptional,
} from 'class-validator';

export class UpdateProposalDto {
  @IsString()
  @IsOptional()
  empresa: string;

  @IsString()
  @IsOptional()
  cenario?: string;

  @IsString()
  @IsOptional()
  status?: string;

  @IsString()
  @IsOptional()
  tipoContrato: string;

  @IsNumber()
  @IsOptional()
  tempoContratoMeses: number;
}
