import { AppConfig } from '../types/app-config.type';
import { LogLevel } from '../enums/log-level';

export const config = (): AppConfig => ({
  port: parseInt(process.env.PORT || '3001', 10),
  nodeEnv: process.env.NODE_ENV || 'development',
  apiPrefix: process.env.API_PREFIX || 'api/v1',
  logLevel: process.env.LOG_LEVEL || LogLevel.Info,

  gate: {
    apiUrl: process.env.GATE_API_URL || '',
    apiKey: process.env.GATE_API_KEY || '',
    s2sToken: process.env.GATE_S2S_TOKEN || '',
    brandId: process.env.GATE_BRAND_ID || '',
  },

  security: {
    rateLimitTtl: parseInt(process.env.RATE_LIMIT_TTL || '60', 10),
    rateLimitLimit: parseInt(process.env.RATE_LIMIT_LIMIT || '100', 10),
  },
});
