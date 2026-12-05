import { MailerModule } from '@nestjs-modules/mailer';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatController } from './controllers/chat.controller';
import { OvoTechController } from './controllers/ovoTech.controller';
import { RagService } from './rag/rag.service';
import { EmailService } from './services/mail.service';
import { OvoTechService } from './services/ovoTech.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // limite por IP para o chat público: 15 perguntas por minuto
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 15 }]),
    MailerModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        transport: {
          host: 'smtp.mailersend.net',
          secure: false,
          auth: {
            user: configService.get<string>('USER_EMAIL'),
            pass: configService.get<string>('PASS_EMAIL'),
          },
        },
        defaults: {
          from: `"Repositorio" <${configService.get<string>('USER_EMAIL')}>`,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AppController, ChatController, OvoTechController],
  providers: [AppService, EmailService, RagService, OvoTechService],
})
export class AppModule {}
