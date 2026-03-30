import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { lastValueFrom } from 'rxjs';

@Injectable()
export class LaborChargeProvisionsService {
  private readonly backendUrl: string;

  constructor(private readonly httpService: HttpService, private readonly configService: ConfigService) {
    const backendHost = this.configService.get<string>('BACKEND_HOST');
    const backendPort = this.configService.get<number>('BACKEND_PORT');
    this.backendUrl = `http://${backendHost}:${backendPort}`;
  }

  async create(body: any) {
    try {
      const response = await lastValueFrom(this.httpService.post(`${this.backendUrl}/labor-charge-provisions`, body).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to create labor charge provision', HttpStatus.BAD_GATEWAY);
    }
  }

  async findAll() {
    try {
      const response = await lastValueFrom(this.httpService.get(`${this.backendUrl}/labor-charge-provisions`).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to fetch labor charge provisions', HttpStatus.BAD_GATEWAY);
    }
  }

  async findByEmpresaTipoContrato(empresa: string, tipoContrato: string) {
    try {
      const response = await lastValueFrom(
        this.httpService
          .get(`${this.backendUrl}/labor-charge-provisions/by-empresa-tipo-contrato`, {
            params: { empresa, tipoContrato },
          })
          .pipe(),
      );
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to fetch labor charge provisions by empresa/tipoContrato', HttpStatus.BAD_GATEWAY);
    }
  }

  async update(id: string, body: any) {
    try {
      const response = await lastValueFrom(this.httpService.patch(`${this.backendUrl}/labor-charge-provisions/${id}`, body).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to update labor charge provision', HttpStatus.BAD_GATEWAY);
    }
  }

  async softDelete(id: string) {
    try {
      const response = await lastValueFrom(this.httpService.patch(`${this.backendUrl}/labor-charge-provisions/${id}/soft-delete`).pipe());
      return (response as any).data;
    } catch (error) {
      throw new HttpException('Failed to soft-delete labor charge provision', HttpStatus.BAD_GATEWAY);
    }
  }
}
