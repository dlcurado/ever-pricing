import { Injectable, HttpException, HttpStatus, NotFoundException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CreateLaborCostParameterDto } from './dto/create-labor-cost-parameter.dto';
import { UpdateLaborCostParameterDto } from './dto/update-labor-cost-parameter.dto';

@Injectable()
export class LaborParametersService {
  private readonly backendUrl: string;

  constructor(
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    const backendHost = this.configService.get<string>('BACKEND_HOST') || 'localhost';
    const backendPort = this.configService.get<number>('BACKEND_PORT') || 3000;
    this.backendUrl = `http://${backendHost}:${backendPort}`;
  }

  async create(createLaborCostParameterDto: CreateLaborCostParameterDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.backendUrl}/labor-parameters`, createLaborCostParameterDto).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to create labor parameter', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/labor-parameters`).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to fetch labor parameters', HttpStatus.BAD_GATEWAY);
    }
  }

  async findOne(id: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/labor-parameters/${id}`).pipe(),
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new NotFoundException(`Labor parameter ${id} not found`);
      }
      throw new HttpException('Labor parameter not found', HttpStatus.BAD_GATEWAY);
    }
  }

  async update(id: string, updateLaborCostParameterDto: UpdateLaborCostParameterDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.patch(`${this.backendUrl}/labor-parameters/${id}`, updateLaborCostParameterDto).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Failed to update labor parameter', HttpStatus.BAD_GATEWAY);
    }
  }

  async remove(id: string) {
    try {
      await lastValueFrom(
        this.httpService.delete(`${this.backendUrl}/labor-parameters/${id}`).pipe(),
      );
      return { message: 'Labor parameter deleted' };
    } catch (error) {
      throw new HttpException('Failed to delete labor parameter', HttpStatus.BAD_GATEWAY);
    }
  }

  // Mirror special method
  async findActiveByKeys(regiao: string, empresa: string, tipoContrato: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/labor-parameters/active`, {
          params: { regiao, empresa, tipoContrato }
        }).pipe(),
      );
      return response.data;
    } catch (error) {
      throw new HttpException('Active labor parameter not found', HttpStatus.BAD_GATEWAY);
    }
  }
}

