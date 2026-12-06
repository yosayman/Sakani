# Sakani

Monorepo for the **Sakani** rental and property management platform, containing both the backend service and the frontend web application.

## Repository Structure

- [`sakani-backend/`](./sakani-backend/README.md) — Spring Boot 4 / Java 21 REST API built with Modular Hexagonal Architecture (`identity` and `propertymanagement` bounded contexts) and MySQL / Spring Data JPA persistence.
- [`sakani-frontend/`](./sakani-frontend/README.md) — Next.js 16 (App Router) / React 19 / TypeScript / Tailwind CSS web application proxying `/api/v1/*` requests to the backend.

## Getting Started

### 1. Backend (`sakani-backend`)

```bash
cd sakani-backend
./mvnw test
./mvnw spring-boot:run
```

> Configure database settings in `sakani-backend/src/main/resources/application.properties` before running locally (`http://localhost:8080` by default).

### 2. Frontend (`sakani-frontend`)

```bash
cd sakani-frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
