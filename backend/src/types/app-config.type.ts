export interface AppConfig {
  port: number;
  nodeEnv: string;
  apiPrefix: string;
  logLevel: string;

  gate: {
    apiUrl: string;
    apiKey: string;
    s2sToken: string;
    brandId: string;
  };

  security: {
    rateLimitTtl: number;
    rateLimitLimit: number;
  };
}
