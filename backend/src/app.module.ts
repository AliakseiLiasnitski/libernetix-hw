import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppConfigModule } from './app-config/app-config.module';
import { GateModule } from './gate/gate.module';
import { ObservabilityModule } from './observability/observability.module';
import { AppConfigService } from './app-config/app-config.service';
import { IntentModule } from './intent/intent.module';

@Module({
  imports: [
    AppConfigModule,
    ThrottlerModule.forRootAsync({
      imports: [AppConfigModule],
      useFactory: (appConfigService: AppConfigService) => [
        {
          ttl: appConfigService.rateLimitTtl * 1000,
          limit: appConfigService.rateLimitLimit,
        },
      ],
      inject: [AppConfigService],
    }),
    IntentModule,
    GateModule,
    ObservabilityModule,
  ],
})
export class AppModule { }
