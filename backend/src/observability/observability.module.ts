import { Module } from '@nestjs/common';
import { AppConfigModule } from '../app-config/app-config.module';
import { LoggerService } from './logger.service';

@Module({
  imports: [AppConfigModule],
  providers: [LoggerService],
  exports: [LoggerService],
})
export class ObservabilityModule { }
