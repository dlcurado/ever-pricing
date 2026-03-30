import { PartialType } from '@nestjs/mapped-types';
import { CreateMonthlyLaborAllocationDto } from './create-monthly-labor-allocation.dto';
import { IsNumber, IsOptional, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateMonthlyLaborAllocationDto extends PartialType(
  CreateMonthlyLaborAllocationDto,
) {
  @Type(() => Number)
  @IsNumber({ allowInfinity: false, allowNaN: false })
  @Min(0)
  @IsOptional()
  headCount?: number;
}
