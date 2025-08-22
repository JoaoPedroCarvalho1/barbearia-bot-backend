import { Module } from '@nestjs/common'
import { WhatsappController } from './whatsapp.controller'
import { WhatsappService } from './whatsapp.service'
import { GeminiModule } from '../gemini/gemini.module'

@Module({
  imports: [GeminiModule],
  controllers: [WhatsappController],
  providers: [WhatsappService],
  exports: [WhatsappService],
})
export class WhatsappModule {}