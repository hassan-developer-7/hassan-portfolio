import 'reflect-metadata';
import type { Request, Response } from 'express';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe, type INestApplication } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from '../src/app.module';

/**
 * Cached application instance.
 * Vercel reuses the same Lambda container across warm invocations, so we
 * bootstrap once and reuse the Express adapter for every subsequent request.
 */
let app: INestApplication | undefined;

async function getApp(): Promise<INestApplication> {
  if (app) return app;

  app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn'],
  });

  app.enableCors({
    origin:         process.env.FRONTEND_URL ?? 'http://localhost:3000',
    methods:        ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials:    false,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist:            true,
      forbidNonWhitelisted: true,
      transform:            true,
    }),
  );

  // init() wires up the middleware/router without binding to a TCP port
  await app.init();

  return app;
}

export default async function handler(
  req: Request,
  res: Response,
): Promise<void> {
  const instance = await getApp();
  // Delegate the raw Node.js req/res pair to the Express adapter
  const expressApp = instance.getHttpAdapter().getInstance() as (
    req: Request,
    res: Response,
  ) => void;
  expressApp(req, res);
}
