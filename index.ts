import 'reflect-metadata';

import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  const configService = app.get(ConfigService);

  const port = Number(configService.get<string>('PORT') ?? 3000);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('Invalid PORT configuration.');
  }

  const corsOrigins = configService
    .get<string>('CORS_ORIGINS')
    ?.split(',')
    .map(origin => origin.trim())
    .filter(Boolean);

  if (corsOrigins?.length) {
    app.enableCors({
      origin: corsOrigins,
    });
  }

  await app.listen(port);
}

bootstrap();
