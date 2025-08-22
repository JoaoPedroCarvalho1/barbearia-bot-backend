import { GeminiService } from '../gemini/gemini.service';
export declare class WhatsappService {
    private readonly gemini;
    private readonly logger;
    private readonly baseUrl;
    constructor(gemini: GeminiService);
    handleIncomingWebhook(body: any): Promise<void>;
    sendText(to: string, text: string): Promise<void>;
}
