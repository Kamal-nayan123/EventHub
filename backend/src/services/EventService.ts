import { EventRepository } from '../repositories/EventRepository';
import { InMemoryDatabase } from '../database/InMemoryDatabase';
import crypto from 'crypto';

const eventRepository = new EventRepository();

export class EventService {
  public getAllEvents() {
    return eventRepository.findAll();
  }

  public getEventById(id: string) {
    return eventRepository.findById(id);
  }

  public createEvent(data: any, organizerId: string) {
    return eventRepository.create({
      ...data,
      organizerId,
      status: data.status || 'Published'
    });
  }

  public updateEvent(id: string, updates: any, userId: string, role: string) {
    const event = eventRepository.findById(id);
    if (!event) throw new Error('Event not found');
    if (event.organizerId !== userId && role !== 'Admin') {
      throw new Error('Unauthorized to update this event');
    }
    return eventRepository.update(id, updates);
  }

  public deleteEvent(id: string, userId: string, role: string) {
    const event = eventRepository.findById(id);
    if (!event) throw new Error('Event not found');
    if (event.organizerId !== userId && role !== 'Admin') {
      throw new Error('Unauthorized to delete this event');
    }
    return eventRepository.delete(id);
  }

  public bookTicket(eventId: string, userId: string) {
    const db = InMemoryDatabase.getInstance();
    const event = eventRepository.findById(eventId);

    if (!event) throw new Error('Event not found');

    const soldTickets = db.tickets.filter(t => t.eventId === eventId).length;
    if (soldTickets >= event.capacity) {
      throw new Error('Event is sold out');
    }

    const newTicket = {
      id: crypto.randomUUID(),
      eventId,
      userId,
      qrCode: `QR_DATA_${eventId}_${userId}_${Date.now()}`,
      status: 'Valid' as const,
      purchasedAt: new Date()
    };

    db.tickets.push(newTicket);
    return newTicket;
  }
}
