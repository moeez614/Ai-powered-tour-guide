
# NOCK — System Design Document

**Project:** NOCK — AI-Powered Trip Planner  
**Architecture:** Modular MERN + Background Workers  
**Scalability Target:** 1,000 Concurrent Users  
**Document Version:** 1.0

---

# 1. Introduction

NOCK is an AI-powered trip planning platform designed to generate personalized travel itineraries using artificial intelligence and real-world travel information.

The system collects travel preferences from users, retrieves relevant information from external services, generates itineraries, and stores the results.

The architecture must support:

- Concurrent users
- Asynchronous AI processing
- External API integrations
- Scalable background workers
- Reliable database operations
- Cost-effective API usage
- Secure user data

# 2. Functional Requirements

## 2.1 User Management

- User registration
- User login
- Google authentication
- User profile
- Travel preferences
- Saved trips
- Favorite destinations

## 2.2 Trip Management

- Create trip
- Generate itinerary
- View itinerary
- Edit itinerary
- Delete trip
- Duplicate trip
- Share trip (future feature)

## 2.3 AI Features

- Destination recommendations
- Personalized itinerary generation
- Daily activity planning
- Budget estimation
- Alternative suggestions
- Travel preference analysis

## 2.4 Travel Integrations

- Google Maps
- Google Places
- Google Routes
- Weather provider
- Currency exchange provider (optional)

# 3. Non-Functional Requirements

| Requirement | Target |
|---|---|
| Concurrent users | 1,000 |
| API availability | 99.9% target |
| Basic API P95 | Under 500 ms target |
| Error rate | Below 1% target |
| AI processing | Asynchronous |
| Security | JWT + HTTPS |
| Scalability | Horizontal |
| Database | Indexed MongoDB |
| Caching | Redis |
| Job processing | BullMQ |

These are engineering targets, not guaranteed performance figures. Validate them through load testing.

# 4. High-Level Architecture

```mermaid
flowchart TD
    USER[Users] --> CDN[Cloudflare CDN / WAF]
    CDN --> FRONTEND[React Frontend]
    FRONTEND --> LB[Load Balancer]

    LB --> API1[Express API 1]
    LB --> API2[Express API 2]
    LB --> API3[Express API N]

    API1 --> REDIS[(Redis)]
    API2 --> REDIS
    API3 --> REDIS

    API1 --> MONGO[(MongoDB)]
    API2 --> MONGO
    API3 --> MONGO

    API1 --> QUEUE[BullMQ Queue]
    API2 --> QUEUE
    API3 --> QUEUE

    QUEUE --> W1[AI Worker 1]
    QUEUE --> W2[AI Worker 2]
    QUEUE --> W3[AI Worker N]

    W1 --> AI[AI Provider]
    W2 --> AI
    W3 --> AI

    W1 --> MAP[Maps / Places / Routes]
    W2 --> MAP
    W3 --> MAP

    W1 --> WEATHER[Weather Provider]
    W2 --> WEATHER
    W3 --> WEATHER

    W1 --> MONGO
    W2 --> MONGO
    W3 --> MONGO
```

# 5. Architecture Components

## 5.1 Frontend Layer

**Technology:** React + Vite

Responsibilities:

- User interface
- Authentication interface
- Trip creation form
- Itinerary display
- Interactive maps
- Trip editing
- Progress updates
- Dashboard

The frontend communicates with the backend using REST APIs.

It must never directly access private AI API keys.

## 5.2 API Layer

**Technology:** Node.js + Express

Responsibilities:

- Authentication
- Request validation
- Authorization
- Trip management
- Job creation
- API rate limiting
- Cache access
- Response formatting

The API layer should remain stateless so multiple instances can run behind a load balancer.

## 5.3 Database Layer

**Technology:** MongoDB

Stores:

- Users
- Trips
- Itineraries
- Favorites
- Saved destinations
- Generation metadata

## 5.4 Cache Layer

**Technology:** Redis

Responsibilities:

- Destination caching
- Places caching
- Weather caching
- Rate limiting
- Job queues
- Temporary data
- Distributed coordination

## 5.5 Background Processing Layer

**Technology:** BullMQ

Responsibilities:

- AI itinerary generation
- Destination research
- Travel information retrieval
- Budget calculations
- Data validation
- Notifications

AI generation should not block normal HTTP requests.

# 6. Complete Trip Generation Workflow

```mermaid
sequenceDiagram
    actor User
    participant FE as React Frontend
    participant API as Express API
    participant DB as MongoDB
    participant R as Redis
    participant W as AI Worker
    participant EXT as External APIs
    participant AI as AI Provider

    User->>FE: Submit trip details
    FE->>API: POST /trips/generate
    API->>API: Authenticate and validate
    API->>R: Check rate limit and cache
    API->>DB: Create trip record
    API->>R: Add generation job
    API-->>FE: Return tripId and jobId

    R->>W: Deliver job
    W->>EXT: Search destinations and places
    EXT-->>W: Return real travel data
    W->>AI: Generate structured itinerary
    AI-->>W: Return itinerary JSON
    W->>W: Validate and normalize
    W->>DB: Save completed itinerary
    W->>R: Update job status

    FE->>API: GET /jobs/:jobId
    API-->>FE: Return progress
    FE->>API: GET /trips/:tripId
    API-->>FE: Return itinerary
    FE-->>User: Display completed trip
```

# 7. AI Processing Pipeline

The AI processing pipeline should have independent stages.

## Stage 1: Request Validation

Validate:

- Origin
- Destination
- Start date
- End date
- Budget
- Currency
- Number of travelers
- Travel preferences
- Transportation type

Reject invalid requests before creating expensive jobs.

## Stage 2: Destination Research

Retrieve:

- Attractions
- Restaurants
- Hotels (where supported)
- Coordinates
- Opening hours (where available)
- Routes
- Weather forecast

Use external providers and cache reusable results.

## Stage 3: Data Normalization

Convert provider responses into a common internal structure.

Example:

```json
{
  "providerId": "place_123",
  "name": "Attabad Lake",
  "category": "attraction",
  "coordinates": {
    "latitude": 36.325,
    "longitude": 74.865
  },
  "source": "google_places"
}
```

## Stage 4: AI Itinerary Generation

The AI receives:

- User requirements
- Destination information
- Available attractions
- Travel dates
- Budget
- Traveler count
- Transportation
- Weather information

The AI returns structured JSON.

The AI should select from researched locations instead of inventing places.

## Stage 5: Validation

Validate:

- Number of trip days
- Activity schedule
- Valid place references
- Travel time
- Budget totals
- Required JSON fields
- Date consistency

Use Zod for schema validation.

## Stage 6: Persistence

Save validated results in MongoDB.

Update the generation job to completed.

# 8. Database Design

## Users Collection

```json
{
  "_id": "ObjectId",
  "name": "User Name",
  "email": "user@example.com",
  "passwordHash": null,
  "authProvider": "google",
  "preferences": {
    "travelStyle": "adventure",
    "currency": "PKR"
  },
  "createdAt": "Date"
}
```

## Trips Collection

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "title": "Hunza Adventure",
  "origin": "Lahore",
  "destination": "Hunza",
  "startDate": "Date",
  "endDate": "Date",
  "budget": 80000,
  "currency": "PKR",
  "travelers": 2,
  "status": "completed",
  "itinerary": [],
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Jobs Collection

```json
{
  "_id": "ObjectId",
  "jobId": "job_123",
  "userId": "ObjectId",
  "tripId": "ObjectId",
  "status": "processing",
  "progress": 45,
  "stage": "ai_generation",
  "attempts": 1,
  "error": null,
  "createdAt": "Date",
  "completedAt": null
}
```

## Places Collection

```json
{
  "_id": "ObjectId",
  "providerPlaceId": "google_place_123",
  "name": "Attabad Lake",
  "category": "attraction",
  "coordinates": {
    "type": "Point",
    "coordinates": [74.865, 36.325]
  },
  "destination": "Hunza",
  "expiresAt": "Date"
}
```

# 9. Database Indexing

Recommended indexes:

```javascript
// User email
db.users.createIndex(
  { email: 1 },
  { unique: true }
);

// User trips
db.trips.createIndex({
  userId: 1,
  createdAt: -1
});

// Trip status
db.trips.createIndex({
  status: 1,
  createdAt: -1
});

// Jobs
db.jobs.createIndex({
  jobId: 1
}, {
  unique: true
});

// Place provider ID
db.places.createIndex({
  providerPlaceId: 1
}, {
  unique: true
});

// Geospatial search
db.places.createIndex({
  "coordinates": "2dsphere"
});
```

# 10. Redis Architecture

Redis provides caching and queue infrastructure.

Example cache keys:

```text
nock:destination:hunza
nock:places:hunza:attractions
nock:weather:hunza
nock:route:lahore:hunza
nock:rate:user:123
```

Suggested TTL:

| Data | TTL |
|---|---|
| Destination data | 24 hours |
| Places | 12 hours |
| Weather | 1 hour |
| Route data | 12 hours |
| Rate-limit keys | Policy dependent |
| Completed trip | Until edited or invalidated |

Never cache private user data under a shared key.

# 11. Handling 1,000 Concurrent Users

The system uses multiple layers of scalability.

## API Scaling

```text
             Load Balancer
                   |
          -------------------
          |        |        |
        API 1    API 2    API N
          |        |        |
          -------------------
                   |
                 Redis
                   |
                MongoDB
```

Run multiple stateless API instances.

## AI Worker Scaling

```text
           1,000 Generation Jobs
                    |
                BullMQ
                    |
          ---------------------
          |        |          |
        Worker 1 Worker 2  Worker N
          |        |          |
          ---------------------
                    |
                AI Provider
```

Worker concurrency must respect provider rate limits, available resources, and budget.

## Important Controls

- Queue-based processing
- User rate limits
- AI concurrency limits
- Duplicate job prevention
- Redis caching
- Database indexing
- Retry with exponential backoff
- Job timeouts
- Dead-letter / failed-job handling

# 12. Reliability and Failure Handling

| Failure | Solution |
|---|---|
| AI provider unavailable | Retry or fallback provider |
| HTTP 429 | Respect Retry-After |
| Redis unavailable | Fail safely; do not silently lose jobs |
| MongoDB unavailable | Retry transient operations |
| Worker crashes | BullMQ job recovery |
| Invalid AI JSON | Repair attempt and schema validation |
| External API timeout | Bounded retry |
| Duplicate request | Idempotency key |
| Queue overload | Backpressure and admission limits |

Jobs should be idempotent so retrying a job does not create duplicate trips.

# 13. Security Design

- HTTPS
- JWT access and refresh tokens
- Password hashing
- Google OAuth verification
- Zod request validation
- Helmet
- CORS allowlist
- User-based rate limiting
- Authorization on trip ownership
- Secrets in environment variables
- Restricted external API keys
- No private keys in frontend
- Secure logging

# 14. Performance Monitoring

Monitor:

- Requests per second
- Concurrent connections
- P50 / P95 / P99 latency
- HTTP error rate
- MongoDB query latency
- Redis latency
- Cache hit rate
- Queue waiting time
- Active workers
- Failed jobs
- AI tokens per generation
- AI cost per trip
- External API quota usage

Suggested tools:

- Sentry
- Prometheus
- Grafana
- k6

# 15. Architecture Evolution

### Phase 1 — Modular Monolith

React + Express + MongoDB + AI.

### Phase 2 — Background Processing

Introduce Redis and BullMQ.

### Phase 3 — Horizontal Scaling

Multiple API instances and independent worker pools.

### Phase 4 — Production Optimization

Monitoring, caching, CI/CD, security and load testing.

### Phase 5 — Advanced Scaling

Autoscaling, advanced observability, database optimization and service separation where justified.

---

**Architecture Principle:**

Keep normal API requests fast. Process expensive AI tasks asynchronously. Use real travel data. Validate every AI result. Scale workers independently from API servers.

**NOCK — Plan smarter. Travel farther.**
