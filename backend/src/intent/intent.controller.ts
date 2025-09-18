import { Body, Controller, Get, Ip, Param, Post, Req, Query, Res } from '@nestjs/common';
import type { Response } from 'express';
import { IntentService } from './intent.service';
import { CreateIntentDto } from './dto/create-intent.dto';
import { IntentResponseDto } from './dto/intent.dto';
import { PaymentIntentBodyDto } from './dto/execute-intent.dto';
import { Handle3DSCallbacBodyDto } from './dto/hendle-3ds-callback.dto';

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

  @Post('/3ds-callback')
  async handle3DSCallback(
    @Body() body: Handle3DSCallbacBodyDto,
    @Query('callback_url') callbackUrl: string,
    @Res() res: Response,
  ) {
    try {
      if (!body.PaRes) {
        return res.redirect("/failure?reason=missing_pares");
      }
      if (!callbackUrl) {
        return res.redirect("/failure?reason=missing_callback_url");
      }

      const response = await this.intentService.handle3DSCallback(callbackUrl, body);

      if (response.status === "executed") {
        return res.redirect("/success");
      } else if (response.status === "pending") {
        return res.redirect("/pending");
      } else {
        return res.redirect("/failure?reason=payment_error");
      }
    } catch (err) {
      return res.redirect("/failure?reason=callback_error");
    }
  }
}
