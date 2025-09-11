import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from '../types/app-config.type';
import { LogLevel } from '../enums/log-level';

@Injectable()
export class AppConfigService {
  constructor(
    private readonly configService: ConfigService<AppConfig>,
  ) { }

  get port(): number {
    return this.configService.get('port', { infer: true })!;
  }

  get apiPrefix(): string {
    return this.configService.get('apiPrefix', { infer: true }) || 'api/v1';
  }

  get logLevel(): LogLevel {
    return this.configService.get('logLevel', LogLevel.Info, { infer: true })!;
  }

  get nodeEnv(): string {
    return this.configService.get('nodeEnv', { infer: true })!;
  }

  get gateApiUrl(): string {
    return this.configService.get('gate.apiUrl', { infer: true })!;
  }

  get gateApiKey(): string {
    return this.configService.get('gate.apiKey', { infer: true })!;
  }

  get gateS2sToken(): string {
    return this.configService.get('gate.s2sToken', { infer: true })!;
  }

  get gateBrandId(): string {
    return this.configService.get('gate.brandId', { infer: true })!;
  }

  get rateLimitTtl(): number {
    return this.configService.get('security.rateLimitTtl', { infer: true }) || 60;
  }

  get rateLimitLimit(): number {
    return this.configService.get('security.rateLimitLimit', { infer: true }) || 100;
  }
}
