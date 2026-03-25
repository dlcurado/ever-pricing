import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParametersController } from './parameters.controller';
import { ParametersService } from './parameters.service';
import { ProposalParameters } from './entities/proposal-parameters.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProposalParameters])],
  controllers: [ParametersController],
  providers: [ParametersService],
  exports: [TypeOrmModule, ParametersService],
})
export class ParametersModule {}
