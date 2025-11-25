# NestJS Backend Template

A production-ready NestJS backend template with TypeORM, MongoDB, Redis, and Swagger.

## Tech Stack

- **Framework**: NestJS
- **Runtime**: Bun / Node.js
- **Databases**: PostgreSQL (TypeORM) + MongoDB (Mongoose)
- **Cache**: Redis (ioredis)
- **Documentation**: Swagger/OpenAPI
- **Logging**: Pino
- **Validation**: class-validator + class-transformer

## Project Structure

```
src/
├── common/
│   ├── config/         # Configuration module
│   ├── constants/      # Enums and constants
│   ├── decorators/     # Custom decorators
│   ├── dto/            # Shared DTOs
│   ├── filters/        # Exception filters
│   ├── guards/         # Auth guards
│   ├── interceptors/   # Response interceptors
│   ├── interfaces/     # TypeScript interfaces
│   ├── pipes/          # Validation pipes
│   ├── redis/          # Redis module
│   └── services/       # Shared services
├── config/             # Database configs
├── features/           # Feature modules
│   └── health/         # Health check module
├── app.module.ts
└── main.ts
```

## Getting Started

### Prerequisites

- Bun >= 1.0 (or Node.js >= 18)
- PostgreSQL
- MongoDB
- Redis

### Installation

```bash
# Install dependencies
bun install

# Copy environment file
cp .env.example .env

# Configure your .env file with database credentials

# Run in development
bun run start:dev

# Build for production
bun run build

# Run in production
bun run start:prod
```

### API Documentation

Swagger UI is available at: `http://localhost:3000/api/v1/docs`

## API Response Format

All API responses follow this format:

```json
{
  "status": 200,
  "message": "Success",
  "data": {},
  "errors": [],
  "metadata": {
    "timestamp": "2024-01-01T00:00:00.000Z",
    "path": "/api/v1/endpoint"
  }
}
```

## License

MIT
