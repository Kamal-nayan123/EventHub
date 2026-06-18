# Phase 2: System Design

## 1. Architecture Diagram

The system employs a standard three-tier architecture implemented within a monorepo setup running locally.

```mermaid
graph TD
    Client[Web Browser / React Frontend]
    API[Express.js Backend API]
    DB[In-Memory Database]

    Client -- HTTPS / REST --> API
    API -- In-Memory Read/Write --> DB
```

## 2. Component Diagram

The backend is structured using Domain-Driven Design (DDD) concepts adapted for Clean Architecture.

```mermaid
graph TD
    Controller[Controllers]
    Service[Services / Business Logic]
    Repository[Repositories]
    DB[(In-Memory Arrays)]

    Controller --> Service
    Service --> Repository
    Repository --> DB
```

## 3. Sequence Diagram (Ticket Booking)

```mermaid
sequenceDiagram
    participant P as Participant
    participant C as EventController
    participant S as EventService
    participant R as EventRepository
    participant DB as InMemoryDB

    P->>C: POST /api/events/{id}/book (JWT)
    C->>S: bookTicket(userId, eventId)
    S->>R: getEventById(eventId)
    R->>DB: Query Events Array
    DB-->>R: Event Data
    R-->>S: Event Data
    S->>S: Check Capacity & Availability
    S->>R: createTicket(userId, eventId)
    R->>DB: Insert into Tickets Array
    DB-->>R: Ticket Record
    R-->>S: Ticket Record
    S-->>C: Ticket DTO
    C-->>P: 201 Created (Ticket Details)
```

## 4. Data Flow

1. **Request Reception**: Express router catches the HTTP request.
2. **Middleware Execution**: Authentication (JWT) and validation middleware run.
3. **Controller Handling**: The controller unpacks DTOs and delegates to the Service.
4. **Business Logic Execution**: The Service handles core logic, integrating with external mocked APIs (like AI).
5. **Data Access**: The Repository handles CRUD operations abstracting the `InMemoryDatabase`.
6. **Response Formulation**: Data is sent back through the controller as a standardized JSON response.

## 5. Authentication Flow

1. User sends credentials to `/api/auth/login`.
2. `AuthService` verifies the user in `UserRepository` and checks the hashed password.
3. If valid, generates a signed JWT containing `userId` and `role`.
4. Client stores the JWT (e.g., in localStorage) and sends it in the `Authorization: Bearer <token>` header for protected routes.
5. `authMiddleware` intercepts protected requests, verifies the JWT, and attaches the user context to the request object.
