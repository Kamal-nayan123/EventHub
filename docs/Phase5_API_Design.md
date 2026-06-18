# Phase 5: API Design

## Authentication Endpoints

### 1. Register User
- **URL**: `/api/auth/register`
- **Method**: `POST`
- **Auth**: None
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword",
    "role": "Participant"
  }
  ```
- **Response** (201 Created):
  ```json
  {
    "message": "User registered successfully",
    "token": "jwt.token.here"
  }
  ```

### 2. Login
- **URL**: `/api/auth/login`
- **Method**: `POST`
- **Auth**: None
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword"
  }
  ```
- **Response** (200 OK):
  ```json
  {
    "token": "jwt.token.here",
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "role": "Participant"
    }
  }
  ```

## Event Endpoints

### 3. Get All Events (Discover)
- **URL**: `/api/events`
- **Method**: `GET`
- **Auth**: Optional
- **Query Params**: `?category=tech&page=1&limit=10`
- **Response** (200 OK): List of Event objects.

### 4. Create Event
- **URL**: `/api/events`
- **Method**: `POST`
- **Auth**: Required (Role: Organizer, Admin)
- **Request Body**:
  ```json
  {
    "title": "Tech Conf 2024",
    "description": "A great tech conference.",
    "category": "Technology",
    "date": "2024-10-15T09:00:00Z",
    "location": "Convention Center",
    "capacity": 500,
    "price": 100
  }
  ```
- **Response** (201 Created): Event object.

### 5. Book Ticket
- **URL**: `/api/events/:id/book`
- **Method**: `POST`
- **Auth**: Required (Role: Participant)
- **Response** (201 Created): Ticket object with QR code.

### 6. Get AI Recommendations
- **URL**: `/api/ai/recommendations`
- **Method**: `GET`
- **Auth**: Required
- **Response** (200 OK):
  ```json
  {
    "recommendedEvents": [ ... ],
    "networkingSuggestions": [ ... ]
  }
  ```
