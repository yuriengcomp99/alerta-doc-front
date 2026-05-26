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

## Docker

### Build local da imagem

```bash
cp .env.docker.example .env.docker
set -a; source .env.docker; set +a
docker build \
  --build-arg NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL} \
  --build-arg NEXT_PUBLIC_NOTIFICATION_API_URL=${NEXT_PUBLIC_NOTIFICATION_API_URL} \
  -t alerta-doc-front:latest .
```

### Rodar local com Docker

```bash
docker run --rm -p 3002:3002 \
  --env-file .env.docker \
  alerta-doc-front:latest
```

Abrir: http://localhost:3002

### Rodar com Docker Compose

```bash
cp .env.docker.example .env.docker
docker compose up -d --build
```

Parar:

```bash
docker compose down
```

### URLs públicas no build (obrigatório)

Como `NEXT_PUBLIC_*` é empacotado no build do Next.js, as variáveis são obrigatórias no `docker build`:

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_URL=http://SEU-ALB-OU-DOMINIO-API \
  --build-arg NEXT_PUBLIC_NOTIFICATION_API_URL=http://SEU-ALB-OU-DOMINIO-NOTIFICATION \
  -t alerta-doc-front:latest .
```

## Push para AWS ECR

### 1) Variáveis (ajuste para sua conta/região)

```bash
AWS_REGION=us-east-1
AWS_ACCOUNT_ID=123456789012
ECR_REPOSITORY=alerta-doc-front
IMAGE_TAG=latest
ECR_REGISTRY=${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com
ECR_IMAGE=${ECR_REGISTRY}/${ECR_REPOSITORY}:${IMAGE_TAG}

# Frontend (build-time)
NEXT_PUBLIC_API_URL=http://SEU-ALB-OU-DOMINIO-API
NEXT_PUBLIC_NOTIFICATION_API_URL=http://SEU-ALB-OU-DOMINIO-NOTIFICATION
```

### 2) Criar repositório (somente 1 vez)

```bash
aws ecr create-repository \
  --repository-name ${ECR_REPOSITORY} \
  --region ${AWS_REGION}
```

### 3) Login no ECR

```bash
aws ecr get-login-password --region ${AWS_REGION} | \
docker login --username AWS --password-stdin ${ECR_REGISTRY}
```

### 4) Build da imagem

```bash
docker build \
  --build-arg NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL} \
  --build-arg NEXT_PUBLIC_NOTIFICATION_API_URL=${NEXT_PUBLIC_NOTIFICATION_API_URL} \
  -t ${ECR_REPOSITORY}:${IMAGE_TAG} .
```

### 5) Tag para ECR

```bash
docker tag ${ECR_REPOSITORY}:${IMAGE_TAG} ${ECR_IMAGE}
```

### 6) Push

```bash
docker push ${ECR_IMAGE}
```

### 7) (Opcional) conferir imagem enviada

```bash
aws ecr describe-images \
  --repository-name ${ECR_REPOSITORY} \
  --region ${AWS_REGION}
```

## Observações para deploy

- Porta exposta do container: `3002`.
- O container inicia com `npm run start`.
- Este frontend exige `NEXT_PUBLIC_API_URL` e `NEXT_PUBLIC_NOTIFICATION_API_URL` no build da imagem.
- Em ECS/Fargate, configure health check para `GET /`.
