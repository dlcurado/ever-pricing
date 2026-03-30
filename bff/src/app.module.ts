import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ClientsModule } from './clients/clients.module';
import { ProposalsModule } from './proposals/proposals.module';
import { CostItemsModule } from './cost-items/cost-items.module';
import { LaborParametersModule } from './labor-parameters/labor-parameters.module';
import { MonthlyLaborAllocationsModule } from './monthly-labor-allocations/monthly-labor-allocations.module';
import { ParametersModule } from './parameters/parameters.module';
import { LaborChargeProvisionsModule } from './labor-charge-provisions/labor-charge-provisions.module';
import { RegionalLaborBenefitsModule } from './regional-labor-benefits/regional-labor-benefits.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ClientsModule,
    ProposalsModule,
    CostItemsModule,
    LaborParametersModule,
    MonthlyLaborAllocationsModule,
    ParametersModule,
    LaborChargeProvisionsModule,
    RegionalLaborBenefitsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [AppService],
})
export class AppModule {}

