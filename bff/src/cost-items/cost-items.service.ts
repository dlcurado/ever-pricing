import { Injectable, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CreateCostItemDto } from './dto/create-cost-item.dto';

@Injectable()
export class CostItemsService {
  private readonly backendUrl: string;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    const backendHost = this.configService.get<string>('BACKEND_HOST') || 'localhost';
    const backendPort = this.configService.get<number>('BACKEND_PORT') || 3000;
    this.backendUrl = `http://${backendHost}:${backendPort}`;
  }

  async create(createCostItemDto: CreateCostItemDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.backendUrl}/cost-items`, createCostItemDto).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to create cost item', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAllByProposal(proposalId: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/cost-items/proposal/${proposalId}`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch cost items', HttpStatus.BAD_GATEWAY);
    }
  }

  async findOne(id: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/cost-items/${id}`).pipe(),
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new NotFoundException(`Cost item ${id} not found`);
      }
      throw new HttpException('Cost item not found', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/cost-items`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch cost items', HttpStatus.BAD_GATEWAY);
    }
  }
}

