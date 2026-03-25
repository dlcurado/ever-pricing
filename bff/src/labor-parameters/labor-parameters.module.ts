import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { LaborParametersController } from './labor-parameters.controller';
import { LaborParametersService } from './labor-parameters.service';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [LaborParametersController],
  providers: [LaborParametersService],
  exports: [LaborParametersService],
})
export class LaborParametersModule {}

