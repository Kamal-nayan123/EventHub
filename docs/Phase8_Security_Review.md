# Phase 8: Security Review

## 1. Authentication (JWT)
- Uses secure, signed JSON Web Tokens.
- Tokens have short expirations in production (mocked with reasonable defaults here).
- Secret keys are stored in environment variables.

## 2. Authorization (RBAC)
- Endpoints are protected by middleware that checks not just token validity, but also the user's role against required roles (e.g., only Admin/Organizer can create events).

## 3. Data Protection
- **Password Hashing**: Plaintext passwords are never stored. `bcryptjs` is used to salt and hash passwords.

## 4. Input Validation
- Prevents malformed data from corrupting the in-memory store.
- **SQL Injection**: N/A for in-memory, but by using the Repository pattern, future DB migrations will use ORMs/parameterized queries, preventing SQLi by design.

## 5. Web Vulnerabilities (OWASP)
- **XSS**: React/Next.js inherently protects against XSS by escaping data in JSX.
- **CSRF**: Mitigated by using standard Authorization headers (Bearer tokens) rather than cookies for the API.
- **CORS**: Configured strictly in the Express backend to only allow the frontend origin.

## 6. Architecture Future-Proofing
The system abstracts data access. If moved to a real DB, security considerations at the storage level (encryption at rest) become externalized from the application logic.
