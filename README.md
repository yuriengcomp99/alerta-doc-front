# Alerta Doc — Frontend

Next.js (App Router). Consome a API core e o microserviço de notificações.

## Portas

| Serviço | URL padrão |
|---------|------------|
| **Este app** | http://localhost:**3002** |
| API core | http://localhost:**3000** |
| Notificações | http://localhost:**3001** |

Mapa completo: [`../PORTS.md`](../PORTS.md).

## Configuração

```bash
cp .env.local.example .env.local
npm install
npm run dev
```

`.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_NOTIFICATION_API_URL=http://localhost:3001
```

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Dev na porta **3002** |
| `npm run build` | Build de produção |
| `npm run start` | Produção na porta **3002** |
