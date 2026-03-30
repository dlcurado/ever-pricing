import { PartialType } from '@nestjs/mapped-types';
import { CreateLaborCostParameterDto } from './create-labor-cost-parameter.dto';

export class UpdateLaborCostParameterDto extends PartialType(
  CreateLaborCostParameterDto,
) {}
