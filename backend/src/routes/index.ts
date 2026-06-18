import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { EventController } from '../controllers/EventController';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware';

const router = Router();
const authController = new AuthController();
const eventController = new EventController();

router.post('/auth/register', authController.register.bind(authController));
router.post('/auth/login', authController.login.bind(authController));

router.get('/events', eventController.getAllEvents.bind(eventController));
router.get('/events/:id', eventController.getEventById.bind(eventController));

router.post(
  '/events',
  authMiddleware,
  roleMiddleware(['Organizer', 'Admin']),
  eventController.createEvent.bind(eventController)
);
router.put(
  '/events/:id',
  authMiddleware,
  roleMiddleware(['Organizer', 'Admin']),
  eventController.updateEvent.bind(eventController)
);
router.delete(
  '/events/:id',
  authMiddleware,
  roleMiddleware(['Organizer', 'Admin']),
  eventController.deleteEvent.bind(eventController)
);

router.post(
  '/events/:id/book',
  authMiddleware,
  roleMiddleware(['Participant', 'Admin', 'Organizer']),
  eventController.bookTicket.bind(eventController)
);

router.get('/ai/recommendations', authMiddleware, (req, res) => {
  res.json({
    recommendedEvents: [
      { id: 'mock-1', title: 'AI Engineering Conference', matchScore: 0.95 },
      { id: 'mock-2', title: 'React Performance Workshop', matchScore: 0.88 }
    ],
    networkingSuggestions: [
      { name: 'Alice', bio: 'Frontend Dev at TechCorp', sharedInterests: ['React', 'UI'] }
    ]
  });
});

export default router;
