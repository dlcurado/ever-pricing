import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class RegionalLaborBenefitsService {
  private readonly backendUrl: string;

  constructor(private readonly httpService: HttpService, private readonly configService: ConfigService) {
    const backendHost = this.configService.get<string>('BACKEND_HOST');
    const backendPort = this.configService.get<number>('BACKEND_PORT');
    this.backendUrl = `http://${backendHost}:${backendPort}`;
  }

  async create(body: any) {
    try {
      const response = await lastValueFrom(this.httpService.post(`${this.backendUrl}/regional-labor-benefits`, body).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to create regional labor benefit', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(this.httpService.get(`${this.backendUrl}/regional-labor-benefits`).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to fetch regional labor benefits', HttpStatus.BAD_GATEWAY);
    }
  }

  async findByRegiao(regiao: string) {
    try {
      const response = await lastValueFrom(this.httpService.get(`${this.backendUrl}/regional-labor-benefits/by-regiao/${regiao}`).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to fetch regional labor benefits by regiao', HttpStatus.BAD_GATEWAY);
    }
  }

  async update(id: string, body: any) {
    try {
      const response = await lastValueFrom(this.httpService.patch(`${this.backendUrl}/regional-labor-benefits/${id}`, body).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to update regional labor benefit', HttpStatus.BAD_GATEWAY);
    }
  }

  async softDelete(id: string) {
    try {
      const response = await lastValueFrom(this.httpService.patch(`${this.backendUrl}/regional-labor-benefits/${id}/soft-delete`).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to soft-delete regional labor benefit', HttpStatus.BAD_GATEWAY);
    }
  }
}
