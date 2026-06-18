# Phase 7: Backend Design

## 1. Folder Structure

```
backend/src/
├── config/               # Environment variables & constants
├── controllers/          # Request/Response handlers
├── database/             # InMemoryDatabase singleton
├── middleware/           # Auth, Error, Validation middlewares
├── models/               # Domain interfaces (DTOs)
├── repositories/         # Data access layer abstracting the DB
├── routes/               # Express route definitions
├── services/             # Core business logic
├── utils/                # Helper functions (Crypto, JWT)
└── server.ts             # App entry point
```

## 2. Layers

- **Controller**: Parses request body/params, calls Service layer, returns HTTP response. No business logic.
- **Service**: Implements use cases (e.g., booking a ticket, generating AI mock responses). Calls Repository layer.
- **Repository**: Handles CRUD operations. The only layer that interacts with `database/InMemoryDatabase`.

## 3. Validation

- Input validation performed at the middleware level or controller using a library or custom validation logic to ensure Data Transfer Objects (DTOs) match expected schemas.

## 4. Logging

- Standard `console.log/error` configured to represent a basic logging middleware, ensuring traceability for requests and errors.
