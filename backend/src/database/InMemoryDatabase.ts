import { User, Event, Ticket } from '../models';
import bcrypt from 'bcryptjs';

export class InMemoryDatabase {
  private static instance: InMemoryDatabase;

  public users: User[] = [];
  public events: Event[] = [];
  public tickets: Ticket[] = [];

  private constructor() {
    this.users.push({
      id: 'admin-id-123',
      name: 'Admin User',
      email: 'admin@eventsphere.com',
      passwordHash: bcrypt.hashSync('admin', 10),
      role: 'Admin',
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }

  public static getInstance(): InMemoryDatabase {
    if (!InMemoryDatabase.instance) {
      InMemoryDatabase.instance = new InMemoryDatabase();
    }
    return InMemoryDatabase.instance;
  }
}
