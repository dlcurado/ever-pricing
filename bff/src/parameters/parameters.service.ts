import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CreateParametersDto } from './dto/create-parameters.dto';

@Injectable()
export class ParametersService {
  private readonly backendUrl: string;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    const backendHost = this.configService.get<string>('BACKEND_HOST') || 'localhost';
    const backendPort = this.configService.get<number>('BACKEND_PORT') || 3000;
    this.backendUrl = `http://${backendHost}:${backendPort}`;
  }

  async create(dto: CreateParametersDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.backendUrl}/parameters`, dto).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to create parameters', HttpStatus.BAD_GATEWAY);
    }
  }

  async findActiveByProposal(proposalId: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/parameters/proposal/${proposalId}/active`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch active parameters', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAllByProposal(proposalId: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/parameters/proposal/${proposalId}/all`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch parameters', HttpStatus.BAD_GATEWAY);
    }
  }
}

