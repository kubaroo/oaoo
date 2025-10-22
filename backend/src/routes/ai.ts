import { Router } from 'express';
import { aiController } from '../controllers/aiController';

const router = Router();

/**
 * @swagger
 * /ai/chat/{userId}:
 *   post:
 *     summary: AI와 채팅
 *     tags: [AI]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               message:
 *                 type: string
 *               history:
 *                 type: array
 *                 items:
 *                   type: object
 *     responses:
 *       200:
 *         description: AI 응답 성공
 *       400:
 *         description: 잘못된 요청
 *       500:
 *         description: 서버 오류
 */
router.post('/chat/:userId', aiController.chat.bind(aiController));

export default router;

