import { Expose, Type } from 'class-transformer';
import {
  IsString,
  IsNumber,
  IsOptional,
  ValidateNested,
  IsArray,
} from 'class-validator';

export class ProductDto {
  @Expose()
  @IsString()
  name: string;

  @Expose()
  @IsNumber()
  price: number;

  @Expose()
  @IsOptional()
  @IsNumber()
  discount?: number;

  @Expose()
  @IsOptional()
  @IsNumber()
  tax_percent?: number;

  @Expose()
  @IsOptional()
  @IsString()
  category?: string;

  @Expose()
  @IsOptional()
  @IsNumber()
  total_price_override?: number;
}

export class PurchaseDto {
  @Expose()
  @IsString()
  currency: string;

  @Expose()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ProductDto)
  products: ProductDto[];

  @Expose()
  @IsNumber()
  total: number;
}

export class IntentResponseDto {
  @Expose()
  @IsString()
  type: string;

  @Expose()
  @IsString()
  id: string;

  @Expose()
  @IsNumber()
  created_on: number;

  @Expose()
  @IsNumber()
  updated_on: number;

  @Expose()
  @ValidateNested()
  @Type(() => PurchaseDto)
  purchase: PurchaseDto;

  @Expose()
  @IsString()
  status: string;

  @Expose()
  @IsString()
  direct_post_url: string;
}
