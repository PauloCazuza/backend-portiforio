import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Portfolio API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(() => app.close());

  it('GET / responde com status ok', () =>
    request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect((r) => expect(r.body.status).toBe('ok')));

  it('GET /knowledge?q= recupera documentos relevantes', () =>
    request(app.getHttpServer())
      .get('/knowledge')
      .query({ q: 'tem experiência com microsserviços?' })
      .expect(200)
      .expect((r) =>
        expect(r.body.map((d) => d.id)).toContain('arquitetura-microsservicos'),
      ));

  it('POST /chat sem mensagem retorna 400', () =>
    request(app.getHttpServer()).post('/chat').send({}).expect(400));
});
