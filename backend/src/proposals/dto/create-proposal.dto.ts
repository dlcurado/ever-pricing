import {
  IsString,
  IsNumber,
  IsUUID,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class CreateProposalDto {
  @IsUUID()
  @IsNotEmpty()
  clientId: string;

  @IsString()
  @IsNotEmpty()
  empresa: string;

  @IsString()
  @IsNotEmpty()
  revisao: string;

  @IsString()
  @IsOptional()
  cenario?: string;

  @IsString()
  @IsOptional()
  status?: string;

  @IsString()
  @IsNotEmpty()
  tipoContrato: string;

  @IsNumber()
  @IsNotEmpty()
  tempoContratoMeses: number;
}
