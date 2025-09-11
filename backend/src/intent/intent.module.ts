import { Module } from '@nestjs/common';
import { IntentController } from './intent.controller';
import { IntentService } from './intent.service';
import { GateModule } from '../gate/gate.module';
import { AppConfigModule } from '../app-config/app-config.module';

@Module({
  imports: [GateModule, AppConfigModule],
  controllers: [IntentController],
  providers: [IntentService],
})
export class IntentModule { }
