import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { handleAxiosError } from '../utils/error';
import { CreateIntentDto } from './dto/create-intent.dto';
import { IntentResponseDto } from './dto/intent.dto';
import { GateClient } from 'src/gate/gate.client';
import { AppConfigService } from '../app-config/app-config.service';
import { ExecuteIntentParams } from '../types/intent.type';
import { PaymentMethod } from 'src/enums/payment-method';

@Injectable()
export class IntentService {
  constructor(private readonly gateClient: GateClient, private readonly appConfigService: AppConfigService) { }

  async create(
    createIntentDto: CreateIntentDto
  ): Promise<IntentResponseDto> {
    try {
      const result = await this.gateClient.createPurchase({
        client: createIntentDto.client,
        purchase: { products: createIntentDto.purchase, currency: createIntentDto.currency },
        brand_id: this.appConfigService.gateBrandId,
        success_redirect: createIntentDto.successRedirect,
        failure_redirect: createIntentDto.failureRedirect,
      });

      return plainToInstance(IntentResponseDto, result, { excludeExtraneousValues: true });
    } catch (error: unknown) {
      handleAxiosError(error);
    }
  }

  async get(id: string): Promise<IntentResponseDto> {
    try {
      const result = await this.gateClient.getPurchase(id);

      return plainToInstance(IntentResponseDto, result, { excludeExtraneousValues: true });
    } catch (error: unknown) {
      handleAxiosError(error);
    }
  }

  async execute(directPostUrl: string, paymentData: ExecuteIntentParams): Promise<{ status: string }> {
    try {
      if (paymentData.paymentMethod !== PaymentMethod.S2S) {
        throw new BadRequestException('Invalid payment method');
      }

      const result = await this.gateClient.processS2SPayment(directPostUrl, {
        cardholder_name: paymentData.cardholderName,
        card_number: paymentData.cardNumber,
        expires: paymentData.expires,
        cvc: paymentData.cvc,
        remote_ip: paymentData.remoteIp,
        user_agent: paymentData.userAgent,
      });
      return result;
    } catch (error: unknown) {
      handleAxiosError(error);
    }
  }
}
