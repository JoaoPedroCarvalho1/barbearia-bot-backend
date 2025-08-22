import { Injectable, Logger } from '@nestjs/common'
import axios from 'axios'
import { GeminiService } from '../gemini/gemini.service'

@Injectable()
export class WhatsappService {
  private readonly logger = new Logger(WhatsappService.name)
  private readonly baseUrl = 'https://graph.facebook.com/v19.0'

  constructor(private readonly gemini: GeminiService) {}

  async handleIncomingWebhook(body: any) {
    const entry = body?.entry?.[0]
    const changes = entry?.changes?.[0]
    const value = changes?.value
    const messages = value?.messages
    if (!messages || !Array.isArray(messages)) return
    for (const message of messages) {
      const from = message.from
      const text = message.text?.body || message?.interactive?.nfm_reply?.response_json || ''
      if (!from || !text) continue
      const reply = await this.gemini.processUserMessage(from, text)
      if (reply) {
        await this.sendText(from, reply)
      }
    }
  }

  async sendText(to: string, text: string) {
    const url = `${this.baseUrl}/${process.env.WABA_PHONE_NUMBER_ID}/messages`
    const payload = {
      messaging_product: 'whatsapp',
      to,
      type: 'text',
      text: { body: text },
    }
    await axios.post(url, payload, {
      headers: {
        Authorization: `Bearer ${process.env.WABA_ACCESS_TOKEN}`,
        'Content-Type': 'application/json',
      },
    })
  }
}