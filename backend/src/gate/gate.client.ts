import { Injectable, Logger } from '@nestjs/common';
import axios, { AxiosInstance, AxiosError } from 'axios';
import axiosRetry from 'axios-retry';
import { GateCreatePurchaseRequest, GatePurchaseResponse, GateS2SRequest, Gate3DSCallbackResponse } from '../types/gate.type';
import { handleAxiosError } from '../utils/error';
import { maskSensitiveData } from '../utils/mask-sensitive-data';
import { maskCardNumber } from '../utils/mask-card-number';
import { AppConfigService } from '../app-config/app-config.service';

const maskHeaders = [
  { name: 'Authorization', maskRule: () => 'Bearer ***' },
  { name: 'authorization', maskRule: () => 'Bearer ***' },
];

export interface GateS2SResponse {
  status: 'executed' | 'authorized' | 'pending' | 'error' | '3DS_required';
  Method?: 'GET' | 'POST';
  PaReq?: string;
  MD?: string;
  URL?: string;
  callback_url?: string;
  [key: string]: any;
}

@Injectable()
export class GateClient {
  private readonly logger = new Logger(GateClient.name);
  private readonly client: AxiosInstance;
  private readonly apiUrl: string;
  private readonly apiKey: string;
  private readonly s2sToken: string;

  constructor(private readonly appConfigService: AppConfigService) {
    this.apiUrl = this.appConfigService.gateApiUrl;
    this.apiKey = this.appConfigService.gateApiKey;
    this.s2sToken = this.appConfigService.gateS2sToken;

    this.client = axios.create({
      baseURL: this.apiUrl,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
    });

    this.client.interceptors.request.use((config) => {
      const maskedHeaders = maskSensitiveData(config.headers, maskHeaders);
      const maskedData = config.data ? maskSensitiveData(config.data, [
        { name: 'expires', maskRule: () => '**/**' },
        { name: 'cardholder_name', maskRule: () => '***' },
        { name: 'card_number', maskRule: maskCardNumber },
        { name: 'cvc', maskRule: () => '***' },
      ]) : config.data;

      this.logger.log(
        `[Gate Request]: ${config.method} ${config.url} \n [Headers]: ${JSON.stringify(maskedHeaders)} \n [Body]: ${JSON.stringify(maskedData)}`,
      );
      return config;
    });

    this.client.interceptors.response.use(
      (response) => {
        this.logger.log(
          `[Gate Response]: ${response.status} \n [Body]: ${JSON.stringify(response.data)}`,
        );
        return response;
      },
      (error) => {
        const axiosError = error as AxiosError;
        const maskedHeaders = maskSensitiveData(axiosError.config?.headers || {}, maskHeaders);
        this.logger.error(
          `[Gate Response Error]: ${axiosError.config?.method} ${axiosError.config?.url} \n [Headers]: ${JSON.stringify(maskedHeaders)} \n [Body]: ${JSON.stringify(axiosError.config?.data)}`,
        );
        throw error;
      },
    );

    axiosRetry(this.client, {
      retries: 3,
      retryDelay: (retryCount) => {
        return Math.pow(2, retryCount) * 1000;
      },
      retryCondition: (error) => {
        return axiosRetry.isNetworkOrIdempotentRequestError(error) ||
          !!(error.response?.status && error.response.status >= 500 && error.response.status < 600);
      },
      onRetry: (retryCount, error) => {
        this.logger.warn(`Retry attempt ${retryCount} for Gate API: ${error.message}`);
      },
    });
  }

  async createPurchase(purchaseData: GateCreatePurchaseRequest): Promise<GatePurchaseResponse> {
    this.logger.log(`Creating purchase in Gate API`);

    try {
      const response = await this.client.post('/purchases/', purchaseData,);

      this.logger.log(`Purchase created successfully in Gate API: ${response.data.id}`);
      return response.data;

    } catch (error) {
      this.handleGateError(error, 'createPurchase');
    }
  }

  async getPurchase(purchaseId: string): Promise<GatePurchaseResponse> {
    this.logger.log(`Getting ${purchaseId} purchase in Gate API`);

    try {
      const response = await this.client.get(`/purchases/${purchaseId}/`);

      this.logger.log(`Purchase ${purchaseId} found successfully in Gate API`);
      return response.data;

    } catch (error) {
      this.handleGateError(error, 'getPurchase');
    }
  }


  async processS2SPayment(directPostUrl: string, paymentData: GateS2SRequest): Promise<GateS2SResponse> {
    this.logger.log(`Processing S2S payment for order`);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.s2sToken}`,
      };

      const s2sUrl = `${directPostUrl}?s2s=true`;
      const response = await this.client.post(s2sUrl, paymentData, { headers });

      this.logger.log(`S2S payment processed successfully: ${response.status}`);
      return response.data;

    } catch (error) {
      this.handleGateError(error, 'processS2SPayment');
    }
  }

  public async process3DSCallback(callbackUrl: string, body: { MD: string; PaRes: string }): Promise<Gate3DSCallbackResponse> {
    this.logger.log(`Processing 3DS callback for order`);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/x-www-form-urlencoded',
      };

      const response = await this.client.post(callbackUrl, body, { headers });

      this.logger.log(`3DS callback processed successfully: ${response.status}`);
      return response.data;

    } catch (error) {
      this.handleGateError(error, 'process3DSCallback');
    }
  }

  private handleGateError(error: any, operation: string): never {
    this.logger.error(`Gate API error in ${operation}`);
    handleAxiosError(error);
  }
}
