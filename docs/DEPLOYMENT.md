
# NOCK — Deployment Documentation

**Project:** NOCK AI Trip Planner  
**Deployment Strategy:** Docker + Cloud Infrastructure  
**Initial Target:** 1,000 Concurrent Users

---

# 1. Deployment Overview

NOCK uses containerized deployment.

The application consists of:

1. React frontend
2. Express API servers
3. Background AI workers
4. MongoDB
5. Redis
6. External AI and travel APIs

Production infrastructure should separate application services from managed databases and external providers.

# 2. Infrastructure Architecture

```mermaid
flowchart TD
    USERS[Internet Users] --> CF[Cloudflare]
    CF --> FE[Frontend CDN]
    CF --> LB[Load Balancer]

    LB --> API1[API Container 1]
    LB --> API2[API Container 2]

    API1 --> REDIS[(Redis)]
    API2 --> REDIS

    API1 --> DB[(MongoDB Atlas)]
    API2 --> DB

    REDIS --> W1[AI Worker 1]
    REDIS --> W2[AI Worker 2]

    W1 --> AI[AI Provider]
    W2 --> AI

    W1 --> GOOGLE[Google Maps APIs]
    W2 --> GOOGLE

    W1 --> DB
    W2 --> DB
```

# 3. Environment Configuration

Create `.env.example`.

```env
# Application
NODE_ENV=development
PORT=5000

# Frontend
FRONTEND_URL=http://localhost:5173

# MongoDB
MONGODB_URI=

# Redis
REDIS_URL=

# Authentication
JWT_SECRET=
JWT_REFRESH_SECRET=

# AI
AI_API_KEY=
AI_MODEL=

# Google Authentication
GOOGLE_CLIENT_ID=

# Google Maps
GOOGLE_MAPS_API_KEY=

# Weather
WEATHER_API_KEY=

# Storage
STORAGE_PROVIDER=
STORAGE_BUCKET=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
STORAGE_ENDPOINT=
```

Never commit `.env` files.

Generate strong secrets and configure production secrets through your hosting provider's secret manager.

# 4. Docker Configuration

## 4.1 Backend Dockerfile

Create `backend/Dockerfile`.

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production

EXPOSE 5000

CMD ["npm", "start"]
```

## 4.2 Worker Dockerfile

Create `workers/Dockerfile`.

```dockerfile
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

ENV NODE_ENV=production

CMD ["npm", "start"]
```

## 4.3 Frontend Dockerfile

Create `frontend/Dockerfile`.

```dockerfile
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

Configure the frontend API base URL at build time using your Vite environment configuration.

Do not place private secrets in `VITE_` variables.

# 5. Docker Compose

Create `docker-compose.yml` for local development.

```yaml
services:

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"

  backend:
    build:
      context: ./backend
    restart: unless-stopped
    env_file:
      - ./backend/.env
    environment:
      REDIS_URL: redis://redis:6379
    ports:
      - "5000:5000"
    depends_on:
      - redis

  worker:
    build:
      context: ./workers
    restart: unless-stopped
    env_file:
      - ./workers/.env
    environment:
      REDIS_URL: redis://redis:6379
    depends_on:
      - redis
      - backend

  frontend:
    build:
      context: ./frontend
    restart: unless-stopped
    ports:
      - "3000:80"
    depends_on:
      - backend

volumes:
  redis_data:
```

MongoDB Atlas can be used as the database for this development setup.

Production should use managed Redis and MongoDB where appropriate rather than relying on a single local Docker instance.

# 6. Local Docker Deployment

Build images:

```bash
docker compose build
```

Start services:

```bash
docker compose up -d
```

Check running containers:

```bash
docker compose ps
```

View logs:

```bash
docker compose logs -f
```

Backend logs:

```bash
docker compose logs -f backend
```

Worker logs:

```bash
docker compose logs -f worker
```

Stop:

```bash
docker compose down
```

Stop and remove development volumes:

```bash
docker compose down -v
```

Warning: The last command deletes persistent development volumes.

# 7. Production Deployment

Recommended production setup:

| Component | Hosting |
|---|---|
| Frontend | Vercel / Cloudflare Pages |
| Backend | AWS ECS / DigitalOcean / Railway |
| Workers | Separate worker containers |
| Database | MongoDB Atlas |
| Redis | Managed Redis |
| CDN | Cloudflare |
| Storage | Cloudflare R2 / S3 |
| Monitoring | Sentry + Grafana |

## Step 1: Prepare Infrastructure

- Create production environment.
- Configure domain.
- Configure DNS.
- Set up HTTPS.
- Create MongoDB Atlas cluster.
- Create managed Redis.
- Configure secrets.
- Restrict database access.

## Step 2: Deploy Frontend

Build:

```bash
cd frontend
npm install
npm run build
```

Deploy the generated `dist` directory.

Configure:

```env
VITE_API_URL=https://api.your-domain.com/api/v1
```

This variable must be configured before the frontend build.

## Step 3: Deploy Backend

Build the Docker image:

```bash
docker build -t nock-api ./backend
```

Run:

```bash
docker run -d \
  --name nock-api \
  -p 5000:5000 \
  --env-file ./backend/.env \
  nock-api
```

Use a production orchestrator or managed container platform for multiple API instances.

## Step 4: Deploy Workers

Build:

```bash
docker build -t nock-worker ./workers
```

Run:

```bash
docker run -d \
  --name nock-worker \
  --env-file ./workers/.env \
  nock-worker
```

Workers should run separately from API containers.

# 8. Horizontal Scaling

## API Scaling

```text
             Load Balancer
                   |
        ----------------------
        |          |         |
      API 1      API 2     API N
        |          |         |
        ----------------------
                   |
              Redis / DB
```

Start with multiple API instances.

Scale based on:

- CPU
- Memory
- Request rate
- P95 latency
- Active connections

## Worker Scaling

```text
           BullMQ Queue
                 |
       -------------------
       |        |        |
    Worker 1 Worker 2 Worker N
       |        |        |
       -------------------
                 |
             AI Provider
```

Scale workers based on:

- Waiting jobs
- Job processing time
- Provider rate limits
- Worker CPU and memory
- API cost limits

Never increase worker concurrency without checking provider quotas and budget.

# 9. CI/CD Pipeline

Use GitHub Actions.

Recommended pipeline:

```mermaid
flowchart TD
    DEV[Developer Push] --> GIT[GitHub Repository]
    GIT --> TEST[Run Tests]
    TEST --> LINT[Lint and Validate]
    LINT --> BUILD[Build Docker Images]
    BUILD --> SECURITY[Security Checks]
    SECURITY --> DEPLOY[Deploy to Staging]
    DEPLOY --> SMOKE[Smoke Tests]
    SMOKE --> APPROVAL[Production Approval]
    APPROVAL --> PROD[Production Deployment]
```

Recommended pipeline stages:

1. Checkout repository.
2. Install dependencies.
3. Run lint.
4. Run unit tests.
5. Run integration tests.
6. Build frontend.
7. Build Docker images.
8. Scan dependencies and images.
9. Deploy to staging.
10. Run smoke tests.
11. Approve production deployment.
12. Deploy production.

Use GitHub repository secrets for deployment credentials.

# 10. Health Checks

Create these backend endpoints:

```text
GET /health
GET /health/ready
```

Liveness response:

```json
{
  "status": "ok"
}
```

Readiness response:

```json
{
  "status": "ready",
  "services": {
    "mongodb": "connected",
    "redis": "connected"
  }
}
```

Readiness checks should verify dependencies without performing expensive external AI calls.

Configure your hosting platform to restart unhealthy containers.

# 11. Monitoring

Use:

- Sentry for application errors
- Prometheus for metrics
- Grafana for dashboards
- Cloud provider monitoring
- BullMQ job monitoring

Monitor:

| Metric | Purpose |
|---|---|
| CPU | Server utilization |
| RAM | Memory consumption |
| P95 latency | User experience |
| Error rate | Application reliability |
| Queue length | Worker capacity |
| Failed jobs | Background failures |
| AI usage | AI cost control |
| Cache hit rate | Redis effectiveness |
| Database latency | Query performance |

# 12. Load Testing

Use k6.

Install k6 and prepare separate test scenarios.

### Scenario A: Normal Browsing

```text
1,000 virtual users
    ↓
Login
    ↓
Dashboard
    ↓
Saved trips
    ↓
Trip details
```

### Scenario B: AI Job Submission

```text
1,000 virtual users
    ↓
Submit generation jobs
    ↓
Redis queue
    ↓
Controlled worker processing
    ↓
Completed trip
```

Use mocked AI and travel providers for the large-volume load test.

Test actual provider integrations separately with smaller traffic.

### Example Performance Targets

| Metric | Target |
|---|---|
| Basic API P95 | < 500 ms |
| API error rate | < 1% |
| Concurrent users | 1,000 |
| AI job reliability | No lost accepted jobs |
| Availability | 99.9% target |

These targets must be demonstrated through testing, not assumed from infrastructure specifications.

# 13. Backup and Recovery

MongoDB:

- Enable automated backups.
- Configure retention.
- Test database restoration.
- Use appropriate recovery objectives.

Redis:

- Enable persistence where appropriate.
- Configure managed-service backups.
- Use BullMQ's durable job storage.
- Monitor failed and stalled jobs.

Application:

- Keep production images versioned.
- Maintain deployment rollback capability.
- Keep secrets backed up securely.
- Document recovery procedures.

# 14. Production Security Checklist

- [ ] HTTPS enabled
- [ ] Strong JWT secrets
- [ ] Secure authentication cookies
- [ ] CORS restricted
- [ ] Helmet configured
- [ ] Rate limiting enabled
- [ ] MongoDB network access restricted
- [ ] Redis access restricted
- [ ] API keys protected
- [ ] No secrets in GitHub
- [ ] Dependency scanning enabled
- [ ] Container images scanned
- [ ] Database backups configured
- [ ] Monitoring and alerts configured
- [ ] Trip ownership authorization tested

# 15. Deployment Checklist

## Before Deployment

- [ ] Frontend build successful
- [ ] Backend tests passing
- [ ] Worker tests passing
- [ ] Environment variables configured
- [ ] Database connected
- [ ] Redis connected
- [ ] AI provider tested
- [ ] Maps provider tested
- [ ] Authentication tested

## After Deployment

- [ ] Domain working
- [ ] HTTPS working
- [ ] API health check successful
- [ ] Frontend connected to API
- [ ] AI generation working
- [ ] Queue processing working
- [ ] Worker logs checked
- [ ] Monitoring active
- [ ] Backup verified
- [ ] Smoke tests passed

---

**NOCK Production Principle:**

Deploy independently scalable API and worker services, protect external provider quotas, maintain durable background jobs, and continuously monitor real production performance.

**NOCK — Plan smarter. Travel farther.**
