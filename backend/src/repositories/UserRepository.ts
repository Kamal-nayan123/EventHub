import { InMemoryDatabase } from '../database/InMemoryDatabase';
import { User } from '../models';
import crypto from 'crypto';

export class UserRepository {
  private db = InMemoryDatabase.getInstance();

  public findAll(): User[] {
    return this.db.users;
  }

  public findById(id: string): User | undefined {
    return this.db.users.find(u => u.id === id);
  }

  public findByEmail(email: string): User | undefined {
    return this.db.users.find(u => u.email === email);
  }

  public create(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const newUser: User = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.db.users.push(newUser);
    return newUser;
  }
}
