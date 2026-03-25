import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule } from './clients/clients.module';
import { ProposalsModule } from './proposals/proposals.module';
import { ParametersModule } from './parameters/parameters.module';
import { CostItemsModule } from './cost-items/cost-items.module';
import { LaborParametersModule } from './labor-parameters/labor-parameters.module';
import { MonthlyLaborAllocationsModule } from './monthly-labor-allocations/monthly-labor-allocations.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DB_HOST', 'localhost'),
        port: configService.get('DB_PORT', 5432),
        username: configService.get('DB_USER', 'postgres'),
        password: configService.get('DB_PASSWORD', 'password'),
        database: configService.get('DB_NAME', 'postgres'),
        autoLoadEntities: true,
        synchronize: true, // false in prod
      }),
      inject: [ConfigService],
    }),
    ClientsModule,
    ProposalsModule,
    ParametersModule,
    CostItemsModule,
    LaborParametersModule,
    MonthlyLaborAllocationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
