# Phase 12: Testing Strategy

## 1. Unit Tests (Backend)
- **Tool**: Jest
- **Scope**: Services and Repositories. We verify that the business logic (e.g., ticket booking capacity checks) works correctly in isolation.
- **Coverage**: Aim for high coverage on `AuthService` and `EventService`.

## 2. API Integration Tests (Backend)
- **Tool**: Supertest
- **Scope**: Express Controllers and Routers. These test the HTTP layer, ensuring status codes, JSON responses, and Authentication middleware function correctly.

## 3. UI/Component Tests (Frontend)
- **Tool**: React Testing Library + Jest (Not fully implemented in this mock, but strategy defined).
- **Scope**: Verify that components render conditionally based on props (e.g., EventCard displays correct price).

## 4. End-to-End (E2E) Tests
- **Tool**: Playwright or Cypress (Strategy defined).
- **Scope**: Simulate user flows from login to booking a ticket.

## 5. Test Scenarios Implemented
- **TC01**: Successfully register a new user.
- **TC02**: Successfully log in a user and receive a JWT.
- **TC03**: Reject login with invalid credentials.
- **TC04**: Fetch the list of events publicly.
- **TC05**: Reject event creation if unauthorized.
