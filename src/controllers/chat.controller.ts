import {
  BadRequestException,
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { knowledge } from 'src/rag/knowledge';
import { ChatLang, ChatTurn, RagService } from 'src/rag/rag.service';

const MAX_MESSAGE = 500;

function validateMessage(message: unknown): string {
  if (typeof message !== 'string' || !message.trim()) {
    throw new BadRequestException('Envie uma pergunta em "message".');
  }
  if (message.length > MAX_MESSAGE) {
    throw new BadRequestException(
      `A pergunta deve ter no máximo ${MAX_MESSAGE} caracteres.`,
    );
  }
  return message.trim();
}

@Controller()
@UseGuards(ThrottlerGuard)
export class ChatController {
  constructor(private readonly rag: RagService) {}

  @Get()
  health() {
    return { status: 'ok', service: 'portfolio-api', docs: knowledge.length };
  }

  /** Chat com RAG sobre a base de conhecimento do Paulo. */
  @Post('chat')
  @HttpCode(200)
  async chat(
    @Body() body: { message?: string; history?: ChatTurn[]; lang?: string },
  ) {
    const message = validateMessage(body?.message);
    const history = Array.isArray(body?.history) ? body.history : [];
    const lang: ChatLang = body?.lang === 'en' ? 'en' : 'pt';
    return this.rag.ask(message, history, lang);
  }

  /** Lista os documentos da base (útil para depurar a recuperação). */
  @Get('knowledge')
  list(@Query('q') q?: string) {
    if (q) {
      return this.rag
        .retrieve(validateMessage(q))
        .map(({ id, title }) => ({ id, title }));
    }
    return knowledge.map(({ id, title, tags }) => ({ id, title, tags }));
  }

  /** Compatibilidade com o front antigo. */
  @Get('send-chatgpt')
  async legacy(@Query('message') message: string) {
    const { answer } = await this.rag.ask(validateMessage(message));
    return { message: answer };
  }
}
