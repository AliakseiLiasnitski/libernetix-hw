import { IsEnum, IsString } from 'class-validator';
import { PaymentMethod } from '../../enums/payment-method';

export class PaymentIntentBodyDto {
  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod;

  @IsString()
  cardNumber: string;

  @IsString()
  expirationDate: string;

  @IsString()
  securityCode: string;

  @IsString()
  cardholderName: string;

  @IsString()
  directPostUrl: string;
}
