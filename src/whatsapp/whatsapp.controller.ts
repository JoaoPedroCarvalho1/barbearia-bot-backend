import { Controller, Get, Post, Query, Body, HttpCode, ForbiddenException } from '@nestjs/common';
import { WhatsappService } from './whatsapp.service';

@Controller('webhook/whatsapp')
export class WhatsappController {
  constructor(private readonly whatsapp: WhatsappService) {}

  @Get()
  verify(
    @Query('hub.mode') mode: string,
    @Query('hub.verify_token') token: string,
    @Query('hub.challenge') challenge: string
  ) {
    if (mode === 'subscribe' && token === process.env.WABA_VERIFY_TOKEN) {
      return challenge;
    }
    throw new ForbiddenException();
  }

  @Post()
  @HttpCode(200)
  async receive(@Body() body: Record<string, any>) {
    await this.whatsapp.handleIncomingWebhook(body);
    return { status: 'ok' };
  }
}
