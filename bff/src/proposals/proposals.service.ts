import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { HttpException, HttpStatus } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class ProposalsService {
  private readonly backendUrl: string;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    const backendHost = this.configService.get<string>('BACKEND_HOST');
    const backendPort = this.configService.get<number>('BACKEND_PORT');
    this.backendUrl = `http://${backendHost}:${backendPort}`;
    console.log(`BFF will connect to Backend at: ${this.backendUrl}`); // Para debug
  }

  async create(body: any) {
    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.backendUrl}/proposals`, body).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to create proposal', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/proposals`).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to fetch proposals', HttpStatus.BAD_GATEWAY);
    }
  }

  async findOne(id: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/proposals/${id}`).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Proposal not found', HttpStatus.NOT_FOUND);
    }
  }

  async findByClient(clientId: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/proposals/client/${clientId}`).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Proposal by this Client not found', HttpStatus.NOT_FOUND);
    }
  }

  async calculate(id: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/proposals/${id}/calculate`).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Calculation failed', HttpStatus.BAD_GATEWAY);
    }
  }

  async calculateFull(id: string) {
    try {
      const [proposalRes, paramsRes, allocationsRes, costItemsRes, calcRes] = await Promise.all([
        lastValueFrom(this.httpService.get(`${this.backendUrl}/proposals/${id}`).pipe()),
        lastValueFrom(this.httpService.get(`${this.backendUrl}/parameters/proposal/${id}/active`).pipe()),
        lastValueFrom(this.httpService.get(`${this.backendUrl}/monthly-labor-allocations/proposal/${id}`).pipe()),
        lastValueFrom(this.httpService.get(`${this.backendUrl}/cost-items/proposal/${id}`).pipe()),
        lastValueFrom(this.httpService.get(`${this.backendUrl}/proposals/${id}/calculate`).pipe()),
      ]);

      return {
        proposal: (proposalRes as any).data,
        parameters: (paramsRes as any).data,
        monthlyLaborAllocations: (allocationsRes as any).data,
        costItems: (costItemsRes as any).data,
        calculation: (calcRes as any).data,
      };
    } catch (error) {
      throw new HttpException('Failed to fetch consolidated proposal data', HttpStatus.BAD_GATEWAY);
    }
  }

  async update(id: string, body: any) {
    try {
      const response = await lastValueFrom(
        this.httpService.put(`${this.backendUrl}/proposals/${id}`, body).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to update proposal', HttpStatus.BAD_GATEWAY);
    }
  }

  async remove(id: string) {
    try {
      await lastValueFrom(
        this.httpService.delete(`${this.backendUrl}/proposals/${id}`).pipe(),
      );
      return { message: 'Proposal deleted' };
    } catch (error) {
      throw new HttpException('Failed to delete proposal', HttpStatus.BAD_GATEWAY);
    }
  }
}
