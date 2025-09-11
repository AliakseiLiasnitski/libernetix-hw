import { Body, Controller, Get, Ip, Param, Post, Req } from '@nestjs/common';
import { IntentService } from './intent.service';
import { CreateIntentDto } from './dto/create-intent.dto';
import { IntentResponseDto } from './dto/intent.dto';
import { PaymentIntentBodyDto } from './dto/execute-intent.dto';

@Controller('intent')
export class IntentController {
  constructor(private readonly intentService: IntentService) { }

  @Post()
  async createIntent(
    @Body() createIntentDto: CreateIntentDto,
  ): Promise<IntentResponseDto> {
    return this.intentService.create(createIntentDto);
  }

  @Get('/:id')
  async getIntent(
    @Param() params: { id: string },
  ): Promise<IntentResponseDto> {
    return this.intentService.get(params.id);
  }

  @Post('/execute')

  async executeIntent(
    @Ip() ip: string,
    @Req() req: Request,
    @Body() paymentData: PaymentIntentBodyDto,
  ): Promise<{ status: string }> {
    return this.intentService.execute(paymentData.directPostUrl, {
      paymentMethod: paymentData.paymentMethod,
      cardNumber: paymentData.cardNumber,
      expires: paymentData.expirationDate,
      cvc: paymentData.securityCode,
      cardholderName: paymentData.cardholderName,
      remoteIp: ip,
      userAgent: (req.headers['user-agent'] as string) || '',
    });
  }
}
