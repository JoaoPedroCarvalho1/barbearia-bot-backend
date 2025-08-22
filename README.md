# barbearia-bot-backend

Backend em NestJS com Prisma, PostgreSQL e Redis para automação de atendimento via WhatsApp e agendamento de serviços de barbearia.

## Stack
- NestJS 11 (TypeScript)
- Prisma ORM
- PostgreSQL
- Redis
- Axios, Zod, Luxon

## Pré-requisitos
- Node.js 18+ e npm
- Docker (recomendado) ou PostgreSQL e Redis instalados localmente

## Configuração de ambiente (.env)
Crie o arquivo `.env` na pasta `barbearia-bot-backend` com os valores abaixo (ajuste conforme seu ambiente):

```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/barbearia_bot?schema=public
REDIS_URL=redis://localhost:6379

WABA_ACCESS_TOKEN=SEU_TOKEN_WABA
WABA_PHONE_NUMBER_ID=SEU_PHONE_NUMBER_ID
WABA_VERIFY_TOKEN=SEU_TOKEN_DE_VERIFICACAO

GEMINI_API_KEY=SUA_CHAVE_GEMINI

TIMEZONE=America/Sao_Paulo
BUSINESS_HOURS=Mon-Fri 09:00-18:00;Sat 09:00-13:00
DEFAULT_SLOT_MINUTES=30
```

## Subindo dependências com Docker (recomendado)

PostgreSQL:
```bash
sudo docker start barbearia-postgres || sudo docker run --name barbearia-postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_USER=postgres -e POSTGRES_DB=barbearia_bot -p 5432:5432 -v barbearia_pgdata:/var/lib/postgresql/data -d postgres:16
```

Redis:
```bash
sudo docker start barbearia-redis || sudo docker run --name barbearia-redis -p 6379:6379 -d redis:7
```

## Instalação e migrações
```bash
npm install
npx prisma generate
npx prisma migrate dev --name init --skip-seed
```

## Executando o projeto

Desenvolvimento (watch mode):
```bash
npm run start:dev
```

Desenvolvimento (sem watch):
```bash
npm run start
```

Produção:
```bash
npm run build
npm run start:prod
```

A API fica disponível em `http://localhost:${PORT}` (padrão `3000`). A rota raiz não existe e deve retornar 404; isso indica que o servidor está de pé.

## Endpoints principais

Verificação de webhook do WhatsApp (GET):
```bash
curl -i "http://localhost:3000/webhook/whatsapp?hub.mode=subscribe&hub.verify_token=SEU_TOKEN&hub.challenge=123"
```
- Resposta esperada: `123` se `SEU_TOKEN` == `WABA_VERIFY_TOKEN`.

Recebimento de mensagens do WhatsApp (POST):
```bash
curl -X POST "http://localhost:3000/webhook/whatsapp" -H "Content-Type: application/json" -d '{"object":"whatsapp_business_account","entry":[]}'
```
- Resposta esperada: `{"status":"ok"}`.

## Como conectar o WhatsApp Cloud ao backend (resumo)
1) Exponha o backend publicamente (HTTPS). Em dev, use ngrok: `ngrok http 3000`.
2) No Meta for Developers (produto WhatsApp):
   - Configure Callback URL: `https://SEU_DOMINIO/webhook/whatsapp` e Verify Token igual ao `WABA_VERIFY_TOKEN` do `.env`.
   - Subscriba ao campo `messages` nos Webhooks do objeto WhatsApp Business Account.
3) Preencha `.env` com `WABA_ACCESS_TOKEN`, `WABA_PHONE_NUMBER_ID`, `WABA_VERIFY_TOKEN` e reinicie a API.
4) Valide a verificação (GET) e teste envio (POST) pelo painel da Meta ou enviando mensagem ao número WABA.

## Scripts úteis
- `npm run start:dev`: desenvolvimento com reload
- `npm run start`: desenvolvimento sem reload
- `npm run start:prod`: após build, executa `dist/main.js`
- `npm run build`: compila TypeScript
- `npm run lint`: lint com ESLint
- `npm run test`: testes unitários
- `npm run test:e2e`: testes end-to-end
- `npm run test:cov`: cobertura

## Dicas e troubleshooting
- Conflito de porta 5432/6379: altere a porta no `docker run` e ajuste `DATABASE_URL`/`REDIS_URL`.
- Erro P1000 (Prisma credenciais): valide `DATABASE_URL`, se o container está ativo e as credenciais do Postgres.
- Reset do banco em desenvolvimento:
```bash
npx prisma migrate reset
```
- Conferir que o Postgres está no ar:
```bash
sudo docker ps --filter name=barbearia-postgres
```
- Acessar o banco:
```bash
sudo docker exec -it barbearia-postgres psql -U postgres -d barbearia_bot
```

## Estrutura (alto nível)
- `src/app.module.ts`: módulo raiz com `ConfigModule`, `PrismaModule`, `RedisModule`, `WhatsappModule`, `SchedulingModule`, `GeminiModule`
- `src/whatsapp`: webhook (controller/service)
- `src/prisma`: `PrismaService` e módulo
- `prisma/schema.prisma`: modelos e datasource (PostgreSQL)

## Licença
MIT
