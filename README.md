# Weather API Wrapper Service

A backend REST API that wraps the [Visual Crossing Weather API](https://www.visualcrossing.com/), with Redis caching and rate limiting.

Built as part of the [roadmap.sh backend projects](https://roadmap.sh/projects/weather-api-wrapper-service).

## Features

- Fetch current weather data for any city
- Redis caching with 12-hour TTL to minimize external API calls
- Rate limiting to protect against abuse
- Environment-based configuration for API keys

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Cache:** Redis
- **HTTP Client:** Axios

## Prerequisites

- Node.js 18+
- Redis running locally (`redis-cli ping` should return `PONG`)
- A free [Visual Crossing API key](https://www.visualcrossing.com/)

## Setup

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory:

```
WEATHER_API_KEY=your_visual_crossing_api_key
REDIS_URL=redis://localhost:6379
```

3. Start the development server:

```bash
npm run dev
```

The server runs on `http://localhost:3001`.

## API

### Get weather for a city

```
GET /weather?city={city}
```

**Example:**

```
GET /weather?city=London
```

**Success response `200`:**

```json
{
  "address": "London, England, United Kingdom",
  "currentConditions": {
    "temp": 12.5,
    "conditions": "Partially cloudy",
    "humidity": 76,
    ...
  },
  ...
}
```

**Error responses:**

| Status | Reason |
|--------|--------|
| `400` | No city provided |
| `404` | City not found |
| `429` | Rate limit exceeded |
| `500` | Internal server error |

## Rate Limiting

100 requests per 15 minutes per IP.
