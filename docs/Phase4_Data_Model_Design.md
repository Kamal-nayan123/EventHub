# Phase 4: Data Model Design

Although the system uses an in-memory database, the models are designed relationally.

## 1. Entities

### User
```typescript
interface User {
  id: string; // UUID
  name: string;
  email: string;
  passwordHash: string;
  role: 'Admin' | 'Organizer' | 'Participant';
  createdAt: Date;
  updatedAt: Date;
}
```

### Event
```typescript
interface Event {
  id: string; // UUID
  organizerId: string; // FK to User
  title: string;
  description: string;
  category: string;
  date: Date;
  location: string;
  capacity: number;
  price: number;
  status: 'Draft' | 'Published' | 'Completed' | 'Cancelled';
  createdAt: Date;
  updatedAt: Date;
}
```

### Ticket
```typescript
interface Ticket {
  id: string; // UUID
  eventId: string; // FK to Event
  userId: string; // FK to User
  qrCode: string; // Mocked QR string
  status: 'Valid' | 'Used' | 'Cancelled';
  purchasedAt: Date;
}
```

### Session
```typescript
interface Session {
  id: string; // UUID
  eventId: string; // FK to Event
  title: string;
  description: string;
  speaker: string;
  startTime: Date;
  endTime: Date;
}
```

### Attendance
```typescript
interface Attendance {
  id: string; // UUID
  eventId: string; // FK to Event
  userId: string; // FK to User
  checkInTime: Date;
}
```

## 2. In-Memory Implementation

The database will be a singleton class containing arrays:

```typescript
class InMemoryDatabase {
  public users: User[] = [];
  public events: Event[] = [];
  public tickets: Ticket[] = [];
  public sessions: Session[] = [];
  public attendance: Attendance[] = [];

  // Implementation details...
}
```

## 3. Relationships

- **User (1) to Event (N)**: An Organizer can create multiple events.
- **Event (1) to Ticket (N)**: An Event has multiple tickets sold.
- **User (1) to Ticket (N)**: A Participant can buy multiple tickets.
- **Event (1) to Session (N)**: An Event can have multiple sessions.
- **Event (1) to Attendance (N)**: An Event has multiple attendance records.
