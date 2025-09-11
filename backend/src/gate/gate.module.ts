import { Module } from '@nestjs/common';
import { AppConfigModule } from '../app-config/app-config.module';
import { GateClient } from './gate.client';

@Module({
  imports: [AppConfigModule],
  providers: [GateClient],
  exports: [GateClient],
})
export class GateModule { }
