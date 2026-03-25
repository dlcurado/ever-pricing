import { PartialType } from '@nestjs/mapped-types';
import { CreateMonthlyLaborAllocationDto } from './create-monthly-labor-allocation.dto';
import { IsNumber, IsOptional } from 'class-validator';

export class UpdateMonthlyLaborAllocationDto extends PartialType(CreateMonthlyLaborAllocationDto) {
  @IsNumber()
  @IsOptional()
  headCount?: number;
}
