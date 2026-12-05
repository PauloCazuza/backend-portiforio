import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

const DEFAULT_ORIGINS = [
  'https://pauloroberto.cloud',
  'https://www.pauloroberto.cloud',
  'https://paulo-roberto.com',
  'https://www.paulo-roberto.com',
  'https://portifolio-xi-paulo-roberto.vercel.app',
  'https://portiforio-xi.vercel.app',
  'https://ovotech.vercel.app',
  'http://localhost:3000',
  'http://localhost:3333',
  'http://localhost:5173',
];

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const extra = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  app.enableCors({
    origin: [
      ...DEFAULT_ORIGINS,
      ...extra,
      // previews da Vercel dos projetos do Paulo
      /^https:\/\/portifolio-[a-z0-9-]+-paulo-roberto-lopes-projects\.vercel\.app$/,
      /^http:\/\/localhost:\d+$/,
    ],
    methods: 'GET, HEAD, PUT, POST, DELETE, OPTIONS, PATCH',
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3333);
}
bootstrap();
