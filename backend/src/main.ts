import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import helmet from 'helmet';
import compression from 'compression';
import { AppModule } from './app.module';
import { AppConfigService } from './app-config/app-config.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const appConfigService = app.get(AppConfigService);
  const logger = new Logger('Bootstrap');

  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
    crossOriginEmbedderPolicy: false,
  }));

  app.use(compression());

  app.enableCors({
    origin: appConfigService.nodeEnv === 'production'
      ? ['https://my-domain.com']
      : true,
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    stopAtFirstError: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
  }));

  app.setGlobalPrefix(appConfigService.apiPrefix);

  if (appConfigService.nodeEnv !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Payment API')
      .setDescription('Payment processing API with Libernetix integration')
      .setVersion('1.0')
      .addBearerAuth()
      .addTag('intent', 'Intent operations')
      .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(`${appConfigService.apiPrefix}/docs`, app, document);
  }

  const port = appConfigService.port;
  await app.listen(port);

  logger.log(`Application is running on: http://localhost:${port}/${appConfigService.apiPrefix}`);
  logger.log(`Swagger documentation: http://localhost:${port}/${appConfigService.apiPrefix}/docs`);
}
bootstrap();
