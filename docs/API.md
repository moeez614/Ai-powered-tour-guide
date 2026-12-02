
# NOCK — API Documentation

**Base URL (Development):**

```text
http://localhost:5000/api/v1
```

**Base URL (Production):**

```text
https://api.your-domain.com/api/v1
```

All endpoints use JSON unless otherwise specified.

---

# 1. API Standards

## HTTP Methods

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or start operations |
| PATCH | Update resources |
| PUT | Replace resources |
| DELETE | Delete resources |

## Standard Response Format

Success:

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Invalid request",
  "errors": []
}
```

## HTTP Status Codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 202 | Accepted for background processing |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 422 | Validation Error |
| 429 | Rate Limit Exceeded |
| 500 | Internal Server Error |
| 502 | External Provider Error |
| 503 | Service Unavailable |

---

# 2. Authentication APIs

Base path:

```text
/api/v1/auth
```

## 2.1 Register

**POST** `/auth/register`

Request:

```json
{
  "name": "Moeez Ali",
  "email": "user@example.com",
  "password": "StrongPassword123"
}
```

Response:

```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "user": {
      "id": "user_123",
      "name": "Moeez Ali",
      "email": "user@example.com"
    }
  }
}
```

## 2.2 Login

**POST** `/auth/login`

Request:

```json
{
  "email": "user@example.com",
  "password": "StrongPassword123"
}
```

Response:

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user_123",
      "name": "Moeez Ali"
    }
  }
}
```

Authentication tokens should be delivered using secure, HTTP-only cookies or an appropriately secured token strategy.

## 2.3 Google Login

**POST** `/auth/google`

Request:

```json
{
  "credential": "GOOGLE_ID_TOKEN"
}
```

The backend must verify the Google ID token and its audience before authenticating the user.

## 2.4 Refresh Token

**POST** `/auth/refresh`

Uses the secure refresh-token cookie.

## 2.5 Logout

**POST** `/auth/logout`

Invalidates the refresh-token session and clears authentication cookies.

---

# 3. User APIs

Base path:

```text
/api/v1/users
```

Authentication required.

## 3.1 Get Current User

**GET** `/users/me`

Response:

```json
{
  "success": true,
  "data": {
    "id": "user_123",
    "name": "Moeez Ali",
    "email": "user@example.com",
    "preferences": {
      "travelStyle": "adventure",
      "currency": "PKR"
    }
  }
}
```

## 3.2 Update Profile

**PATCH** `/users/me`

Request:

```json
{
  "name": "Updated Name",
  "preferences": {
    "travelStyle": "adventure",
    "currency": "PKR"
  }
}
```

---

# 4. Trip APIs

Base path:

```text
/api/v1/trips
```

Authentication required.

## 4.1 Generate Trip

**POST** `/trips/generate`

Starts asynchronous AI trip generation.

Request:

```json
{
  "origin": "Lahore, Pakistan",
  "destination": "Hunza, Pakistan",
  "startDate": "2027-06-10",
  "endDate": "2027-06-15",
  "budget": 80000,
  "currency": "PKR",
  "travelers": 2,
  "travelStyle": "adventure",
  "transport": "car",
  "preferences": [
    "mountains",
    "photography",
    "local food"
  ]
}
```

Headers:

```text
Authorization: Bearer <access-token>
Idempotency-Key: <unique-request-key>
```

Response:

**HTTP 202 Accepted**

```json
{
  "success": true,
  "message": "Trip generation started",
  "data": {
    "tripId": "trip_123",
    "jobId": "job_123",
    "status": "queued",
    "progress": 0
  }
}
```

## 4.2 Get All Trips

**GET** `/trips`

Optional query parameters:

```text
?page=1&limit=10&status=completed
```

Response:

```json
{
  "success": true,
  "data": {
    "trips": [],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 0,
      "totalPages": 0
    }
  }
}
```

## 4.3 Get Trip Details

**GET** `/trips/:tripId`

Response:

```json
{
  "success": true,
  "data": {
    "tripId": "trip_123",
    "title": "Hunza Adventure",
    "destination": "Hunza",
    "status": "completed",
    "itinerary": []
  }
}
```

## 4.4 Update Trip

**PATCH** `/trips/:tripId`

Request:

```json
{
  "title": "My Hunza Adventure",
  "budget": 90000
}
```

Only allow explicitly editable fields.

## 4.5 Delete Trip

**DELETE** `/trips/:tripId`

Response:

```json
{
  "success": true,
  "message": "Trip deleted successfully"
}
```

All trip operations must verify that the authenticated user owns the requested trip.

---

# 5. Job APIs

Base path:

```text
/api/v1/jobs
```

## 5.1 Get Job Status

**GET** `/jobs/:jobId`

Response:

```json
{
  "success": true,
  "data": {
    "jobId": "job_123",
    "tripId": "trip_123",
    "status": "processing",
    "progress": 45,
    "stage": "ai_generation",
    "message": "Generating your itinerary"
  }
}
```

Possible statuses:

```text
queued
processing
completed
failed
cancelled
```

## 5.2 Stream Job Progress

**GET** `/jobs/:jobId/events`

Content-Type:

```text
text/event-stream
```

Example events:

```text
event: progress
data: {"progress":15,"stage":"destination_research"}

event: progress
data: {"progress":45,"stage":"ai_generation"}

event: progress
data: {"progress":85,"stage":"validation"}

event: completed
data: {"status":"completed","tripId":"trip_123"}
```

The server must verify ownership before opening the event stream.

## 5.3 Cancel Job

**POST** `/jobs/:jobId/cancel`

Response:

```json
{
  "success": true,
  "message": "Cancellation requested"
}
```

Cancellation must be cooperative. Workers should check cancellation state between processing stages.

---

# 6. Places APIs

Base path:

```text
/api/v1/places
```

## 6.1 Search Places

**GET** `/places/search`

Query parameters:

```text
?destination=Hunza&type=attraction
```

Response:

```json
{
  "success": true,
  "data": {
    "places": [
      {
        "placeId": "provider_place_123",
        "name": "Attabad Lake",
        "category": "attraction",
        "coordinates": {
          "latitude": 36.325,
          "longitude": 74.865
        }
      }
    ]
  }
}
```

## 6.2 Place Details

**GET** `/places/:placeId`

Returns supported provider information for a specific place.

---

# 7. Route APIs

Base path:

```text
/api/v1/routes
```

## 7.1 Calculate Route

**POST** `/routes/calculate`

Request:

```json
{
  "origin": {
    "latitude": 31.5204,
    "longitude": 74.3587
  },
  "destination": {
    "latitude": 36.3167,
    "longitude": 74.65
  },
  "travelMode": "DRIVE"
}
```

Response:

```json
{
  "success": true,
  "data": {
    "distanceMeters": 0,
    "durationSeconds": 0,
    "polyline": null,
    "provider": "google_routes"
  }
}
```

Distance and duration values must come from the routing provider, not AI-generated guesses.

---

# 8. Weather APIs

Base path:

```text
/api/v1/weather
```

## 8.1 Get Forecast

**GET** `/weather/forecast`

Query parameters:

```text
?latitude=36.3167&longitude=74.65
```

Response:

```json
{
  "success": true,
  "data": {
    "temperature": 18,
    "condition": "Cloudy",
    "forecast": []
  }
}
```

Forecast availability depends on the weather provider and its supported date range.

---

# 9. Favorites APIs

Base path:

```text
/api/v1/favorites
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/favorites` | Get favorites |
| POST | `/favorites` | Add favorite |
| DELETE | `/favorites/:id` | Remove favorite |

Add favorite:

```json
{
  "placeId": "provider_place_123",
  "name": "Attabad Lake"
}
```

---

# 10. API Rate Limits

Example initial policies:

| Operation | Example limit |
|---|---|
| Login | 5 attempts / minute |
| General API | 100 requests / minute |
| Trip generation | 2 requests / day for free users |
| Places search | 30 requests / minute |
| Weather | 20 requests / minute |

These are initial policy examples. Implement user-based and IP-based limits, with separate limits for expensive provider operations.

Return HTTP 429 when limits are exceeded.

---

# 11. API Security

- Validate every request.
- Authenticate protected endpoints.
- Check resource ownership.
- Never trust user-supplied user IDs.
- Restrict CORS origins.
- Keep provider keys server-side.
- Validate Google OAuth credentials.
- Sanitize database inputs.
- Use HTTPS.
- Do not expose internal error traces.
- Apply request-size limits.

---

# 12. API Versioning

All endpoints use:

```text
/api/v1/
```

Future incompatible API changes should use a new version.

---

**NOCK API — Consistent, secure, scalable.**
