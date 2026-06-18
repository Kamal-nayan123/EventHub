import { InMemoryDatabase } from '../database/InMemoryDatabase';
import { Event } from '../models';
import crypto from 'crypto';

export class EventRepository {
  private db = InMemoryDatabase.getInstance();

  public findAll(): Event[] {
    return this.db.events;
  }

  public findById(id: string): Event | undefined {
    return this.db.events.find(e => e.id === id);
  }

  public create(event: Omit<Event, 'id' | 'createdAt' | 'updatedAt'>): Event {
    const newEvent: Event = {
      ...event,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.db.events.push(newEvent);
    return newEvent;
  }

  public update(id: string, updates: Partial<Event>): Event | undefined {
    const eventIndex = this.db.events.findIndex(e => e.id === id);
    if (eventIndex === -1) return undefined;

    this.db.events[eventIndex] = {
      ...this.db.events[eventIndex],
      ...updates,
      updatedAt: new Date()
    };
    return this.db.events[eventIndex];
  }

  public delete(id: string): boolean {
    const initialLength = this.db.events.length;
    this.db.events = this.db.events.filter(e => e.id !== id);
    return this.db.events.length < initialLength;
  }
}
