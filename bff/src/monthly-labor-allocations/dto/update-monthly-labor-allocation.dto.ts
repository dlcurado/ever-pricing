// src/monthly-labor-allocations/dto/update-monthly-labor-allocation.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateMonthlyLaborAllocationDto } from './create-monthly-labor-allocation.dto';

export class UpdateMonthlyLaborAllocationDto extends PartialType(CreateMonthlyLaborAllocationDto) {}

