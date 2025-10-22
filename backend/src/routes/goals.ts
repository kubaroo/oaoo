import { Router } from 'express';
import { goalController } from '../controllers/goalController';

const router = Router();

// 목표 라우트
router.get('/:userId', (req, res) => goalController.getGoals(req, res));
router.get('/:userId/active', (req, res) => goalController.getActiveGoals(req, res));
router.get('/:userId/completed', (req, res) => goalController.getCompletedGoals(req, res));
router.post('/:userId', (req, res) => goalController.createGoal(req, res));
router.put('/:userId/:goalId', (req, res) => goalController.updateGoal(req, res));
router.delete('/:userId/:goalId', (req, res) => goalController.deleteGoal(req, res));
router.post('/:userId/:goalId/analyze', (req, res) => goalController.analyzeGoal(req, res));

export default router;

