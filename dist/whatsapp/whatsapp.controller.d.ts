import { WhatsappService } from './whatsapp.service';
export declare class WhatsappController {
    private readonly whatsapp;
    constructor(whatsapp: WhatsappService);
    verify(mode: string, token: string, challenge: string): string;
    receive(body: Record<string, any>): Promise<{
        status: string;
    }>;
}
