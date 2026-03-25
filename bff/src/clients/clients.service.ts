import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

@Injectable()
export class ClientsService {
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

  async create(createClientDto: CreateClientDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.backendUrl}/clients`, createClientDto).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to create client', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/clients`).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to fetch clients', HttpStatus.BAD_GATEWAY);
    }
  }

  async findOne(id: string) {
    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.backendUrl}/clients/${id}`).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Client not found', HttpStatus.NOT_FOUND);
    }
  }

  async update(id: string, updateClientDto: UpdateClientDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.put(`${this.backendUrl}/clients/${id}`, updateClientDto).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to update client', HttpStatus.BAD_GATEWAY);
    }
  }

  async patch(id: string, updateClientDto: UpdateClientDto) {
    try {
      const response = await lastValueFrom(
        this.httpService.patch(`${this.backendUrl}/clients/${id}`, updateClientDto).pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to patch client', HttpStatus.BAD_GATEWAY);
    }
  }

  async remove(id: string) {
    try {
      await lastValueFrom(
        this.httpService.delete(`${this.backendUrl}/clients/${id}`).pipe(),
      );
      return { message: 'Client deleted' };
    } catch (error) {
      throw new HttpException('Failed to delete client', HttpStatus.BAD_GATEWAY);
    }
  }
}
