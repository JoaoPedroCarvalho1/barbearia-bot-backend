"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var WhatsappService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WhatsappService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = __importDefault(require("axios"));
const gemini_service_1 = require("../gemini/gemini.service");
let WhatsappService = WhatsappService_1 = class WhatsappService {
    gemini;
    logger = new common_1.Logger(WhatsappService_1.name);
    baseUrl = 'https://graph.facebook.com/v19.0';
    constructor(gemini) {
        this.gemini = gemini;
    }
    async handleIncomingWebhook(body) {
        const entry = body?.entry?.[0];
        const changes = entry?.changes?.[0];
        const value = changes?.value;
        const messages = value?.messages;
        if (!messages || !Array.isArray(messages))
            return;
        for (const message of messages) {
            const from = message.from;
            const text = message.text?.body || message?.interactive?.nfm_reply?.response_json || '';
            if (!from || !text)
                continue;
            const reply = await this.gemini.processUserMessage(from, text);
            if (reply) {
                await this.sendText(from, reply);
            }
        }
    }
    async sendText(to, text) {
        const url = `${this.baseUrl}/${process.env.WABA_PHONE_NUMBER_ID}/messages`;
        const payload = {
            messaging_product: 'whatsapp',
            to,
            type: 'text',
            text: { body: text },
        };
        await axios_1.default.post(url, payload, {
            headers: {
                Authorization: `Bearer ${process.env.WABA_ACCESS_TOKEN}`,
                'Content-Type': 'application/json',
            },
        });
    }
};
exports.WhatsappService = WhatsappService;
exports.WhatsappService = WhatsappService = WhatsappService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [gemini_service_1.GeminiService])
], WhatsappService);
//# sourceMappingURL=whatsapp.service.js.map