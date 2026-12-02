
# NOCK — AI-Powered Trip Planner

> Plan smarter. Travel farther.

NOCK is an AI-powered travel planning platform that helps users discover destinations, generate personalized itineraries, estimate travel expenses, explore attractions, and organize complete trips.

The platform combines Artificial Intelligence, location intelligence, maps, weather information, and scalable backend architecture to deliver personalized travel experiences.

---

## 1. Project Vision

The goal of NOCK is to simplify travel planning through AI.

Instead of manually researching destinations, hotels, restaurants, transportation, and activities, users can provide their travel preferences and let NOCK generate a personalized travel plan.

### Core Features

- AI-powered trip generation
- Personalized day-by-day itineraries
- Destination discovery
- Google Maps integration
- Nearby attractions and restaurants
- Route and distance calculation
- Weather information
- Estimated trip budget
- Multiple traveler support
- Trip saving and editing
- Favorite destinations
- Alternative destination suggestions
- Responsive user dashboard
- Real-time trip-generation progress

---

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js + Vite |
| Styling | Tailwind CSS |
| Backend | Node.js + Express.js |
| Database | MongoDB |
| Cache | Redis |
| Background Jobs | BullMQ |
| AI Integration | LLM API |
| Maps | Google Maps Platform |
| Authentication | JWT + Google OAuth |
| Validation | Zod |
| API Communication | Axios |
| Deployment | Docker |
| CI/CD | GitHub Actions |
| CDN / Security | Cloudflare |
| Monitoring | Sentry + Grafana |
| Load Testing | k6 |
| File Storage | Cloudflare R2 / AWS S3 |

---

## 3. System Architecture

NOCK follows a modular, scalable architecture.

Main components:

1. React frontend
2. Express API server
3. MongoDB database
4. Redis caching layer
5. BullMQ background job queue
6. AI generation workers
7. External travel service integrations

Expensive AI operations are executed through background workers rather than blocking API requests.

See [SYSTEM_DESIGN.md](./SYSTEM_DESIGN.md).

---

## 4. Project Structure

```text
NOCK/
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── routes/
│   │   └── utils/
│   │
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── validators/
│   │   ├── queues/
│   │   ├── utils/
│   │   └── app.js
│   │
│   └── package.json
│
├── workers/
│   ├── src/
│   │   ├── processors/
│   │   ├── services/
│   │   ├── queues/
│   │   └── index.js
│   │
│   └── package.json
│
├── docs/
│   ├── SYSTEM_DESIGN.md
│   ├── API.md
│   └── DEPLOYMENT.md
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

The structure is a proposed starting architecture. Modules can be expanded as the application grows.

---

## 5. How NOCK Works

### Trip Generation Workflow

1. User registers or logs in.
2. User enters trip information.
3. Backend validates the request.
4. Backend creates a trip record.
5. A generation job is added to Redis through BullMQ.
6. AI workers retrieve the job.
7. Workers collect destination information.
8. Travel APIs provide places, routes, and weather data.
9. AI generates a structured itinerary.
10. Backend validates and saves the itinerary.
11. Frontend receives generation progress.
12. User views and edits the completed trip.

---

## 6. Installation

### Prerequisites

Install:

- Node.js 22 or compatible LTS version
- npm
- MongoDB Atlas account or local MongoDB
- Redis
- Git
- Docker (recommended)

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/nock.git

cd nock
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

```bash
cd ../backend
npm install
```

### Install Worker Dependencies

```bash
cd ../workers
npm install
```

Configure environment variables using `.env.example`.

Never commit actual secrets.

---

## 7. Environment Variables

Required configuration includes:

```env
NODE_ENV=development

PORT=5000

MONGODB_URI=

REDIS_URL=

JWT_SECRET=
JWT_REFRESH_SECRET=

AI_API_KEY=
AI_MODEL=

GOOGLE_CLIENT_ID=
GOOGLE_MAPS_API_KEY=

WEATHER_API_KEY=

FRONTEND_URL=http://localhost:5173
```

Each service should have access only to the environment variables it needs.

---

## 8. Running the Application

Start Redis and MongoDB if using local services.

Backend:

```bash
cd backend
npm run dev
```

Frontend:

```bash
cd frontend
npm run dev
```

Workers:

```bash
cd workers
npm run dev
```

Recommended package scripts:

```json
{
  "scripts": {
    "dev": "nodemon src/app.js",
    "start": "node src/app.js"
  }
}
```

Worker scripts:

```json
{
  "scripts": {
    "dev": "nodemon src/index.js",
    "start": "node src/index.js"
  }
}
```

---

## 9. Scalability

NOCK is designed with a target of supporting 1,000 concurrent users.

Scalability mechanisms:

- Stateless API instances
- Horizontal API scaling
- Redis caching
- BullMQ background processing
- Controlled AI concurrency
- Database indexing
- CDN-based static delivery
- API rate limiting
- External API quota management

The target must be verified through load testing. Supporting 1,000 active users does not automatically mean supporting 1,000 simultaneous AI generations.

---

## 10. Security

- JWT authentication
- Secure password hashing
- Google OAuth verification
- Request validation
- Rate limiting
- CORS configuration
- Helmet security headers
- Environment-based secrets
- Ownership checks for private trips
- API key restrictions
- HTTPS
- Secure error handling

---

## 11. Testing

Testing tools:

- Jest / Vitest
- Supertest
- Postman
- k6
- Sentry

Important load-testing scenarios:

1. 1,000 users browsing the dashboard.
2. 1,000 users retrieving saved trips.
3. 1,000 users submitting generation jobs.
4. Multiple workers processing queued jobs.
5. Database performance under concurrent traffic.

---

## 12. Documentation

| Document | Description |
|---|---|
| README.md | Project overview and setup |
| SYSTEM_DESIGN.md | Architecture and workflows |
| API.md | API endpoints and contracts |
| DEPLOYMENT.md | Docker, infrastructure and deployment |

---

## 13. Development Principles

- Keep controllers thin.
- Put business logic in services.
- Validate every incoming request.
- Never expose AI keys to frontend.
- Never block API requests with long-running AI operations.
- Use queues for expensive background tasks.
- Cache frequently requested external data.
- Use database indexes appropriately.
- Write reusable modules.
- Monitor errors and performance.
- Test before production deployment.

---

## 14. Project Status

NOCK is designed to evolve through these stages:

- [ ] Project initialization
- [ ] Frontend architecture
- [ ] Backend architecture
- [ ] Authentication
- [ ] Trip management
- [ ] AI integration
- [ ] Google Maps integration
- [ ] Weather integration
- [ ] Redis caching
- [ ] BullMQ workers
- [ ] Docker deployment
- [ ] CI/CD pipeline
- [ ] Load testing
- [ ] Production launch

---

## 15. License

Choose and add an appropriate open-source or proprietary license before public distribution.

---

**NOCK — Plan smarter. Travel farther.**
