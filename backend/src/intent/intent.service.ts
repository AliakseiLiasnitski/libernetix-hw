import { BadRequestException, Injectable } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { CreateIntentDto } from './dto/create-intent.dto';
import { IntentResponseDto } from './dto/intent.dto';
import { Handle3DSCallbacBodyDto } from './dto/hendle-3ds-callback.dto';
import { GateClient } from 'src/gate/gate.client';
import { AppConfigService } from '../app-config/app-config.service';
import { ExecuteIntentParams } from '../types/intent.type';
import { PaymentMethod } from 'src/enums/payment-method';
import { Gate3DSCallbackResponse } from 'src/types/gate.type';

@Injectable()
export class IntentService {
  constructor(private readonly gateClient: GateClient, private readonly appConfigService: AppConfigService) { }

  async create(
    createIntentDto: CreateIntentDto
  ): Promise<IntentResponseDto> {
    const result = await this.gateClient.createPurchase({
      client: createIntentDto.client,
      purchase: { products: createIntentDto.purchase, currency: createIntentDto.currency },
      brand_id: this.appConfigService.gateBrandId,
      success_redirect: createIntentDto.successRedirect,
      failure_redirect: createIntentDto.failureRedirect,
    });

    return plainToInstance(IntentResponseDto, result, { excludeExtraneousValues: true });
  }

  async get(id: string): Promise<IntentResponseDto> {
    const result = await this.gateClient.getPurchase(id);

    return plainToInstance(IntentResponseDto, result, { excludeExtraneousValues: true });
  }

  async execute(directPostUrl: string, paymentData: ExecuteIntentParams): Promise<{ status: string }> {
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
  }

  async handle3DSCallback(callbackUrl: string, body: Handle3DSCallbacBodyDto): Promise<Gate3DSCallbackResponse> {
    const result = await this.gateClient.process3DSCallback(callbackUrl, { MD: body.MD || '', PaRes: body.PaRes });
    return result;
  }
}
