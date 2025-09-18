import { Expose } from 'class-transformer';
import {
  IsString,
  IsOptional,
} from 'class-validator';

export class Handle3DSCallbacBodyDto {

  @Expose()
  @IsString()
  @IsOptional()
  MD: string;

  @Expose()
  @IsString()
  PaRes: string;
}
