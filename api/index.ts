import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import type { IncomingMessage, ServerResponse } from 'http';

// Lazy-import to avoid path issues at Vercel compile time
let handler: ((req: IncomingMessage, res: ServerResponse) => void) | null = null;

async function getHandler() {
  if (handler) return handler;

  // Dynamic import — TS errors suppressed by noImplicitAny, nft traces this correctly
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mod: any = await import('../apps/api/src/app.module');
  const { AppModule } = mod;

  const expressApp = express();
  const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp), {
    logger: ['error', 'warn'],
  });

  const origin = process.env.NEXT_PUBLIC_APP_URL ?? '*';
  app.enableCors({ origin, credentials: origin !== '*' });

  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }),
  );

  app.setGlobalPrefix('api/v1');
  await app.init();

  handler = expressApp;
  return handler;
}

export default async function (req: IncomingMessage, res: ServerResponse) {
  try {
    const h = await getHandler();
    h(req, res);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message + '\n' + err.stack : String(err);
    (res as any).statusCode = 500;
    (res as any).end(JSON.stringify({ error: message }));
  }
}
