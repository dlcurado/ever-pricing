import { Controller, Post } from '@nestjs/common';
import { LaborSeedService } from './labor-seed.service';

@Controller('seeds')
export class SeedsController {
  constructor(private readonly laborSeedService: LaborSeedService) {}

  @Post('labor-data')
  async seedLaborData() {
    await this.laborSeedService.seedAll();
    return {
      message: 'Labor data seeding completed successfully',
      timestamp: new Date().toISOString(),
    };
  }

  @Post('labor-charges')
  async seedLaborCharges() {
    await this.laborSeedService.seedLaborChargeProvisions();
    return {
      message: 'Labor charge provisions seeded successfully',
      timestamp: new Date().toISOString(),
    };
  }

  @Post('regional-benefits')
  async seedRegionalBenefits() {
    await this.laborSeedService.seedRegionalLaborBenefits();
    return {
      message: 'Regional labor benefits seeded successfully',
      timestamp: new Date().toISOString(),
    };
  }
}
