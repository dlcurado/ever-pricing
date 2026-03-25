import { Injectable, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CreateMonthlyLaborAllocationDto } from './dto/create-monthly-labor-allocation.dto';
import { UpdateMonthlyLaborAllocationDto } from './dto/update-monthly-labor-allocation.dto';

@Injectable()
export class MonthlyLaborAllocationsService {
  private readonly backendUrl: string;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    const backendHost = this.configService.get<string>('BACKEND_HOST') || 'localhost';
    const backendPort = this.configService.get<number>('BACKEND_PORT') || 3000;
    this.backendUrl = `http://${backendHost}:${backendPort}`;
  }

  async create(createMonthlyLaborAllocationDto: CreateMonthlyLaborAllocationDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.backendUrl}/monthly-labor-allocations`, createMonthlyLaborAllocationDto).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to create monthly labor allocation', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/monthly-labor-allocations`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch monthly labor allocations', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAllByProposal(proposalId: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/monthly-labor-allocations/proposal/${proposalId}`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch monthly labor allocations by proposal', HttpStatus.BAD_GATEWAY);
    }
  }

  async findByProposalAndMonth(proposalId: string, month: number) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/monthly-labor-allocations/proposal/${proposalId}/month/${month}`).pipe(),
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }
      throw new HttpException('Failed to fetch monthly labor allocation', HttpStatus.BAD_GATEWAY);
    }
  }

  async update(id: string, updateMonthlyLaborAllocationDto: UpdateMonthlyLaborAllocationDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.patch(`${this.backendUrl}/monthly-labor-allocations/${id}`, updateMonthlyLaborAllocationDto).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to update monthly labor allocation', HttpStatus.BAD_GATEWAY);
    }
  }

  async remove(id: string) {
    try {
      await lastValueFrom(
        this.httpService.delete(`${this.backendUrl}/monthly-labor-allocations/${id}`).pipe(),
      );
      return;
    } catch (error) {
      throw new HttpException('Failed to delete monthly labor allocation', HttpStatus.BAD_GATEWAY);
    }
  }
}

