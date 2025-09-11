import { IsNotEmpty, IsNumber, IsString, ValidateNested, IsEmail } from 'class-validator';
import { Type } from 'class-transformer';

class ClientDto {
  @IsEmail()
  email: string;
}

class PurchaseItemDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsNumber()
  price: number;
}

export class CreateIntentDto {
  @ValidateNested()
  @Type(() => ClientDto)
  client: ClientDto;

  @ValidateNested({ each: true })
  @Type(() => PurchaseItemDto)
  purchase: PurchaseItemDto[]

  @IsString()
  currency: string;

  @IsString()
  successRedirect: string;

  @IsString()
  failureRedirect: string;
}
