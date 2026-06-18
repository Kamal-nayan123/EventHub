# EventSphere

## 1. Project Overview
EventSphere is a comprehensive, enterprise-grade local mock SaaS event management platform. It allows Organizers to create events and Participants to discover and book tickets. All backend data is managed completely in-memory, fulfilling the strict constraint of zero external database dependencies, while maintaining a robust Domain-Driven Design (DDD) Clean Architecture.

## 2. Features
- **Authentication**: JWT-based auth with secure password hashing (bcrypt).
- **Role-Based Access Control**: Admins, Organizers, and Participants have discrete privileges.
- **Event Management**: Full CRUD operations for events (Organizer/Admin only).
- **Ticketing**: Concurrent-safe mock ticket booking with QR code generation.
- **Mock AI Integrations**: AI Recommendation engine endpoints.
- **Modern UI**: Next.js 13+ App Router, Server Components, and Tailwind CSS.
- **DevOps Ready**: Contains Dockerfiles, Docker Compose, Kubernetes manifests, and CI/CD pipelines.

## 3. Folder Structure
```
.
├── backend/                  # Node.js, Express, TypeScript API
│   ├── src/
│   │   ├── controllers/      # HTTP Request handlers
│   │   ├── database/         # InMemoryDatabase Singleton
│   │   ├── middleware/       # Auth & RBAC
│   │   ├── models/           # Domain interfaces
│   │   ├── repositories/     # Data Access layer
│   │   ├── routes/           # Express routing
│   │   └── services/         # Core business logic
│   ├── tests/                # Jest & Supertest suites
│   └── package.json
├── frontend/                 # Next.js React application
│   ├── src/
│   │   ├── app/              # Pages & Layouts
│   │   ├── components/       # Reusable UI elements
│   │   └── lib/              # API and Utils
│   └── package.json
├── docs/                     # Detailed architectural phases (Phases 1-10, 12, 15)
├── k8s/                      # Kubernetes Deployment & Service Manifests
├── .github/workflows/        # CI/CD pipelines
├── docker-compose.yml        # Local multi-container orchestration
└── README.md
```

## 4. Technologies Used
- **Frontend**: React, Next.js, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript, JSONWebToken, Bcrypt.js
- **Storage**: In-Memory Arrays mapped via Repository Pattern
- **Testing**: Jest, Supertest
- **DevOps**: Docker, Kubernetes, GitHub Actions

## 5. Architecture Overview
EventSphere uses a strict 3-tier architecture. The frontend communicates with the backend via RESTful APIs. The backend utilizes the Repository pattern to isolate business logic (Services) from data access (Repositories), allowing the underlying `InMemoryDatabase` to be completely decoupled.

## 6. Installation & Running Locally

### Prerequisites
- Node.js v18+
- npm v9+

### Backend Setup
1. `cd backend`
2. `npm install`
3. `npm run dev` (or `npx tsc && node dist/server.js`)
*Server runs on http://localhost:5000*

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev`
*Client runs on http://localhost:3000*

## 7. Testing Instructions
Run backend tests using Jest:
1. `cd backend`
2. `npm test`

## 8. Environment Variables
- `backend/.env`
  - `PORT=5000`
  - `JWT_SECRET=supersecretkey_for_local_dev`
- `frontend/.env.local`
  - `NEXT_PUBLIC_API_URL=http://localhost:5000/api`

## 9. Known Limitations
- Data is completely ephemeral. Restarting the backend server clears all Users, Events, and Tickets.
- High concurrency might result in memory leaks or slow searches since data structures are unindexed arrays.

## 10. Future Improvements
- Swap the `InMemoryDatabase` implementation in the Repositories for a PostgreSQL Prisma client.
- Add real Stripe payment gateways for ticket booking.
- Connect actual OpenAI API keys to the mock `/ai/recommendations` endpoints.
