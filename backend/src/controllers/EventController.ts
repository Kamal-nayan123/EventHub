import { Request, Response } from 'express';
import { EventService } from '../services/EventService';

const eventService = new EventService();

export class EventController {
  public getAllEvents(req: Request, res: Response) {
    const events = eventService.getAllEvents();
    res.json(events);
  }

  public getEventById(req: Request, res: Response) {
    const event = eventService.getEventById(req.params.id as string);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  }

  public createEvent(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const event = eventService.createEvent(req.body, user.userId);
      res.status(201).json(event);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  public updateEvent(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const event = eventService.updateEvent(req.params.id as string, req.body, user.userId, user.role);
      res.json(event);
    } catch (error: any) {
      res.status(403).json({ error: error.message });
    }
  }

  public deleteEvent(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      eventService.deleteEvent(req.params.id as string, user.userId, user.role);
      res.status(204).send();
    } catch (error: any) {
      res.status(403).json({ error: error.message });
    }
  }

  public bookTicket(req: Request, res: Response) {
    try {
      const user = (req as any).user;
      const ticket = eventService.bookTicket(req.params.id as string, user.userId);
      res.status(201).json(ticket);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
