import { Router } from 'express';
import { EventController } from '../controllers/eventController';

const router = Router();

// 일정 관련 라우트 (userId 기반)
router.get('/:userId', EventController.getEvents);
router.post('/:userId', EventController.createEvent);
router.get('/:userId/:id', EventController.getEventById);
router.put('/:userId/:id', EventController.updateEvent);
router.delete('/:userId/:id', EventController.deleteEvent);

export default router;

