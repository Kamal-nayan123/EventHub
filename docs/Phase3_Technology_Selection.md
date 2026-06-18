# Phase 3: Technology Selection

## 1. Frontend

- **Framework**: Next.js (React)
  - *Reasoning*: Next.js provides robust routing (App Router), server-side rendering capabilities, and an excellent developer experience. It aligns well with enterprise standards.
- **Language**: TypeScript
  - *Reasoning*: Enforces type safety, reducing runtime errors and improving codebase self-documentation, critical for maintainability in large teams.
- **Styling**: Tailwind CSS
  - *Reasoning*: Utility-first CSS allows for rapid UI development, consistent design tokens, and highly optimized production builds.
- **State Management**: React Context / Hooks
  - *Reasoning*: For this scale, avoiding heavy libraries like Redux simplifies development (KISS). React Context is sufficient for global state (e.g., Auth, Theme).

## 2. Backend

- **Runtime**: Node.js
  - *Reasoning*: High performance for I/O bound tasks, vast ecosystem, and enables full-stack JavaScript/TypeScript.
- **Framework**: Express.js
  - *Reasoning*: Lightweight, unopinionated, and highly extensible, allowing for the precise implementation of Clean Architecture without framework bloat.
- **Language**: TypeScript
  - *Reasoning*: Crucial for typing the domain models and ensuring the Repository patterns strictly adhere to interfaces, particularly important when mocking a database.

## 3. Storage

- **Mechanism**: In-Memory Arrays and Maps encapsulated within a Singleton `InMemoryDatabase` class.
  - *Reasoning*: Satisfies the strict constraint of not using external databases.
- **Pattern**: Repository Pattern
  - *Reasoning*: Abstracts the storage mechanism. When the project eventually migrates to a real DB, only the Repository layer implementation changes; Services and Controllers remain untouched.

## 4. Testing

- **Backend**: Jest and Supertest
  - *Reasoning*: Industry standard for unit and integration testing Node.js APIs. Supertest allows for easy HTTP endpoint testing without starting the server.

## 5. Documentation

- **Format**: Markdown
  - *Reasoning*: Easily versioned, universally understood, and natively rendered by Git hosting platforms.
