<div align="center">

# Metro Bus Management System

**A full-stack web application for managing a bus fleet, its routes and its passengers.**

![Java](https://img.shields.io/badge/Java-21-437291)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-4.2-6DB33F)
![Next.js](https://img.shields.io/badge/Next.js-16-000000)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1)

</div>

![Fleet overview](docs/screenshots/buses.png)

## Features

- **Buses:** add, view, search, update and delete, with status and route assignment
- **Routes:** manage origins and destinations, and see how many buses serve each route
- **Passengers:** manage contact details and assign passengers to buses
- **Validation:** checks in the browser and again on the server, with readable error messages
- **Business rules:**
  - Bus numbers, registration numbers, route codes and passenger emails are unique
  - A bus cannot hold more passengers than its seating capacity
  - A bus with passengers, or a route with buses, cannot be deleted

## Screenshots

| Add a bus | Routes |
| --- | --- |
| ![Add bus form](docs/screenshots/add-bus.png) | ![Route directory](docs/screenshots/routes.png) |

| Passengers |
| --- |
| ![Passenger directory](docs/screenshots/passengers.png) |

## Architecture

```mermaid
flowchart LR
    UI[Next.js frontend] -->|REST / JSON| C[Controllers]
    subgraph API[Spring Boot API]
        C --> S[Services]
        S --> R[Repositories]
    end
    R --> DB[(PostgreSQL)]
```

| Layer | Responsibility |
| --- | --- |
| Controller | Handles HTTP requests and validates input |
| Service | Applies business rules within transactions |
| Repository | Reads and writes data through Spring Data JPA |
| DTO | Defines the fields a client may send |
| Exception handler | Returns consistent error responses |

### Data model

```mermaid
erDiagram
    ROUTE |o--o{ BUS : serves
    BUS |o--o{ PASSENGER : carries
```

## Getting started

### Prerequisites

- Java 21
- Node.js 20.9 or later
- Docker (for PostgreSQL)

### 1. Start the database

From the project root:

```bash
docker compose up -d postgres
```

### 2. Start the API

```bash
cd mbm-system
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
```

### 3. Start the frontend

In a second terminal, from the project root:

```bash
cd frontend
npm install
npm run dev
```

| Service | URL |
| --- | --- |
| Application | http://localhost:3000 |
| API | http://localhost:8080/api |
| API documentation (Swagger UI) | http://localhost:8080/swagger-ui.html |

## Configuration

The defaults work for local development. Override them with environment variables if needed.

| Variable | Default |
| --- | --- |
| `SPRING_DATASOURCE_URL` | `jdbc:postgresql://localhost:5432/mbm_system` |
| `SPRING_DATASOURCE_USERNAME` | `mbm_user` |
| `SPRING_DATASOURCE_PASSWORD` | `mbm_password` (local development only) |
| `FRONTEND_ORIGIN` | `http://localhost:3000` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8080/api` |

## API reference

| Resource | Method and path | Description |
| --- | --- | --- |
| Buses | `GET /api/buses?q={term}` | List or search buses |
| | `GET /api/buses/{id}` | Get one bus |
| | `POST /api/buses` | Create a bus |
| | `PUT /api/buses/{id}` | Update a bus |
| | `DELETE /api/buses/{id}` | Delete a bus |
| Routes | `GET`, `POST /api/routes` | List or create routes |
| | `PUT`, `DELETE /api/routes/{id}` | Update or delete a route |
| Passengers | `GET`, `POST /api/passengers` | List or create passengers |
| | `PUT`, `DELETE /api/passengers/{id}` | Update or delete a passenger |

Example request:

```json
POST /api/buses
{
  "busNumber": "MB-104",
  "registrationNumber": "NB-4521",
  "model": "Ashok Leyland Viking",
  "capacity": 48,
  "status": "ACTIVE",
  "routeId": 1
}
```

Errors include a `status` code and a readable `detail` message.

## Project structure

```text
├── compose.yaml
├── mbm-system/              Spring Boot API
│   └── src/main/java/.../
│       ├── controller/
│       ├── service/
│       ├── repository/
│       ├── entity/
│       ├── dto/
│       ├── exception/
│       └── config/
└── frontend/                Next.js application
    ├── app/                 Pages
    ├── components/          Reusable UI components
    ├── context/             Shared data provider
    ├── hooks/               Shared logic
    └── lib/                 API client and types
```

## Tests

```bash
cd mbm-system
./mvnw test
```

Tests run against an in-memory H2 database.

## Roadmap

- Authentication and role-based access
- Pagination and server-side search in the interface
- Database locking for concurrent seat assignment
- Database migrations with Flyway
- Wider automated test coverage
- Scheduling, driver management and ticketing
